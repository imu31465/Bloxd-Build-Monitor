# Changed — Bundle Modifications Report (Part 036 / 106)

- **Updated at**: `2026-12-18T01:11 JST`
- **Part**: `36 / 106` (**293** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 035](part-035.md) · [Part 037 →](part-037.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/297.js` (kqlyxh.90a31328 → kq0h7.48001e13 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/297.js` (43 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e)

#### 37. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L602` → after: `L678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/297.js#L678) · [Before (L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/297.js#L602)

```diff
-       } = (0, MI.D)();
+       } = (0, pO.E)();
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L604` → after: `L680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/297.js#L680) · [Before (L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/297.js#L604)

```diff
-         className: "NewPlayerDealAdded",
+         className: "BedwarsBedLostBanner",
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L606-L617` → after: `L682-L692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L682-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/297.js#L682-L692) · [Before (L606-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/297.js#L606-L617)

```diff
-           className: "NewPlayerDealAddedHead",
-           children: [(0, hI.jsx)(eI.d, {
-             name: "circle-check"
-           }), (0, hI.jsx)(PI.b, {
-             amount: JI
-           }), (0, hI.jsx)("span", {
-             children: pI("newPlayerDeal:added")
-           })]
-         }), (0, hI.jsx)(kI.p, {
-           className: "NewPlayerDealAddedOk",
-           onClick: iI,
-           children: pI("general:ok")
+           className: "BedwarsBedLostTitle FullyFancyText",
+           children: [(0, AO.jsx)("span", {
+             className: "BedwarsBedLostItem",
+             children: (0, AO.jsx)(ZO.e, {
+               itemName: (0, sO.e)(DO),
+               amount: 0
+             })
+           }), MO(`${sO.d}yourBedDestroyed`)]
+         }), (0, AO.jsx)("div", {
+           className: "BedwarsBedLostSub SmallTextBold",
+           children: MO(`${sO.d}noMoreRespawns`)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L623` → after: `L698-L763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L698-L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/297.js#L698-L763) · [Before (L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/297.js#L623)

```diff
-       let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
+       let {
+         hud: DO,
+         wire: MO,
+         moments: SO,
+         matchEvents: HO,
+         onToastsUnder: IO
+       } = OO;
+       const [uO, aO] = (0, TO.useState)(null), [QO, LO] = (0, TO.useState)(null), {
+         top: gO
+       } = (0, OD.C)(QO, uO), {
+         isTouchScreen: zO
+       } = (0, bO.n)(["isTouchScreen"]), EO = (0, MD.r)(DD.v) && zO;
+       (0, TD.b)(QO, gO), (0, SD.d)(QO, gO, IO);
+       const [, , , PO, , xO, XO, pO, wO] = MO, CO = null !== SO.toast && (0, AO.jsx)(ED, {
+         toast: SO.toast
+       }, `toast-${SO.toast.id}`), ZO = "scheduled" === pO[0] && (0 === XO.length || DO.shrinkAt < DO.scheduleAt[0]);
+ ... (50 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L625-L676` → after: `L765-L785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L765-L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/297.js#L765-L785) · [Before (L625-L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/297.js#L625-L676)

```diff
-         userContext: iI
-       } = (0, xI.b)(), rI = (II, iI) => {
-         JI(), (0, mI.d)(II, iI, {
-           newPlayerDeal: !0
-         })
-       }, {
-         purchaseUnderWay: gI,
-         notice: MI,
-         buy: uI
-       } = (0, EI.o)(rI), kI = (0, wI.usePageBillingEligible)(iI), eI = (0, HI.h)(), PI = null === eI ? !kI : eI.guest && !iI.isLoggedIn();
-       return {
-         purchaseUnderWay: gI,
-         notice: MI,
-         needsLogin: PI,
-         buyPack: function(JI, mI) {
-           (0, XI.z)("new_player_deal.buy", (0, qI.e)(JI.arm, II, mI.pack.packageId)), null === eI ? uI(function(II) {
- ... (36 more removed lines; see GitHub link above)
+         t: SO
+       } = (0, pO.E)(), {
+         isTouchScreen: HO
+       } = (0, bO.n)(["isTouchScreen"]), [IO, uO, aO, QO, LO] = DO, gO = "gone" !== uO;
+       return (0, AO.jsxs)(nO.b, {
+         level: 3,
+         className: kO()("BedwarsTeamChip", {
+           Mine: MO,
+           Out: LO,
+           NoBed: !gO && !LO,
+           Flash: TO
+         }),
+         style: (0, sO.m)(IO),
+         children: [LO && (0, AO.jsx)(PO.b, {
+           name: "xmark",
+           className: "BedwarsTeamChipX"
+ ... (5 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L678-L679` → after: `L787-L803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L787-L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/297.js#L787-L803) · [Before (L678-L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/297.js#L678-L679)

```diff
-         }
-       }
+         }), !LO && !gO && (0, AO.jsx)("span", {
+           className: "BedwarsTeamChipCount",
+           children: aO
+         }), !LO && QO > 1 && (0, AO.jsx)("span", {
+           className: "BedwarsTeamChipPips",
+           children: Array.from({
+             length: QO
+           }, ((OO, DO) => (0, AO.jsx)("i", {
+             className: kO()({
+               On: DO < aO
+             })
+           }, DO)))
+         }), MO && !HO && (0, AO.jsx)("span", {
+           className: "BedwarsYouTag",
+           children: SO(`${sO.d}you`)
+         })]
+ ... (1 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L681-L682` → after: `L805-L1984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L805-L1984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/297.js#L805-L1984) · [Before (L681-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/297.js#L681-L682)

```diff
-   },
-   39300: () => {}
+ 
+     function QD(OO) {
+       let {
+         phase: DO,
+         endsAt: MO
+       } = OO;
+       const {
+         t: TO
+       } = (0, pO.E)(), SO = (0, KO.i)(MO), HO = (0, sO.w)(DO);
+       return (0, AO.jsxs)(nO.b, {
+         level: 3,
+         surface: "hud",
+         className: kO()("BedwarsPhaseChip SmallTextBold", {
+           Red: "bedsGone" === DO,
+           Pulse: SO <= 10
+         }),
+ ... (1164 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/298.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/298.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L4` → after: `L4-L225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L4-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/298.js#L4-L225) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/298.js#L4)

```diff
-   39331: (II, JI, iI) => {
+   41204: (OO, DO, MO) => {
+     MO.d(DO, {
+       d: () => UO,
+       f: () => sO,
+       g: () => RO
+     });
+     var TO = MO(41194),
+       SO = MO(6402),
+       HO = MO(41211),
+       IO = MO(6408);
+     const uO = new(MO(41217).b)(new URL(MO.p + MO.u(44), MO.b), {
+       name: "figurePictureWorker",
+       type: "module"
+     });
+     var kO = MO(1093),
+       aO = MO(96);
+ ... (206 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L8` → after: `L235-L634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L235-L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/298.js#L235-L634) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/298.js#L8)

```diff
-     const pI = 10
+     var TO = MO(2048),
+       SO = MO(4811),
+       HO = MO(4823);
+ 
+     function IO(OO) {
+       var DO;
+       return {
+         ...SO.e.store,
+         yaw: SO.e.store.yaw + (null !== (DO = TO.e[OO].previewYaw) && void 0 !== DO ? DO : 0)
+       }
+     }
+ 
+     function uO(OO, DO) {
+       OO instanceof Promise ? OO.then(DO).catch((OO => {
+         console.error("Couldn't open the preview", OO)
+       })) : DO(OO)
+ ... (384 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/299.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/299.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/299.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/299.js#L2)

```diff
- export const ids = [298, 299];
+ export const ids = [299];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L4-L5` → after: `L4-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L4-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/299.js#L4-L31) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/299.js#L4-L5)

```diff
-   42069: (II, JI, iI) => {
-     iI.d(JI, {
+   41771: (OO, DO, MO) => {
+     MO.d(DO, {
+       b: () => HO
+     });
+     var TO = MO(63),
+       SO = MO(5591);
+ 
+     function HO(OO, DO, MO) {
+       const HO = (0, TO.useRef)(null),
+         {
+           width: IO,
+           height: uO
+         } = (0, SO.b)(OO);
+       (0, TO.useEffect)((() => {
+         const MO = DO(OO.current);
+         return HO.current = MO, () => {
+ ... (12 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L7-L39` → after: `L33-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L33-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/299.js#L33-L96) · [Before (L7-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/299.js#L7-L39)

```diff
-       g: () => eI,
-       j: () => DI
-     });
-     var pI = iI(1427),
-       rI = iI.n(pI),
-       mI = iI(4566),
-       EI = iI(38357),
-       gI = iI(42073),
-       wI = iI(1566),
-       MI = iI(38350),
-       uI = iI(42071),
-       xI = iI(1453);
- 
-     function kI(II) {
-       let {
-         achievementKey: JI,
- ... (17 more removed lines; see GitHub link above)
+       g: () => kO
+     });
+     var TO = MO(41754),
+       SO = MO(41749);
+ 
+     function HO(OO, DO) {
+       let [MO, TO, SO] = OO;
+       return [0, .5, 1].map((OO => ({
+         timeFraction: OO,
+         rotation: {
+           zT: "catmull-rom-spline",
+           point: [MO, TO, SO + (.5 === OO ? DO : 0)]
+         }
+       })))
+     }
+ 
+ ... (48 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L44-L154` → after: `L101-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L101-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/299.js#L101-L111) · [Before (L44-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/299.js#L44-L154)

```diff
-       let {
-         unlock: iI,
-         onPick: pI
-       } = II;
-       const {
-         t: rI
-       } = (0, wI.D)(), mI = null === iI.achKey ? null : EI.d.getDefinition(iI.achKey);
-       if (null !== iI.achKey && !mI) return null;
-       const gI = null !== iI.achKey ? (0, xI.jsx)(kI, {
-         achievementKey: iI.achKey,
-         unlockedAt: iI.achUnlockedAt
-       }) : (0, xI.jsx)("span", {
-         className: "UnlockedAchievementIcon",
-         title: rI("achievements:secretTitle"),
-         children: (0, xI.jsx)(PI, {
-           scope: iI.achScope
- ... (95 more removed lines; see GitHub link above)
+       return null !== (DO = TO.get(OO)) && void 0 !== DO ? DO : null
+     }
+   },
+   39049: (OO, DO, MO) => {
+     MO.d(DO, {
+       b: () => IO,
+       e: () => QO
+     });
+     var TO = MO(2048),
+       SO = MO(4811),
+       HO = MO(4823);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L159` → after: `L316-L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L316-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/299.js#L316-L317) · [Before (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/299.js#L159)

```diff
-         view: iI
+         players: DO,
+         className: MO
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L161-L183` → after: `L319-L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L319-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/299.js#L319-L356) · [Before (L161-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/299.js#L161-L183)

```diff
-       const {
-         t: wI,
-         selectedLanguage: MI
-       } = (0, rI.D)();
-       if (!pI.b && 0 === iI.achShowcase.length) return null;
-       const xI = (0, pI.g)(null !== (JI = iI.achXp) && void 0 !== JI ? JI : 0);
-       return (0, uI.jsxs)("div", {
-         className: "ProfileCardAchievements",
-         children: [pI.b && (0, uI.jsxs)("span", {
-           className: "ProfileCardAchievementsLevel SmallTextBold",
-           title: (0, gI.R)(wI, MI.code, xI),
-           style: {
-             color: (0, pI.d)(xI.level)
-           },
-           children: [(0, uI.jsx)(mI.d, {
-             name: "trophy"
- ... (7 more removed lines; see GitHub link above)
+       const SO = (0, TO.useRef)(null),
+         QO = (0, TO.useMemo)((() => DO.map((OO => {
+           let {
+             cosmetics: DO,
+             size: MO,
+             heldGun: TO
+           } = OO;
+           return {
+             cosmetics: DO,
+             size: MO,
+             lK: TO.name,
+             animation: TO.aimed ? uO.c : uO.e
+           }
+         }))), [DO]),
+         LO = function(OO) {
+           const [DO, MO] = (0, TO.useState)([]);
+ ... (22 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L185-L496` → after: `L358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/299.js#L358) · [Before (L185-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/299.js#L185-L496)

```diff
-     }
-   },
-   42082: (II, JI, iI) => {
-     iI.d(JI, {
-       e: () => ZI,
-       f: () => DI,
-       g: () => KI
-     });
-     var pI = iI(66),
-       rI = iI(2285),
-       mI = iI.n(rI),
-       EI = iI(765),
-       gI = iI(784),
-       wI = iI(2462),
-       MI = iI(2066),
-       uI = iI(2308),
- ... (296 more removed lines; see GitHub link above)
+     }))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/300.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/300.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03)

#### 1. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/300.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/300.js#L2)

```diff
- export const ids = [298, 300];
+ export const ids = [300];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L4-L11` → after: `L4-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/300.js#L4-L9) · [Before (L4-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/300.js#L4-L11)

```diff
-   45082: (II, JI, iI) => {
-     iI.d(JI, {
-       e: () => DI,
-       h: () => eI
-     });
-     iI(45089);
-     var pI = iI(66),
-       rI = iI(1427),
+   68969: (OO, DO, MO) => {
+     MO.r(DO), MO.d(DO, {
+       MobPreview: () => LO
+     });
+     var TO = MO(63),
+       SO = MO(1348),
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L13-L30` → after: `L11-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L11-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/300.js#L11-L14) · [Before (L13-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/300.js#L13-L30)

```diff
-       EI = iI(1566),
-       gI = iI(1639),
-       wI = iI(38350),
-       MI = iI(45066),
-       uI = iI(42071),
-       xI = iI(45091),
-       kI = iI(1453);
- 
-     function eI() {
-       const {
-         t: II
-       } = (0, EI.D)();
-       return (0, kI.jsx)("span", {
-         className: "AchievementUnverifiedBadge",
-         title: II("achievements:unverifiedHint"),
-         children: II("achievements:unverified")
- ... (2 more removed lines; see GitHub link above)
+       IO = MO(41771),
+       uO = MO(39046),
+       kO = MO(41745),
+       aO = MO(1386);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L33-L67` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/300.js#L17) · [Before (L33-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/300.js#L33-L67)

```diff
-       let {
-         snapshot: JI
-       } = II;
-       const {
-         t: iI,
-         selectedLanguage: pI
-       } = (0, EI.D)(), rI = pI.code, gI = (0, xI.c)(JI);
-       return (0, kI.jsxs)("div", {
-         className: "AchievementCreatorGames",
-         children: [(0, kI.jsx)("p", {
-           className: "AchievementCreatorGamesNotice",
-           children: 0 === gI.length ? iI("achievements:creatorGamesEmpty") : iI((0, uI.S)() ? "achievements:creatorGamesNotice" : "achievements:creatorGamesNoticeNoXp")
-         }), gI.map((II => (0, kI.jsxs)("section", {
-           className: mI()("AchievementCreatorGame", {
-             Current: II.current
-           }),
- ... (19 more removed lines; see GitHub link above)
+       return uO.i.openMob(OO)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L71` → after: `L21-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/300.js#L21-L24) · [Before (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/300.js#L71)

```diff
-         snapshot: JI
+         mobType: DO,
+         variation: MO = null,
+         animation: SO = kO.g,
+         className: uO
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L73-L83` → after: `L26-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L26-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/300.js#L26-L34) · [Before (L73-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/300.js#L73-L83)

```diff
-       const {
-         t: iI
-       } = (0, EI.D)();
-       return 0 === (0, xI.c)(JI).length ? null : (0, kI.jsxs)("section", {
-         className: "AchievementCreatorGamesSection",
-         children: [(0, kI.jsx)("h3", {
-           className: "AchievementCreatorGamesSectionTitle",
-           children: iI("achievements:creatorGames")
-         }), (0, kI.jsx)(PI, {
-           snapshot: JI
-         })]
+       const LO = (0, TO.useRef)(null),
+         gO = (0, TO.useMemo)((() => ({
+           mobType: DO,
+           variation: MO,
+           animation: SO
+         })), [DO, MO, SO]);
+       return (0, IO.b)(LO, QO, gO), (0, aO.jsx)("div", {
+         className: HO()("MobPreview", uO),
+         ref: LO
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L85-L127` → after: `L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/300.js#L36) · [Before (L85-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/300.js#L85-L127)

```diff
-     }));
- 
-     function LI(II) {
-       let {
-         view: JI
-       } = II;
-       const {
-         t: iI,
-         selectedLanguage: pI
-       } = (0, EI.D)(), rI = null === JI.unlockedAt;
-       return (0, kI.jsxs)(gI.d, {
-         level: 2,
-         surface: rI ? "panel" : "card",
-         className: mI()("AchievementRow", {
-           Locked: rI
-         }),
- ... (27 more removed lines; see GitHub link above)
+     }))
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L129` → after: `L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/300.js#L38) · [Before (L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/300.js#L129)

```diff
-   45045: (II, JI, iI) => {
+   41771: (OO, DO, MO) => {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L132-L164` → after: `L67-L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L67-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/300.js#L67-L120) · [Before (L132-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/300.js#L132-L164)

```diff
-       h: () => gI
-     });
-     var pI = iI(4572),
-       rI = iI(1566),
-       mI = iI(42071),
-       EI = iI(1453);
- 
-     function gI(II) {
-       return `AchievementDifficulty-${II}`
-     }
- 
-     function wI(II) {
-       let {
-         difficulty: JI,
-         labelShown: iI = !0
-       } = II;
- ... (17 more removed lines; see GitHub link above)
+       g: () => kO
+     });
+     var TO = MO(41754),
+       SO = MO(41749);
+ 
+     function HO(OO, DO) {
+       let [MO, TO, SO] = OO;
+       return [0, .5, 1].map((OO => ({
+         timeFraction: OO,
+         rotation: {
+           zT: "catmull-rom-spline",
+           point: [MO, TO, SO + (.5 === OO ? DO : 0)]
+         }
+       })))
+     }
+ 
+ ... (38 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L166-L599` → after: `L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/300.js#L122) · [Before (L166-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/300.js#L166-L599)

```diff
-   45066: (II, JI, iI) => {
-     iI.d(JI, {
-       e: () => gI
-     });
-     var pI = iI(1427),
-       rI = iI.n(pI),
-       mI = iI(1566),
-       EI = iI(1453);
- 
-     function gI(II) {
-       let {
-         value: JI,
-         target: iI,
-         compact: pI = !1
-       } = II;
-       const {
- ... (418 more removed lines; see GitHub link above)
+   39049: (OO, DO, MO) => {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L602-L606` → after: `L125-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L125-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/300.js#L125-L129) · [Before (L602-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/300.js#L602-L606)

```diff
-       f: () => MI,
-       j: () => eI
-     });
-     var pI = iI(66),
-       rI = iI(44965);
+       e: () => QO
+     });
+     var TO = MO(2048),
+       SO = MO(4811),
+       HO = MO(4823);
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L609-L631` → after: `L132-L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L132-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/300.js#L132-L241) · [Before (L609-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/300.js#L609-L631)

```diff
-       let {
-         achRarities: JI
-       } = II;
-       return new Map(Object.entries(JI).map((II => {
-         let [JI, {
-           achPercent: iI,
-           achTier: pI
-         }] = II;
-         return [JI, {
-           percent: iI,
-           tier: pI
-         }]
-       })))
-     }
-     var EI = iI(2066),
-       gI = iI(1488),
- ... (7 more removed lines; see GitHub link above)
+       var DO;
+       return {
+         ...SO.e.store,
+         yaw: SO.e.store.yaw + (null !== (DO = TO.e[OO].previewYaw) && void 0 !== DO ? DO : 0)
+       }
+     }
+ 
+     function uO(OO, DO) {
+       OO instanceof Promise ? OO.then(DO).catch((OO => {
+         console.error("Couldn't open the preview", OO)
+       })) : DO(OO)
+     }
+     class kO {
+       constructor(OO) {
+         this.opened = null, this.view = null, this.size = null, this.closed = !1, uO(OO, (OO => {
+           this.closed ? OO.close() : (this.opened = OO, null !== this.size && OO.resize(this.size.width, this.size.height), null !== this.view && OO.show(this.view))
+ ... (94 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L635-L691` → after: `L290-L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L290-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/300.js#L290-L314) · [Before (L635-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/300.js#L635-L691)

```diff
-         let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
-         this.fetchRarities = II, this.now = JI, this.rarities = new Map, this.listeners = new Set, this.fetchedAtMs = null, this.fetching = !1, this.mocked = !1
-       }
-       get() {
-         return this.rarities
-       }
-       subscribe(II) {
-         return this.listeners.add(II), () => {
-           this.listeners.delete(II)
-         }
-       }
-       load() {
-         const II = this.now();
-         this.mocked || this.fetching || null !== this.fetchedAtMs && II - this.fetchedAtMs < 6e5 || (this.fetching = !0, this.fetchedAtMs = II, this.fetchRarities().then((II => {
-           this.mocked || this.set(mI(II))
-         }), (II => {
- ... (41 more removed lines; see GitHub link above)
+         this.load = OO, this.loaded = null, this.loading = null
+       }
+       run(OO) {
+         return null !== this.loaded ? OO(this.loaded) : (this.loading ??= this.load().then((OO => (this.loaded = OO, OO)), (OO => {
+           throw this.loading = null, OO
+         })), this.loading.then(OO))
+       }
+     }
+     class HO {
+       constructor() {
+         this.client = "js", this.sharesCharacter = !0, this.mobScene = new SO((() => Promise.all([MO.e(104), MO.e(139), MO.e(105), MO.e(107), MO.e(106), MO.e(108), MO.e(103), MO.e(364), MO.e(341), MO.e(340), MO.e(110), MO.e(262), MO.e(137), MO.e(328), MO.e(227), MO.e(178), MO.e(1 … [truncated]
+       }
+       openMob(OO) {
+         return this.mobScene.run((DO => DO.openMobPreview(OO)))
+       }
+       openPet(OO) {
+ ... (9 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L694-L785` → after: `L317-L320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L317-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/300.js#L317-L320) · [Before (L694-L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/300.js#L694-L785)

```diff
-       rI = {
-         key: II,
-         atMs: performance.now()
-       }
-     }
- 
-     function EI() {
-       return rI && performance.now() - rI.atMs < pI ? rI.key : null
-     }
- 
-     function gI() {
-       rI = null
-     }
-   },
-   45091: (II, JI, iI) => {
-     iI.d(JI, {
- ... (76 more removed lines; see GitHub link above)
+       return TO.e.openMobLineup(OO)
+     }
+     TO.e.setDefaultHost((() => new HO))
+   }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/301.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/301.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/301.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/301.js#L2)

```diff
- export const ids = [298, 301];
+ export const ids = [301];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/301.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/301.js#L4)

```diff
-   56049: (II, JI, iI) => {
+   41699: (OO, DO, MO) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L9-L11` → after: `L8-L406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L8-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/301.js#L8-L406) · [Before (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/301.js#L9-L11)

```diff
-     iI(42060);
-     var pI = iI(66),
-       rI = iI(1427),
+     var TO = MO(63),
+       SO = MO(2014);
+     const HO = "newPlayerDeal",
+       IO = 36e5,
+       uO = [4, 12, 20, 20, 30];
+     const kO = 12 * IO;
+ 
+     function aO(OO) {
+       return OO - kO
+     }
+ 
+     function QO(OO, DO, MO) {
+       const TO = aO(MO);
+       return DO >= TO && DO < MO && (null === OO.lastShownAt || OO.lastShownAt < TO)
+     }
+ 
+ ... (383 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L13-L29` → after: `L408-L509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L408-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/301.js#L408-L509) · [Before (L13-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/301.js#L13-L29)

```diff
-       EI = iI(1395),
-       gI = iI(38357),
-       wI = iI(44995),
-       MI = iI(1566),
-       uI = iI(44983),
-       xI = iI(1639),
-       kI = iI(2008),
-       eI = iI(1908),
-       PI = iI(45008),
-       DI = iI(45066),
-       LI = (iI(45089), iI(4572)),
-       XI = iI(38350),
-       HI = iI(45045),
-       qI = iI(45060),
-       hI = iI(45074),
-       ZI = iI(42071),
- ... (1 more removed lines; see GitHub link above)
+       IO = MO(1489),
+       uO = MO(1564),
+       kO = MO(1940),
+       aO = MO(4557),
+       QO = MO(1844),
+       LO = MO(4203),
+       gO = MO(4937),
+       zO = MO(3208),
+       EO = MO(1386);
+ 
+     function PO(OO) {
+       let {
+         endsAt: DO,
+         className: MO,
+         children: TO
+       } = OO;
+ ... (86 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L34` → after: `L514-L519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L514-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/301.js#L514-L519) · [Before (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/301.js#L34)

```diff
-         className: iI
+         needsLogin: MO,
+         busy: SO,
+         highlight: kO,
+         lit: aO = !1,
+         limitBelow: QO = !0,
+         onBuy: LO
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L38-L89` → after: `L523-L530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L523-L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/301.js#L523-L530) · [Before (L38-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/301.js#L38-L89)

```diff
-       } = (0, MI.D)(), rI = (0, ZI.t)(pI, JI);
-       return null !== rI && (0, KI.jsx)("span", {
-         className: mI()("AchievementProgressNote", iI),
-         title: pI("achievements:progressLimitDetail"),
-         children: rI
-       })
-     }
-     var cI = iI(45028);
- 
-     function nI(II) {
-       let {
-         view: JI,
-         context: iI
-       } = II;
-       const {
-         t: pI,
- ... (36 more removed lines; see GitHub link above)
+       } = (0, IO.E)();
+       return (0, EO.jsxs)("div", {
+         className: HO()("NewPlayerDealPacks", DO.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
+         children: [DO.packs.map(((OO, DO) => (0, EO.jsxs)(TO.Fragment, {
+           children: [DO > 0 && (0, EO.jsx)("div", {
+             className: "NewPlayerDealDivider",
+             "aria-hidden": !0,
+             children: (0, EO.jsx)("i", {})
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L91-L115` → after: `L532-L539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L532-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/301.js#L532-L539) · [Before (L91-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/301.js#L91-L115)

```diff
-             view: JI
-           }), (0, KI.jsxs)("div", {
-             className: "AchievementRowMeta",
-             children: [JI.progress && (0, KI.jsx)(DI.e, {
-               value: JI.progress.value,
-               target: JI.progress.target
-             }), !EI && (0, KI.jsx)("span", {
-               children: pI("achievements:unlockedOn", {
-                 date: (0, ZI.b)(rI.code, JI.unlockedAt)
-               })
-             }), JI.toClaim && (0, KI.jsx)("span", {
-               className: "AchievementRowToClaim",
-               children: PI
-             }), null !== kI && (0, KI.jsx)("span", {
-               children: kI
-             }), uI && (0, KI.jsx)(hI.e, {
- ... (9 more removed lines; see GitHub link above)
+             offered: OO,
+             needsLogin: MO,
+             busy: SO,
+             highlight: kO === OO.pack.packageId,
+             lit: aO,
+             onBuy: () => {
+               LO(OO)
+             }
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L123` → after: `L599-L600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L599-L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/301.js#L599-L600) · [Before (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/301.js#L123)

```diff
-         secrets: JI
+         gems: DO,
+         close: MO
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L126-L157` → after: `L603-L619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L603-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/301.js#L603-L619) · [Before (L126-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/301.js#L126-L157)

```diff
-         t: iI,
-         selectedLanguage: pI
-       } = (0, MI.D)();
-       return (0, KI.jsxs)(xI.d, {
-         level: 2,
-         surface: "panel",
-         className: "AchievementRow Locked AchievementSecretsRow",
-         children: [(0, KI.jsx)(XI.b, {
-           className: "AchievementRowIcon",
-           scope: JI[0].scope,
-           id: JI[0].id,
-           locked: !0,
-           hidden: !0
-         }), (0, KI.jsxs)("div", {
-           className: "AchievementRowBody",
-           children: [(0, KI.jsx)("span", {
- ... (16 more removed lines; see GitHub link above)
+         t: TO
+       } = (0, aO.E)();
+       return (0, CO.jsxs)("div", {
+         className: "NewPlayerDealAdded",
+         children: [(0, CO.jsxs)("div", {
+           className: "NewPlayerDealAddedHead",
+           children: [(0, CO.jsx)(zO.b, {
+             name: "circle-check"
+           }), (0, CO.jsx)(EO.j, {
+             amount: DO
+           }), (0, CO.jsx)("span", {
+             children: TO("newPlayerDeal:added")
+           })]
+         }), (0, CO.jsx)(gO.m, {
+           className: "NewPlayerDealAddedOk",
+           onClick: MO,
+ ... (1 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L161-L207` → after: `L623-L630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L623-L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/301.js#L623-L630) · [Before (L161-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/301.js#L161-L207)

```diff
-     var FI = iI(42082);
-     const NI = 6;
- 
-     function AI(II) {
-       var JI;
-       let {
-         gameNameWithVariation: iI,
-         inEventPanel: pI
-       } = II;
-       const rI = function(II) {
-           var JI;
-           return null !== (JI = gI.d.getAchievementSetsForGame((0, EI.g)(II, !0))[0]) && void 0 !== JI ? JI : null
-         }(iI),
-         mI = (0, FI.g)(rI && {
-           achScope: rI.scope
-         }),
- ... (31 more removed lines; see GitHub link above)
+ 
+     function AO(OO) {
+       let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
+       const {
+         userContext: MO
+       } = (0, LO.d)(), SO = (OO, MO) => {
+         DO(), (0, HO.d)(OO, MO, {
+           newPlayerDeal: !0
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L209-L259` → after: `L632-L681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L632-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/301.js#L632-L681) · [Before (L209-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/301.js#L209-L259)

```diff
-       }(iI)), [iI]), qI = (0, cI.o)(HI, JI), hI = qI.filter((II => !II.hidden)), ZI = qI.filter((II => II.hidden)), yI = (0, cI.w)(HI, JI), FI = {
-         claims: null,
-         saveShowcase: null,
-         rarities: (0, PI.b)(),
-         friends: null
-       }, AI = hI.length > NI || ZI.length > 0;
-       return 0 === qI.length ? null : (0, KI.jsx)("section", {
-         className: mI()("GameAchievementsPanel", {
-           InEventPanel: rI
-         }),
-         children: (0, KI.jsxs)(xI.d, {
-           level: 3,
-           size: "medium",
-           surface: "panel",
-           className: "GameAchievementsPanelCard",
-           children: [(0, KI.jsxs)("div", {
- ... (35 more removed lines; see GitHub link above)
+       }, {
+         purchaseUnderWay: uO,
+         notice: aO,
+         buy: QO
+       } = (0, IO.c)(SO), gO = (0, kO.usePageBillingEligible)(MO), zO = (0, pO.l)(), EO = null === zO ? !gO : zO.guest && !MO.isLoggedIn();
+       return {
+         purchaseUnderWay: uO,
+         notice: aO,
+         needsLogin: EO,
+         buyPack: function(DO, HO) {
+           (0, XO.D)("new_player_deal.buy", (0, wO.c)(DO.arm, OO, HO.pack.packageId)), null === zO ? QO(function(OO) {
+             return {
+               sku: OO.pack.packageId,
+               tier: OO.tier,
+               amount: OO.pack.gems,
+               bonusPercent: 0,
+ ... (34 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L262-L267` → after: `L684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/301.js#L684) · [Before (L262-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/301.js#L262-L267)

```diff
-   39331: (II, JI, iI) => {
-     iI.d(JI, {
-       d: () => pI
-     });
-     const pI = 10
-   }
+   39094: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/302.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/302.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/302.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/302.js#L4)

```diff
-   39357: (II, JI, iI) => {
+   39102: (OO, DO, MO) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L481-L587` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/302.js#L8-L9) · [Before (L481-L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/302.js#L481-L587)

```diff
-     iI(5399);
-     var pI = iI(2048),
-       rI = iI(4752),
-       mI = iI(5218),
-       EI = iI(5426),
-       gI = iI(4832),
-       wI = iI(5273),
-       MI = iI(1453);
- 
-     function uI(II, JI, iI, pI, rI) {
-       const EI = (0, MI.jsxs)(MI.Fragment, {
-         children: [(0, MI.jsx)("div", {
-           className: "PremiumCurrencyPurchaseIcon SeasonPassSkipCardIcon",
-           children: (0, MI.jsx)(wI.b, {
-             reward: iI
-           })
- ... (91 more removed lines; see GitHub link above)
+     const TO = 10
+   }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/303.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/303.js` (49 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405)

#### 1. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/303.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/303.js#L2)

```diff
- export const ids = [303];
+ export const ids = [302, 303];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L4-L6` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/303.js#L4-L8) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/303.js#L4-L6)

```diff
-   56094: (II, JI, iI) => {
-     iI.r(JI), iI.d(JI, {
-       CharacterCustomisationUI: () => ZJ
+   41646: (OO, DO, MO) => {
+     MO.d(DO, {
+       d: () => xO,
+       g: () => zO,
+       k: () => PO
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L8-L14` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/303.js#L10) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/303.js#L8-L14)

```diff
-     var pI = iI(66),
-       rI = iI(4056),
-       mI = iI(6541),
-       EI = iI(6505),
-       gI = iI(1481),
-       wI = iI(1488),
-       MI = iI(1427),
+     var TO = MO(1348),
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L16-L131` → after: `L12-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L12-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/303.js#L12-L18) · [Before (L16-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/303.js#L16-L131)

```diff
-       xI = iI(813),
-       kI = iI(756),
-       eI = iI(749),
-       PI = iI(453),
-       DI = iI(1566),
-       LI = iI(3366),
-       XI = iI(2129),
-       HI = iI(4702),
-       qI = iI(7271),
-       hI = iI(5072),
-       ZI = iI(2734),
-       KI = iI(2008),
-       yI = iI(4260),
-       cI = iI(12),
-       nI = iI(56098),
-       CI = iI(2123),
- ... (100 more removed lines; see GitHub link above)
+       HO = MO(4406),
+       IO = MO(38497),
+       uO = MO(41661),
+       kO = MO(1489),
+       aO = MO(38485),
+       QO = MO(41655),
+       LO = MO(1386);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L135-L136` → after: `L22-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L22-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/303.js#L22-L23) · [Before (L135-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/303.js#L135-L136)

```diff
-         wornOutfit: JI,
-         onApply: iI
+         achievementKey: DO,
+         unlockedAt: MO
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L139-L251` → after: `L26-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L26-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/303.js#L26-L32) · [Before (L139-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/303.js#L139-L251)

```diff
-         t: rI
-       } = (0, DI.D)(), {
-         accountId: mI,
-         data: EI
-       } = (0, jI.h)(SI, !1), {
-         userContext: wI
-       } = (0, gI.b)();
- 
-       function MI(II) {
-         var iI;
-         (0, qI.c)(null !== (iI = SI.getState().data) && void 0 !== iI ? iI : [], JI, II) ? fI.k.showMessage({
-           translationKey: "homePage:outfitAlreadySaved"
-         }): SI.save(II, JI)
-       }
-       return (0, pI.useEffect)((() => {
-         SI.ensureLoaded()
- ... (97 more removed lines; see GitHub link above)
+         t: TO,
+         selectedLanguage: SO
+       } = (0, kO.E)(), uO = (0, HO.m)(DO), gO = IO.d.getDefinition(DO);
+       if (!uO || !gO) return null;
+       const zO = null === MO ? gO.title : `${gO.title}\n${TO("achievements:unlockedOn",{date:(0,QO.e)(SO.code,MO)})}`;
+       return (0, LO.jsx)("span", {
+         className: "UnlockedAchievementIcon",
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L253-L311` → after: `L34-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/303.js#L34-L37) · [Before (L253-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/303.js#L253-L311)

```diff
-         subtitle: PI,
-         textOpts: LI,
-         soldRankUnlocks: XI
-       } = function(II, JI, iI, pI) {
-         const rI = II.find((II => !(0, eI.k)(eI.p, II)));
-         if (void 0 === rI) return {
-           title: iI.unlockWithKey,
-           soldRankUnlocks: !0
-         };
-         if ("youtuber" === rI) return {
-           title: "homePage:youtuberCape",
-           subtitle: "homePage:youtuberCapeHow",
-           textOpts: {
-             subtitle: {
-               tierRank: pI
-             }
- ... (43 more removed lines; see GitHub link above)
+         children: (0, LO.jsx)(aO.c, {
+           scope: uO.scope,
+           id: uO.name,
+           locked: !1
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L455-L460` → after: `L45-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L45-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/303.js#L45-L46) · [Before (L455-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/303.js#L455-L460)

```diff
-         emotes: JI,
-         equippedEmoteIds: iI,
-         ownedPacks: pI,
-         onUpdateLoadout: rI,
-         onEmoteSelected: mI,
-         onEquipPreviewSkin: EI
+         unlock: MO,
+         onPick: TO
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L464-L543` → after: `L50-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L50-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/303.js#L50-L68) · [Before (L464-L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/303.js#L464-L543)

```diff
-       } = (0, DI.D)(), wI = new Set(iI), MI = iI.length >= xI.l;
-       return (0, dI.jsxs)(dI.Fragment, {
-         children: [!1, (0, dI.jsxs)("div", {
-           className: "EmoteLoadoutSummary",
-           children: [(0, dI.jsx)("span", {
-             className: "EmoteLoadoutSummaryText SmallTextBold",
-             children: gI("emotes:equippedCount", {
-               count: iI.length,
-               max: xI.l
-             })
-           }), (0, dI.jsx)("span", {
-             className: "EmoteLoadoutSummaryHint SmallTextLight",
-             children: gI("emotes:loadoutHint")
-           })]
-         }), (0, dI.jsx)("div", {
-           className: "CharCustomisationSectionItems",
- ... (64 more removed lines; see GitHub link above)
+       } = (0, kO.E)(), HO = null === MO.achKey ? null : IO.d.getDefinition(MO.achKey);
+       if (null !== MO.achKey && !HO) return null;
+       const uO = null !== MO.achKey ? (0, LO.jsx)(gO, {
+         achievementKey: MO.achKey,
+         unlockedAt: MO.achUnlockedAt
+       }) : (0, LO.jsx)("span", {
+         className: "UnlockedAchievementIcon",
+         title: SO("achievements:secretTitle"),
+         children: (0, LO.jsx)(EO, {
+           scope: MO.achScope
+         })
+       });
+       return TO ? (0, LO.jsx)("button", {
+         type: "button",
+         className: "RecentAchievementButton",
+         "aria-label": null !== (DO = null === HO || void 0 === HO ? void 0 : HO.title) && void 0 !== DO ? DO : SO("achievements:secretTitle"),
+ ... (3 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L550-L553` → after: `L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/303.js#L73) · [Before (L550-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/303.js#L550-L553)

```diff
-         EI: iI,
-         gI: pI,
-         colourGroup: rI,
-         onPickColour: mI
+         scope: DO
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L555-L590` → after: `L75-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L75-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/303.js#L75-L79) · [Before (L555-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/303.js#L555-L590)

```diff
-       const EI = null === (JI = (0, LI.h)(pI)) || void 0 === JI ? void 0 : JI[1].toString(),
-         gI = rI.colours.map(((II, JI) => ({
-           colour: II,
-           index: JI
-         }))).sort(((II, JI) => II.colour.order - JI.colour.order));
-       return (0, dI.jsxs)(MJ.d, {
-         level: 3,
-         size: "medium",
-         surface: "panel",
-         className: "CharCustomisationPiecePanel",
-         children: [(0, dI.jsx)(VI.d, {
-           className: "CharCustomisationPiecePanelIcon",
-           name: PI.K[iI]
-         }), (0, dI.jsx)("div", {
-           className: "CharCustomisationPiecePanelColours",
-           children: gI.map((II => {
- ... (20 more removed lines; see GitHub link above)
+       return (0, LO.jsx)(aO.c, {
+         scope: DO,
+         id: "",
+         locked: !1,
+         hidden: !0
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L597-L618` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/303.js#L84) · [Before (L597-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/303.js#L597-L618)

```diff
-       let {
-         name: JI
-       } = II;
-       const {
-         t: iI
-       } = (0, DI.D)(), {
-         clientEscMenuOptions: pI
-       } = (0, cI.o)(["clientEscMenuOptions"]), rI = pI.ownCosmeticsInFirstPerson;
-       return (0, dI.jsxs)("label", {
-         className: "CharCustomisationFirstPersonToggle",
-         children: [iI("general:showInFirstPerson"), (0, dI.jsx)(kJ.b, {
-           checked: (0, xJ.h)(rI, JI),
-           onChange: II => {
-             cI.d.setClientEscMenuOptions({
-               ownCosmeticsInFirstPerson: {
-                 ...rI,
- ... (6 more removed lines; see GitHub link above)
+       return IO.d.getKnownKeys(OO)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L644-L647` → after: `L89-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L89-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/303.js#L89-L92) · [Before (L644-L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/303.js#L644-L647)

```diff
-         get: {
-           kind: JI,
-           pack: iI
-         }
+         showcase: DO,
+         compact: MO = !1,
+         showsEmptySlots: TO = !1,
+         onPick: HO
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L649-L661` → after: `L94-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L94-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/303.js#L94-L127) · [Before (L649-L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/303.js#L649-L661)

```diff
-       const {
-         t: pI
-       } = (0, DI.D)();
-       return (0, dI.jsxs)(KI.O, {
-         className: "CharCustomisationGet",
-         onClick: () => {
-           (0, PJ.g)(iI, "triedOnGet")
-         },
-         children: [(0, dI.jsx)(VI.d, {
-           name: "store"
-         }), "characters" === JI ? pI("homePage:getPack", {
-           name: (0, DJ.h)(iI)
-         }) : pI(LJ[JI])]
+       const kO = PO(DO);
+       return (0, LO.jsx)("div", {
+         className: SO()("AchievementShowcaseBanner", {
+           Compact: MO
+         }),
+         children: Array.from({
+           length: TO ? uO.d : kO.length
+         }, ((OO, DO) => {
+           const TO = DO < kO.length ? kO[DO] : null,
+             uO = null === TO ? null : IO.d.getDefinition(TO),
+             aO = (0, LO.jsxs)(LO.Fragment, {
+               children: [null !== TO && (0, LO.jsx)(gO, {
+                 achievementKey: TO,
+                 unlockedAt: null
+               }), !MO && uO && (0, LO.jsx)("span", {
+                 className: "AchievementShowcaseSlotTitle",
+ ... (18 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L664` → after: `L130-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L130-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/303.js#L130-L144) · [Before (L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/303.js#L664)

```diff
-     var HJ = iI(4680);
+   },
+   41630: (OO, DO, MO) => {
+     MO.r(DO), MO.d(DO, {
+       ProfileCardAchievements: () => gO,
+       default: () => LO
+     });
+     MO(41639);
+     var TO = MO(41257),
+       SO = MO(1489),
+       HO = MO(1844),
+       IO = MO(41646),
+       uO = MO(41655),
+       kO = MO(41666),
+       aO = MO(41669),
+       QO = MO(1386);
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L668-L669` → after: `L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/303.js#L148) · [Before (L668-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/303.js#L668-L669)

```diff
-         locked: JI,
-         children: iI
+         player: DO
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L671-L673` → after: `L150-L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L150-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/303.js#L150-L153) · [Before (L671-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/303.js#L671-L673)

```diff
-       return JI ? (0, dI.jsx)(hJ, {
-         children: iI
-       }) : iI
+       const MO = (0, kO.j)((0, kO.d)(DO));
+       return "loaded" === MO.status && null !== MO.response.achView && (0, aO.r)(MO.response.achView, !1) ? (0, QO.jsx)(gO, {
+         view: MO.response.achView
+       }) : null
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L679` → after: `L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/303.js#L159) · [Before (L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/303.js#L679)

```diff
-         children: iI
+         view: MO
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L682-L690` → after: `L162-L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L162-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/303.js#L162-L183) · [Before (L682-L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/303.js#L682-L690)

```diff
-         t: pI
-       } = (0, DI.D)(), {
-         userContext: rI
-       } = (0, gI.b)(), mI = null !== (JI = rI.dailyDrop) && void 0 !== JI && JI.hidden ? pI("dailyDrop:lockedFromHidden") : pI("dailyDrop:lockedFrom");
-       return (0, dI.jsx)(gJ.g, {
-         tooltipInner: (0, dI.jsx)(dI.Fragment, {
-           children: mI
-         }),
-         children: iI
+         t: kO,
+         selectedLanguage: aO
+       } = (0, SO.E)();
+       if (!TO.b && 0 === MO.achShowcase.length) return null;
+       const LO = (0, TO.k)(null !== (DO = MO.achXp) && void 0 !== DO ? DO : 0);
+       return (0, QO.jsxs)("div", {
+         className: "ProfileCardAchievements",
+         children: [TO.b && (0, QO.jsxs)("span", {
+           className: "ProfileCardAchievementsLevel SmallTextBold",
+           title: (0, uO.Z)(kO, aO.code, LO),
+           style: {
+             color: (0, TO.i)(LO.level)
+           },
+           children: [(0, QO.jsx)(HO.b, {
+             name: "trophy"
+           }), kO("achievements:accountLevel", {
+ ... (6 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L693-L720` → after: `L186-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L186-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/303.js#L186-L207) · [Before (L693-L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/303.js#L693-L720)

```diff
-     const ZJ = (0, pI.memo)((function(II) {
-       var JI, iI;
-       let {
-         sections: MI,
-         jump: jI,
-         onSectionShown: oI
-       } = II;
-       const {
-         t: fI
-       } = (0, DI.D)(), {
-         userContext: sI,
-         isUserContextUpdating: tI
-       } = (0, gI.b)(), SI = (0, rI.b)(), {
-         gameState: YI
-       } = (0, cI.o)(["gameState"]), [RI, JJ] = (0, pI.useState)({}), pJ = (0, pI.useRef)(RI);
-       pJ.current = RI;
- ... (12 more removed lines; see GitHub link above)
+   },
+   41666: (OO, DO, MO) => {
+     MO.d(DO, {
+       d: () => ZO,
+       g: () => PO,
+       j: () => KO
+     });
+     var TO = MO(63),
+       SO = MO(2176),
+       HO = MO.n(SO),
+       IO = MO(662),
+       uO = MO(675),
+       kO = MO(2386),
+       aO = MO(1989),
+       QO = MO(2194),
+       LO = MO(2186),
+ ... (6 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L722-L728` → after: `L209-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L209-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/303.js#L209-L212) · [Before (L722-L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/303.js#L722-L728)

```diff
-       function VJ() {
-         null !== NJ.current && (clearTimeout(NJ.current), NJ.current = null);
-         const II = AJ.current;
-         null !== II && (AJ.current = null, (0, lI.d)(sI, [
-           ["emote", II]
-         ]))
-       }
+     function PO() {
+       zO.clear();
+       for (const OO of EO) OO()
+     }
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L730` → after: `L214-L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L214-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/303.js#L214-L235) · [Before (L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/303.js#L730)

```diff
-       function bJ(II, JI, iI) {
+     function xO(OO) {
+       var DO, MO, TO;
+       return `${null!==(DO=OO.playerUrlId)&&void 0!==DO?DO:""}|${null!==(MO=OO.playerLowerCaseName)&&void 0!==MO?MO:""}|${null!==(TO=OO.achScope)&&void 0!==TO?TO:""}|${!0===OO.achAll}`
+     }
+     const XO = new Set([420, 435]),
+       pO = new WeakSet;
+     const wO = 1500;
+ 
+     function CO(OO, DO) {
+       const MO = xO(DO),
+         TO = zO.get(MO);
+       if ((null === TO || void 0 === TO ? void 0 : TO.userContext) === OO) return TO.response;
+       const SO = async function(OO, DO) {
+         try {
+           return await OO()
+         } catch (TO) {
+ ... (6 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L732-L740` → after: `L237-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L237-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/303.js#L237-L240) · [Before (L732-L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/303.js#L732-L740)

```diff
-         DJ.current = {
-           ...DJ.current,
-           [II]: JI
-         }, SI(), iI && (0, lI.d)(sI, [
-           [II, JI]
-         ]);
-         const rI = (0, LI.h)(JI),
-           mI = zI(II, JI);
-         rI && null !== mI && EJ((II => ({
+         return (null === (OO = zO.get(MO)) || void 0 === OO ? void 0 : OO.response) === SO
+       })).then((OO => function(OO) {
+         var DO, MO;
+         return null === OO.achView ? OO : {
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L742-L744` → after: `L242-L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L242-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/303.js#L242-L255) · [Before (L742-L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/303.js#L742-L744)

```diff
-           [mI]: parseInt(rI[1])
-         }))), null !== (pI = hJ.current) && void 0 !== pI && pI.isReady() && hJ.current.updateCosmetic(II, JI)
-       }
+           achReleasedScopes: null !== (DO = OO.achReleasedScopes) && void 0 !== DO ? DO : [],
+           achOwnAll: null !== (MO = OO.achOwnAll) && void 0 !== MO ? MO : null
+         }
+       }(OO)));
+       return zO.set(MO, {
+         userContext: OO,
+         response: SO
+       }), SO.catch((OO => {
+         var DO;
+         ! function(OO) {
+           OO instanceof IO.b && XO.has(OO.httpCode) || OO instanceof Error && pO.has(OO) || (0, kO.reportClientError)("uncaught", OO, `achievements_${(0,LO.g)(OO)}`)
+         }(OO), (null === (DO = zO.get(MO)) || void 0 === DO ? void 0 : DO.response) === SO && zO.delete(MO)
+       })), SO
+     }
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L746-L752` → after: `L257-L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L257-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/303.js#L257-L261) · [Before (L746-L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/303.js#L746-L752)

```diff
-       function WJ(II) {
-         JJ((JI => {
-           const iI = {
-             ...JI
-           };
-           return delete iI[II], iI
-         }))
+     function ZO(OO) {
+       return OO.urlId ? {
+         playerUrlId: OO.urlId
+       } : {
+         playerLowerCaseName: OO.name.toLowerCase()
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L755-L769` → after: `L265-L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L265-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/303.js#L265-L273) · [Before (L755-L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/303.js#L755-L769)

```diff
-       function GJ(II) {
-         Object.keys(RI).length > 0 && JJ({});
-         const JI = (0, vI.n)(II, DJ.current, jJ, fJ);
-         for (const [iI, pI] of JI) bJ(iI, pI, !1);
-         JI.length > 0 && (0, lI.d)(sI, JI)
-       }(0, ZI.e)("cosmeticsUpdated", (II => {
-         let JI = !1;
-         for (const {
-             local: iI,
-             EI: pI,
-             gI: rI
-           }
-           of II) {
-           if (!iI) return;
-           JI = !0, LJ.current || bJ(pI, rI, !1), SI()
+     function KO(OO) {
+       const {
+         userContext: DO,
+         isUserContextUpdating: MO
+       } = (0, gO.d)(), SO = null === OO || void 0 === OO ? void 0 : OO.playerUrlId, HO = null === OO || void 0 === OO ? void 0 : OO.playerLowerCaseName, IO = null === OO || void 0 === OO ? void 0 : OO.achScope, uO = null === OO || void 0 === OO ? void 0 : OO.achAll, kO = OO && xO … [truncated]
+         key: null,
+         userContext: null,
+         state: {
+           status: "loading"
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L771-L775` → after: `L275-L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L275-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/303.js#L275-L281) · [Before (L771-L775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/303.js#L771-L775)

```diff
-         JI && (LJ.current = !0)
-       })), (0, pI.useEffect)((() => {
-         if (!tI) {
-           for (const [II, JI] of Object.entries(sI.getPlayerCosmetics())) bJ(II, JI, !1);
-           SI()
+       }), [LO, zO] = (0, TO.useState)(0);
+       return (0, TO.useEffect)((() => {
+         const OO = () => {
+           zO((OO => OO + 1))
+         };
+         return EO.add(OO), () => {
+           EO.delete(OO)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L777-L845` → after: `L283-L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L283-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/303.js#L283-L303) · [Before (L777-L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/303.js#L777-L845)

```diff
-       }), [tI]), (0, pI.useEffect)((() => () => {
-         VJ()
-       }), []);
-       const jJ = sI.getOwnedCosmeticPacks(),
-         oJ = (0, HJ.d)(sI.dailyDrop, jJ),
-         fJ = (II, JI) => (0, HJ.e)(oJ, II, JI),
-         sJ = (0, bI.usePurchasesAllowed)(),
-         tJ = (0, pI.useMemo)((() => {
-           const II = new Map;
-           for (const JI of MI) "characters" !== JI && II.set(JI, iJ(JI, jJ, sJ, mJ));
-           return II
-         }), [MI, jJ, sJ, mJ]),
-         SJ = sI.getPlayerRanks(),
-         TJ = sI === wI.NULL_USER_CONTEXT ? "" : sI.getPlayerName(),
-         dJ = null !== (JI = null !== (iI = RI.nameColour) && void 0 !== iI ? iI : sI.getPlayerCosmetics().nameColour) && void 0 !== JI ? JI : kI.e,
-         aJ = (0, pI.useMemo)((() => ({
- ... (53 more removed lines; see GitHub link above)
+       }), []), (0, TO.useEffect)((() => {
+         if (null === kO || MO) return;
+         let OO = !0;
+         return QO((OO => OO.key === kO && OO.userContext === DO && "loaded" === OO.state.status ? OO : {
+           key: kO,
+           userContext: DO,
+           state: {
+             status: "loading"
+           }
+         })), CO(DO, {
+           playerUrlId: SO,
+           playerLowerCaseName: HO,
+           achScope: IO,
+           achAll: uO
+         }).then((MO => {
+           OO && QO({
+ ... (5 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L912-L920` → after: `L306-L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L306-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/303.js#L306-L311) · [Before (L912-L920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/303.js#L912-L920)

```diff
-         }, JI)
-       }
- 
-       function Ii() {
-         return (0, dI.jsxs)(dI.Fragment, {
-           children: [!1, (0, dI.jsx)(aI, {
-             wornOutfit: (0, qI.k)(DJ.current),
-             onApply: II => {
-               GJ(II)
+         })).catch((MO => {
+           console.error("Failed to load player achievements", MO), OO && QO({
+             key: kO,
+             userContext: DO,
+             state: {
+               status: "failed"
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L922-L1029` → after: `L313-L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L313-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/303.js#L313-L318) · [Before (L922-L1029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/303.js#L922-L1029)

```diff
-           }), (0, dI.jsx)("div", {
-             className: "CharacterPresetsGrid",
-             children: OJ.map((II => {
-               let [JI, iI] = II;
-               const {
-                 cosmetics: pI
-               } = iI, rI = (0, XI.f)(iI), mI = (0, vI.B)(pI, jJ), EI = !mI && function(II, JI) {
-                 return Object.entries(JI).some((JI => {
-                   let [iI, pI] = JI;
-                   return (0, HJ.e)(II, iI, pI)
-                 }))
-               }(oJ, pI), gI = mI || EI, wI = (0, qI.e)(rI, RI), MI = !wI && (0, qI.e)(pI, DJ.current);
-               return (0, dI.jsx)(qJ, {
-                 locked: EI,
-                 children: (0, dI.jsxs)("div", {
-                   "data-pad-focusable": !0,
- ... (92 more removed lines; see GitHub link above)
+           })
+         })), () => {
+           OO = !1
+         }
+       }), [kO, MO, DO, LO]), aO.key === kO ? aO.state : {
+         status: "loading"
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L1031-L1110` → after: `L320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/303.js#L320) · [Before (L1031-L1110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/303.js#L1031-L1110)

```diff
-       return (0, dI.jsx)("div", {
-         className: "CharCustomisationBody",
-         children: (0, dI.jsxs)("div", {
-           className: "CharCustomisationBodyInner",
-           children: [(0, dI.jsx)("div", {
-             ref: ZJ,
-             className: "CharCustomisPartSelectorWrapper",
-             ...KJ,
-             children: MI.map((II => {
-               const JI = (0, xJ.d)(II, DJ.current);
-               return (0, dI.jsxs)("section", {
-                 ref: cJ(II),
-                 className: uI()("CharCustomisationSection", {
-                   CharCustomisationSectionPending: !yJ(II)
-                 }),
-                 children: [(0, dI.jsxs)("h3", {
- ... (64 more removed lines; see GitHub link above)
+     }
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L1112` → after: `L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/303.js#L322) · [Before (L1112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/303.js#L1112)

```diff
-   39341: (II, JI, iI) => {
+   41669: (OO, DO, MO) => {
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L1115` → after: `L325-L329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L325-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/303.js#L325-L329) · [Before (L1115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/303.js#L1115)

```diff
-       h: () => EI
+       f: () => kO,
+       i: () => LO,
+       l: () => aO,
+       n: () => IO,
+       r: () => uO
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L1117-L1155` → after: `L331-L351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L331-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/303.js#L331-L351) · [Before (L1117-L1155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/303.js#L1117-L1155)

```diff
-     var pI = iI(2679),
-       rI = iI(2066);
-     const mI = new class {
-       constructor() {
-         this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1, this.inFlight = Promise.resolve(!0), this.sendsInFlight = 0, this.heldWaiters = []
-       }
-       save(II, JI) {
-         II !== this.userContext && this.sendHeld(), this.userContext = II;
-         for (const [pI, rI] of JI) this.pending.set(pI, rI);
-         if (null !== this.timer) return;
-         const iI = this.lastSentAt + 1100 - Date.now();
-         iI <= 0 ? this.send(II) : (this.timer = setTimeout((() => {
-           this.sendHeld()
-         }), iI), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
-           "hidden" === document.visibilityState && this.sendHeld()
-         }))))
- ... (23 more removed lines; see GitHub link above)
+     var TO = MO(38497),
+       SO = MO(4412),
+       HO = MO(4406);
+ 
+     function IO(OO) {
+       return OO.achRecent.length > 0 || OO.achSets.some((OO => OO.achUnlocked > 0))
+     }
+ 
+     function uO(OO, DO) {
+       var MO;
+       return DO || (null !== (MO = OO.achXp) && void 0 !== MO ? MO : 0) > 0 || IO(OO)
+     }
+ 
+     function kO(OO, DO) {
+       let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : TO.d;
+       const IO = [],
+ ... (5 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L1157-L1160` → after: `L353-L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L353-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/303.js#L353-L359) · [Before (L1157-L1160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/303.js#L1157-L1160)

```diff
-       whenSaved() {
-         return null === this.timer ? this.inFlight : new Promise((II => {
-           this.heldWaiters.push(II)
-         }))
+       if (0 === IO.length && 0 === uO.length) return null;
+       const aO = new Set(uO);
+       return {
+         keys: IO,
+         xp: kO,
+         inGames: uO.length,
+         inGameScope: 1 === aO.size ? [...aO][0] : null
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L1162` → after: `L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/303.js#L361) · [Before (L1162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/303.js#L1162)

```diff
-     };
+     }
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L1164-L1165` → after: `L363-L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L363-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/303.js#L363-L364) · [Before (L1164-L1165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/303.js#L1164-L1165)

```diff
-     function EI() {
-       return mI.whenSaved()
+     function aO(OO) {
+       return OO.achSets.filter((OO => OO.achScope !== SO.ab && OO.achUnlocked > 0)).sort(((OO, DO) => DO.achUnlocked - OO.achUnlocked || DO.achUnlocked / DO.achTotal - OO.achUnlocked / OO.achTotal))
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L1168-L1175` → after: `L368-L373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L368-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/303.js#L368-L373) · [Before (L1168-L1175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/303.js#L1168-L1175)

```diff
-     function gI(II, JI) {
-       for (const [iI, pI] of JI) II.setPlayerCosmetics(iI, pI);
-       if (null === pI.gameBridge.latest("connectedGame").websocketUrl) mI.save(II, JI);
-       else
-         for (const [iI, rI] of JI) pI.gameBridge.send("updateMyCosmetic", {
-           EI: iI,
-           gI: rI
-         })
+     function LO(OO) {
+       return OO > QO + 1 ? QO : OO
+     }
+ 
+     function gO(OO) {
+       return OO.achRecent.filter((DO => null === DO.achKey || !OO.achShowcase.includes(DO.achKey)))
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L1178` → after: `L376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/303.js#L376) · [Before (L1178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/303.js#L1178)

```diff
-   45392: (II, JI, iI) => {
+   41257: (OO, DO, MO) => {
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L1180-L1181` → after: `L378-L380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L378-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/303.js#L378-L380) · [Before (L1180-L1181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/303.js#L1180-L1181)

```diff
-       d: () => MI,
-       h: () => wI,
+       b: () => SO,
+       f: () => PO,
+       i: () => EO,
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L1184-L1188` → after: `L383-L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L383-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/303.js#L383-L394) · [Before (L1184-L1188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/303.js#L1184-L1188)

```diff
-     var pI = iI(139);
-     const rI = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2]," … [truncated]
-     let mI = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brow … [truncated]
-       EI = rI;
-     new Map, new Map, new Map;
+     var TO = MO(39102);
+     const SO = !1,
+       HO = 12e3,
+       IO = 101,
+       uO = TO.e,
+       kO = (() => {
+         const OO = (HO / 1e3) ** (1 / (IO - 2)),
+           DO = 1e3 / uO,
+           MO = [0, 0];
+         for (let TO = 2; TO <= IO; TO++) MO.push(MO[TO - 1] + Math.round(DO * OO ** (TO - 2)) * uO);
+         return MO
+       })();
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L1191-L1192` → after: `L397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/303.js#L397) · [Before (L1191-L1192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/303.js#L1191-L1192)

```diff
-       var JI;
-       return null !== (JI = (0, pI.b)(mI, II)) && void 0 !== JI ? JI : null
+       return OO < IO ? kO[OO + 1] - kO[OO] : HO
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L1196-L1197` → after: `L401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/303.js#L401) · [Before (L1196-L1197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/303.js#L1196-L1197)

```diff
-       var JI;
-       return null !== (JI = (0, pI.b)(EI, II)) && void 0 !== JI ? JI : null
+       return OO <= IO ? kO[Math.max(OO, 1)] : kO[IO] + (OO - IO) * HO
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L1200-L1202` → after: `L404-L413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L404-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/303.js#L404-L413) · [Before (L1200-L1202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/303.js#L1200-L1202)

```diff
-     function MI(II, JI) {
-       const iI = II[JI];
-       return void 0 === iI || null === ("pet" === JI ? gI(iI) : wI(iI)) ? null : iI
+     function LO(OO) {
+       let DO;
+       if (OO >= kO[IO]) DO = IO + Math.floor((OO - kO[IO]) / HO);
+       else
+         for (DO = 1; kO[DO + 1] <= OO;) DO++;
+       return {
+         level: DO,
+         xpIntoLevel: OO - QO(DO),
+         xpForNextLevel: aO(DO)
+       }
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L1205` → after: `L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/303.js#L447) · [Before (L1205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/303.js#L1205)

```diff
-   47006: (II, JI, iI) => {
+   41661: (OO, DO, MO) => {
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L1208` → after: `L451-L453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L451-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/303.js#L451-L453) · [Before (L1208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/303.js#L1208)

```diff
-       h: () => EI
+       h: () => gO,
+       j: () => aO,
+       n: () => zO
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L1210-L1211` → after: `L455-L464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L455-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/303.js#L455-L464) · [Before (L1210-L1211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/303.js#L1210-L1211)

```diff
-     var pI = iI(139),
-       rI = iI(45392);
+     var TO = MO(115),
+       SO = MO(4406),
+       HO = MO(4412),
+       IO = MO(4400);
+     const uO = 3,
+       kO = 64,
+       aO = 20,
+       QO = 64,
+       LO = 1;
+     new Set(["unlocks", "claims", "counters", "modesPlayed", "showcase", "showcaseChosenAt", "creatorGames", "seeds", "companions", "announcedOutOfGame", "schema"]), new Set(["equippedTitle", "levelRewardsClaimed", "playXpRate", "pinned"]);
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L1213-L1214` → after: `L466-L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L466-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/303.js#L466-L480) · [Before (L1213-L1214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/303.js#L1213-L1214)

```diff
-     function mI(II, JI) {
-       return "pet" === II || "aura" === II ? (0, rI.d)(JI, II) : null
+     function gO() {
+       return {
+         unlocks: (0, TO.h)(),
+         claims: (0, TO.h)(),
+         counters: (0, TO.h)(),
+         modesPlayed: [],
+         showcase: [],
+         showcaseChosenAt: 0,
+         creatorGames: [],
+         seeds: (0, TO.h)(),
+         companions: (0, TO.h)(),
+         announcedOutOfGame: [],
+         schema: LO,
+         unknownFields: (0, TO.h)()
+       }
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L1217-L1219` → after: `L483-L489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L483-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/303.js#L483-L489) · [Before (L1217-L1219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/303.js#L1217-L1219)

```diff
-     function EI(II, JI) {
-       var iI, mI, EI;
-       return null !== (iI = null !== (mI = (0, pI.b)(II, JI)) && void 0 !== mI ? mI : null === (EI = (0, rI.h)(JI)) || void 0 === EI ? void 0 : EI.ownInFirstPerson) && void 0 !== iI && iI
+     function zO(OO) {
+       const DO = new Set(OO.filter((OO => {
+           var DO;
+           return "string" === typeof OO && (null === (DO = (0, SO.m)(OO)) || void 0 === DO ? void 0 : DO.scope) === HO.ab
+         }))),
+         MO = IO.e.filter((OO => DO.has(OO)));
+       return [...new Set([...MO, ...DO])].slice(0, QO)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/304.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/304.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/304.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/304.js#L2)

```diff
- export const ids = [304];
+ export const ids = [302, 304];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L4` → after: `L4-L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L4-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/304.js#L4-L262) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/304.js#L4)

```diff
-   39503: (II, JI, iI) => {
+   44226: (OO, DO, MO) => {
+     MO.r(DO), MO.d(DO, {
+       GameAchievementsPanel: () => iO,
+       default: () => yO
+     });
+     MO(41639);
+     var TO = MO(63),
+       SO = MO(1348),
+       HO = MO.n(SO),
+       IO = MO(1309),
+       uO = MO(38497),
+       kO = MO(44242),
+       aO = MO(1489),
+       QO = MO(44231),
+       LO = MO(1564),
+       gO = MO(1940),
+ ... (243 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L9-L458` → after: `L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/304.js#L266) · [Before (L9-L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/304.js#L9-L458)

```diff
-     var pI = iI(6305);
- 
-     function rI() {
-       if ("undefined" === typeof BroadcastChannel) return null;
-       const II = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
-       try {
-         const JI = new BroadcastChannel(pI.l);
-         JI.postMessage({
-           stored: II
-         }), JI.close()
-       } catch {
-         return null
-       }
-       return II
-     }
- 
- ... (434 more removed lines; see GitHub link above)
+     const TO = 10
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/305.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/305.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/305.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/305.js#L2)

```diff
- export const ids = [305];
+ export const ids = [302, 305];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L4` → after: `L4-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L4-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/305.js#L4-L212) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/305.js#L4)

```diff
-   39511: (II, JI, iI) => {
+   44656: (OO, DO, MO) => {
+     MO.d(DO, {
+       c: () => PO,
+       e: () => zO
+     });
+     MO(44287);
+     var TO = MO(63),
+       SO = MO(1348),
+       HO = MO.n(SO),
+       IO = MO(1489),
+       uO = MO(1564),
+       kO = MO(38485),
+       aO = MO(44284),
+       QO = MO(41655),
+       LO = MO(44665),
+       gO = MO(1386);
+ ... (193 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L6-L21` → after: `L214-L715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L214-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/305.js#L214-L715) · [Before (L6-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/305.js#L6-L21)

```diff
-       packDisplayName: () => DI,
-       packModelMessage: () => LI,
-       packModelSummary: () => HI,
-       refusedPackModels: () => XI
-     });
-     var pI = iI(6230),
-       rI = iI(6238);
-     const mI = "DRACO",
-       EI = 0,
-       gI = 1,
-       wI = 0,
-       MI = 1,
-       uI = 32768;
- 
-     function xI(II) {
-       const JI = new DataView(II.buffer, II.byteOffset, II.byteLength);
+       default: () => cO
+     });
+     var TO = MO(63),
+       SO = MO(383),
+       HO = MO(13),
+       IO = MO(1357),
+       uO = MO(1372),
+       kO = MO(44265),
+       aO = MO(2160),
+       QO = MO(44268);
+ 
+     function LO(OO) {
+       switch (OO.kind) {
+         case "unlock":
+           return [OO.event.key];
+         case "moreUnlocks":
+ ... (486 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L23-L36` → after: `L717-L746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L717-L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/305.js#L717-L746) · [Before (L23-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/305.js#L23-L36)

```diff
-       const pI = () => {
-           if (iI >= II.byteLength) throw new RangeError("past the stream");
-           return II[iI++]
-         },
-         rI = () => {
-           if (iI + 4 > II.byteLength) throw new RangeError("past the stream");
-           const pI = JI.getUint32(iI, !0);
-           return iI += 4, pI
-         },
-         xI = () => {
-           let II = 0;
-           for (let JI = 0; JI < 35; JI += 7) {
-             const iI = pI();
-             if (II += (127 & iI) * 2 ** JI, 0 === (128 & iI)) return II
+       for (const HO in OO.unlocks) {
+         var SO;
+         (null === (SO = (0, TO.m)(HO)) || void 0 === SO ? void 0 : SO.scope) === DO && MO++
+       }
+       return MO
+     }
+ 
+     function HO(OO) {
+       const {
+         creatorSet: DO
+       } = OO, MO = [];
+       if (DO) {
+         const {
+           scope: HO,
+           name: IO
+         } = DO.game, uO = DO.achievements.map((DO => {
+ ... (14 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L38-L152` → after: `L748-L765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L748-L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/305.js#L748-L765) · [Before (L38-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/305.js#L38-L152)

```diff
-           throw new RangeError("varint too long")
-         };
-       try {
-         for (let II = 0; II < mI.length; II++)
-           if (pI() !== mI.charCodeAt(II)) return null;
-         const JI = pI(),
-           kI = pI(),
-           eI = pI(),
-           PI = pI(),
-           DI = pI() | pI() << 8;
-         if (2 !== JI) return null;
-         0 !== (DI & uI) && function(II, JI, iI) {
-           const pI = () => {
-               JI(iI())
-             },
-             rI = () => {
- ... (99 more removed lines; see GitHub link above)
+         }));
+         MO.push({
+           scope: HO,
+           name: IO,
+           current: !0,
+           unlocked: SO(OO, HO),
+           total: uO.length,
+           achievements: [...uO.filter((OO => null !== OO.unlockedAt)), ...uO.filter((OO => null === OO.unlockedAt))]
+         })
+       }
+       for (const TO of OO.creatorGames) TO.scope !== (null === DO || void 0 === DO ? void 0 : DO.game.scope) && MO.push({
+         scope: TO.scope,
+         name: TO.name,
+         current: !1,
+         unlocked: SO(OO, TO.scope),
+         total: null,
+ ... (2 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L157-L163` → after: `L770-L785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L770-L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/305.js#L770-L785) · [Before (L157-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/305.js#L157-L163)

```diff
-       const iI = Object.keys(JI);
-       if (0 === iI.length) return null;
-       if (1 === iI.length) return LI(II, iI[0], JI[iI[0]]);
-       const pI = iI.map((II => `"${II}" ${JI[II]}`)).join("; ");
-       return `Texture pack "${II}": ${iI.length} models were not loaded (${pI}). The default models are used instead.`
-     }
-   }
+       const MO = (0, TO.m)(DO);
+       if (!MO || !(0, TO.j)(MO.scope)) return null;
+       const [SO] = HO(OO), IO = null !== SO && void 0 !== SO && SO.current && SO.scope === MO.scope ? SO.achievements.find((OO => OO.key === DO)) : void 0;
+       return IO ? {
+         ...IO,
+         gameName: SO.name
+       } : null
+     }
+   },
+   39102: (OO, DO, MO) => {
+     MO.d(DO, {
+       e: () => TO
+     });
+     const TO = 10
+   },
+   44287: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/306.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/306.js` (28 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L5-L8` → after: `L4-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L4-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/306.js#L4-L25) · [Before (L5-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/306.js#L5-L8)

```diff
-   42842: (II, JI, iI) => {
-     function pI() {
-       return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
-     }
+   39130: (OO, DO, MO) => {
+     MO.d(DO, {
+       c: () => CO,
+       e: () => ZO,
+       h: () => wO
+     });
+     var TO = MO(1348),
+       SO = MO.n(TO),
+       HO = MO(2056),
+       IO = MO(647),
+       uO = MO(4133),
+       kO = MO(1489),
+       aO = MO(2685),
+       QO = MO(1940),
+       LO = MO(2768),
+       gO = MO(3204),
+ ... (6 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L10-L11` → after: `L27-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L27-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/306.js#L27-L30) · [Before (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/306.js#L10-L11)

```diff
-     function rI(II) {
-       return II instanceof Uint8Array && (!pI() || !Buffer.isBuffer(II))
+     function wO(OO, DO) {
+       (0, aO.usePurchasesAllowed)(), (0, xO.d)();
+       const MO = DO && (0, HO.i)(IO.d.id, Date.now());
+       return (0, PO.i)() && (!OO || MO)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L15` → after: `L34-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L34-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/306.js#L34-L105) · [Before (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/306.js#L15)

```diff
-       return II instanceof ArrayBuffer
+       let {
+         waitingCount: DO,
+         hasHyperRank: MO,
+         accruing: TO
+       } = OO;
+       const {
+         t: aO
+       } = (0, kO.E)(), gO = wO(MO, TO), PO = TO && (0, HO.i)(IO.d.id, Date.now()), xO = (0, XO.h)(gO && PO);
+       if (!gO) return null;
+       const CO = () => {
+           (0, EO.d)({
+             productId: uO.l.id,
+             start: "ask",
+             source: "seasonPassGift"
+           })
+         },
+ ... (56 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L19-L37` → after: `L109-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L109-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/306.js#L109-L117) · [Before (L19-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/306.js#L19-L37)

```diff
-       return !!pI() && Buffer.isBuffer(II)
-     }
-     var gI = iI(42850).b,
-       wI = iI(42854).e,
-       MI = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
-     JI.e = function(II) {
-       if (!rI(II) && !mI(II) && !EI(II)) throw new TypeError(MI);
-       var JI = !1,
-         iI = !1;
-       rI(II) ? JI = !0 : mI(II) && (iI = !0, II = new Uint8Array(II));
-       var pI, gI, uI, xI = new wI(II),
-         kI = xI.maxCompressedLength();
-       if (JI ? (pI = new Uint8Array(kI), uI = xI.compressToBuffer(pI)) : iI ? (pI = new ArrayBuffer(kI), gI = new Uint8Array(pI), uI = xI.compressToBuffer(gI)) : (pI = Buffer.alloc(kI), uI = xI.compressToBuffer(pI)), !pI.slice) {
-         var eI = new Uint8Array(Array.prototype.slice.call(pI, 0, uI));
-         if (JI) return eI;
-         if (iI) return eI.buffer;
- ... (3 more removed lines; see GitHub link above)
+       (0, HO.i)(IO.d.id, Date.now()) ? (0, EO.d)({
+         productId: uO.l.id,
+         start: "me",
+         source: OO
+       }) : (0, gO.s)({
+         mode: "self",
+         source: OO,
+         openItem: "superRank"
+       })
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L40-L49` → after: `L120-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L120-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/306.js#L120-L157) · [Before (L40-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/306.js#L40-L49)

```diff
-   42854: (II, JI) => {
-     var iI = new Array(15);
- 
-     function pI(II, JI) {
-       return 506832829 * II >>> JI
-     }
- 
-     function rI(II, JI) {
-       return II[JI] + (II[JI + 1] << 8) + (II[JI + 2] << 16) + (II[JI + 3] << 24)
-     }
+   39106: (OO, DO, MO) => {
+     MO.d(DO, {
+       e: () => bO,
+       f: () => FO,
+       g: () => mO,
+       h: () => BO
+     });
+     var TO = MO(63),
+       SO = MO(1348),
+       HO = MO.n(SO),
+       IO = MO(5064),
+       uO = MO(4811),
+       kO = MO(654);
+     var aO = MO(1489),
+       QO = MO(1804),
+       LO = MO(5034),
+ ... (22 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L51-L53` → after: `L159-L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L159-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/306.js#L159-L191) · [Before (L51-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/306.js#L51-L53)

```diff
-     function mI(II, JI, iI) {
-       return II[JI] === II[iI] && II[JI + 1] === II[iI + 1] && II[JI + 2] === II[iI + 2] && II[JI + 3] === II[iI + 3]
-     }
+     function NO(OO) {
+       let {
+         reward: DO
+       } = OO;
+       const {
+         t: MO
+       } = (0, aO.E)(), {
+         userContext: TO
+       } = (0, wO.d)(), SO = (0, WO.e)(), HO = TO.getOwnedCosmeticPacks(), IO = (0, LO.w)(DO);
+       if ("cosmetic" !== DO.kind || null === DO.pack || !HO.includes(DO.pack) || null === IO) return null;
+       const uO = function(OO, DO, MO) {
+         if (0 === Object.keys(MO.cosmetics).length) return null === MO.emote ? null : (0, iO.v)(OO).includes(MO.emote) ? [] : [
+           ["emote", (0, iO.k)(OO, MO.emote)]
+         ];
+         const TO = (0, YO.c)(OO.dailyDrop, DO);
+         return (0, iO.n)(MO.cosmetics, OO.getPlayerCosmetics(), DO, ((OO, DO) => (0, YO.g)(TO, OO, DO)))
+ ... (17 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L55-L61` → after: `L193-L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L193-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/306.js#L193-L293) · [Before (L55-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/306.js#L55-L61)

```diff
-     function EI(II, JI, iI, pI, rI) {
-       return iI <= 60 ? (pI[rI] = iI - 1 << 2, rI += 1) : iI < 256 ? (pI[rI] = 240, pI[rI + 1] = iI - 1, rI += 2) : (pI[rI] = 244, pI[rI + 1] = iI - 1 & 255, pI[rI + 2] = iI - 1 >>> 8, rI += 3),
-         function(II, JI, iI, pI, rI) {
-           var mI;
-           for (mI = 0; mI < rI; mI++) iI[pI + mI] = II[JI + mI]
-         }(II, JI, pI, rI, iI), rI + iI
-     }
+     function hO(OO) {
+       let {
+         reward: DO,
+         rewardKey: MO,
+         tileState: SO,
+         claiming: HO,
+         hasHyperRank: IO,
+         skipPrice: uO,
+         confirmedSkipPrice: kO,
+         boostChoice: QO,
+         onClaim: LO,
+         closePreview: gO,
+         reopenPreview: zO
+       } = OO;
+       const {
+         t: EO,
+ ... (85 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L63-L64` → after: `L295-L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L295-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/306.js#L295-L301) · [Before (L63-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/306.js#L63-L64)

```diff
-     function gI(II, JI, iI, pI) {
-       return pI < 12 && iI < 2048 ? (II[JI] = 1 + (pI - 4 << 2) + (iI >>> 8 << 5), II[JI + 1] = 255 & iI, JI + 2) : (II[JI] = 2 + (pI - 1 << 2), II[JI + 1] = 255 & iI, II[JI + 2] = iI >>> 8, JI + 3)
+     function BO(OO, DO) {
+       let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+       mO((0, fO.jsx)(oO, {
+         reward: OO,
+         rewardKey: DO,
+         confirmedSkipPrice: MO
+       }))
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L67-L69` → after: `L304-L310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L304-L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/306.js#L304-L310) · [Before (L67-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/306.js#L67-L69)

```diff
-     function wI(II, JI, iI, pI) {
-       for (; pI >= 68;) JI = gI(II, JI, iI, 64), pI -= 64;
-       return pI > 64 && (JI = gI(II, JI, iI, 60), pI -= 60), gI(II, JI, iI, pI)
+     function mO(OO) {
+       const DO = QO.NotificationProvider.showCustomPopup({
+         body: OO
+       });
+       JO = DO, DO.getResult().finally((() => {
+         JO === DO && (JO = null)
+       }))
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L72-L105` → after: `L313-L315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L313-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/306.js#L313-L315) · [Before (L72-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/306.js#L72-L105)

```diff
-     function MI(II, JI, gI, MI, uI) {
-       for (var xI = 1; 1 << xI <= gI && xI <= 14;) xI += 1;
-       var kI = 32 - (xI -= 1);
-       "undefined" === typeof iI[xI] && (iI[xI] = new Uint16Array(1 << xI));
-       var eI, PI = iI[xI];
-       for (eI = 0; eI < PI.length; eI++) PI[eI] = 0;
-       var DI, LI, XI, HI, qI, hI, ZI, KI, yI, cI, nI = JI + gI,
-         CI = JI,
-         FI = JI,
-         NI = !0;
-       if (gI >= 15)
-         for (DI = nI - 15, XI = pI(rI(II, JI += 1), kI); NI;) {
-           hI = 32, HI = JI;
-           do {
-             if (LI = XI, ZI = hI >>> 5, hI += 1, HI = (JI = HI) + ZI, JI > DI) {
-               NI = !1;
- ... (18 more removed lines; see GitHub link above)
+     function FO() {
+       var OO;
+       null === (OO = JO) || void 0 === OO || OO.tearDownNotification()
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L109` → after: `L326-L410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L326-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/306.js#L326-L410) · [Before (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/306.js#L109)

```diff
-       this.array = II
+       var DO;
+       let {
+         reward: MO,
+         rewardKey: SO,
+         confirmedSkipPrice: uO
+       } = OO;
+       const {
+         t: kO,
+         selectedLanguage: QO
+       } = (0, aO.E)(), {
+         userContext: XO
+       } = (0, wO.d)(), CO = (0, zO.g)("listen"), UO = "loaded" === CO.status ? CO.view : null, sO = (0, LO.B)(MO), AO = (0, TO.useMemo)((() => null === sO ? (0, LO.w)(MO) : null), [MO, sO]), {
+         tier: RO,
+         track: jO
+       } = SO, eO = null !== UO && RO === UO.config.tierCount, yO = null !== (DO = null === UO || void 0 === UO ? void 0 : UO.tileState(SO)) && void 0 !== DO ? DO : null, iO = (0, EO.h)((0, LO.q)(MO)), YO = (0, rO.y)(), WO = "superGemBonus" === MO.kind && "claimed" === yO ? MO.bun … [truncated]
+         bonuses: NO,
+ ... (69 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L132-L133` → after: `L414-L434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L414-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/306.js#L414-L434) · [Before (L132-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/306.js#L132-L133)

```diff
-       var mI;
-       for (mI = 0; mI < rI; mI++) iI[pI + mI] = II[JI + mI]
+       let {
+         tier: HO,
+         track: IO
+       } = MO;
+       const uO = "hyper" === IO && !DO.state.hasHyperRank;
+       switch (TO) {
+         case "held":
+           return "superGemBonus" === SO.kind ? OO("superGemBonuses:previewHeld", {
+             bonus: SO.bonusGems.toLocaleString()
+           }) : OO("seasonPass:claimed");
+         case "claimed":
+           return OO("seasonPass:claimed");
+         case "claimable":
+           return "superGemBonus" === SO.kind ? OO("superGemBonuses:previewClaimable") : OO("seasonPass:previewClaimable");
+         case "needsHyper":
+           return OO("seasonPass:previewNeedsHyper");
+ ... (5 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L136-L138` → after: `L437-L439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L437-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/306.js#L437-L439) · [Before (L136-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/306.js#L136-L138)

```diff
-     function rI(II, JI, iI, pI) {
-       var rI;
-       for (rI = 0; rI < pI; rI++) II[JI + rI] = II[JI - iI + rI]
+     function VO(OO) {
+       return void 0 !== OO && !((DO = OO).endsWith("_none") || DO === kO.f);
+       var DO
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L142-L236` → after: `L443-L470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L443-L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/306.js#L443-L470) · [Before (L142-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/306.js#L142-L236)

```diff
-       this.array = II, this.pos = 0
-     }
-     mI.prototype.readUncompressedLength = function() {
-       for (var II, JI, iI = 0, pI = 0; pI < 32 && this.pos < this.array.length;) {
-         if (II = this.array[this.pos], this.pos += 1, (JI = 127 & II) << pI >>> pI !== JI) return -1;
-         if (iI |= JI << pI, II < 128) return iI;
-         pI += 7
-       }
-       return -1
-     }, mI.prototype.uncompressToBuffer = function(II) {
-       for (var JI, mI, EI, gI, wI = this.array, MI = wI.length, uI = this.pos, xI = 0; uI < wI.length;)
-         if (JI = wI[uI], uI += 1, 0 === (3 & JI)) {
-           if ((mI = 1 + (JI >>> 2)) > 60) {
-             if (uI + 3 >= MI) return !1;
-             EI = mI - 60, mI = 1 + ((mI = wI[uI] + (wI[uI + 1] << 8) + (wI[uI + 2] << 16) + (wI[uI + 3] << 24)) & iI[EI]), uI += EI
-           }
- ... (79 more removed lines; see GitHub link above)
+       let {
+         outfit: DO,
+         fallback: MO
+       } = OO;
+       const {
+         userContext: SO
+       } = (0, wO.d)(), HO = (0, TO.useRef)(null), {
+         previewEmote: IO,
+         playEmote: kO
+       } = (0, CO.e)(), [aO, QO] = (0, TO.useState)(!1), LO = DO.emote, gO = VO(DO.cosmetics.cape) || VO(DO.cosmetics.back) ? uO.e.showcase.yaw : null;
+       return aO && void 0 !== MO ? MO : (0, fO.jsx)("div", {
+         className: "SeasonPassRewardPreviewCharacter",
+         children: (0, fO.jsx)(XO.e, {
+           ref: HO,
+           framing: "showcase",
+           forcedCosmetics: DO.cosmetics,
+ ... (12 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L238-L359` → after: `L472-L473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L472-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/306.js#L472-L473) · [Before (L238-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/306.js#L238-L359)

```diff
-         return null !== uI && uI > 1 && (kI = !1), {
-           objectType: iI,
-           coreObjectType: xI,
-           frequencyIndex: rI,
-           channelConfiguration: MI,
-           outputSampleRate: eI,
-           outputNumberOfChannels: kI && 1 === uI ? 2 : uI
-         }
-       },
-       gI = II => {
-         const JI = II.readBits(5);
-         return 31 === JI ? 32 + II.readBits(6) : JI
-       },
-       wI = II => {
-         const JI = II.readBits(4);
-         return 15 === JI ? {
- ... (106 more removed lines; see GitHub link above)
+         })
+       })
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L362` → after: `L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/306.js#L476) · [Before (L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/306.js#L362)

```diff
-   43029: (II, JI, iI) => {
+   39121: (OO, DO, MO) => {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L364-L392` → after: `L478-L479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L478-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/306.js#L478-L479) · [Before (L364-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/306.js#L364-L392)

```diff
-       d: () => BI,
-       g: () => wI,
-       i: () => IJ,
-       k: () => lI,
-       o: () => MI,
-       p: () => aI,
-       s: () => PJ,
-       w: () => XI,
-       x: () => HI,
-       A: () => vI,
-       E: () => ZI,
-       I: () => fI,
-       M: () => UI,
-       Q: () => dI,
-       N: () => qI,
-       U: () => FI,
- ... (13 more removed lines; see GitHub link above)
+       b: () => QO,
+       e: () => LO
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L394-L1107` → after: `L481-L501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L481-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/306.js#L481-L501) · [Before (L394-L1107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/306.js#L394-L1107)

```diff
-     var pI = iI(43020),
-       rI = iI(42986),
-       mI = iI(43031);
-     const EI = [48e3, 44100, 32e3],
-       gI = [24e3, 22050, 16e3];
-     var wI, MI, uI = iI(43012),
-       xI = iI(43036);
-     ! function(II) {
-       II[II.NON_IDR_SLICE = 1] = "NON_IDR_SLICE", II[II.SLICE_DPA = 2] = "SLICE_DPA", II[II.SLICE_DPB = 3] = "SLICE_DPB", II[II.SLICE_DPC = 4] = "SLICE_DPC", II[II.IDR = 5] = "IDR", II[II.SEI = 6] = "SEI", II[II.SPS = 7] = "SPS", II[II.PPS = 8] = "PPS", II[II.AUD = 9] = "AUD", II … [truncated]
-     }(wI || (wI = {})),
-     function(II) {
-       II[II.RASL_N = 8] = "RASL_N", II[II.RASL_R = 9] = "RASL_R", II[II.BLA_W_LP = 16] = "BLA_W_LP", II[II.RSV_IRAP_VCL23 = 23] = "RSV_IRAP_VCL23", II[II.VPS_NUT = 32] = "VPS_NUT", II[II.SPS_NUT = 33] = "SPS_NUT", II[II.PPS_NUT = 34] = "PPS_NUT", II[II.AUD_NUT = 35] = "AUD_NUT",  … [truncated]
-     }(MI || (MI = {}));
-     const kI = function*(II) {
-         let JI = 0,
-           iI = -1;
- ... (698 more removed lines; see GitHub link above)
+     MO(5234);
+     var TO = MO(1960),
+       SO = MO(4571),
+       HO = MO(5034),
+       IO = MO(5257),
+       uO = MO(4645),
+       kO = MO(5086),
+       aO = MO(1386);
+ 
+     function QO(OO, DO, MO, TO, SO) {
+       const IO = (0, aO.jsxs)(aO.Fragment, {
+         children: [(0, aO.jsx)("div", {
+           className: "PremiumCurrencyPurchaseIcon SeasonPassSkipCardIcon",
+           children: (0, aO.jsx)(kO.c, {
+             reward: MO
+           })
+ ... (5 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L1109-L2682` → after: `L503-L510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L503-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/306.js#L503-L510) · [Before (L1109-L2682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/306.js#L1109-L2682)

```diff
-           }
-           return {
-             configurationVersion: pI,
-             generalProfileSpace: EI,
-             generalTierFlag: gI,
-             generalProfileIdc: wI,
-             generalProfileCompatibilityFlags: MI,
-             generalConstraintIndicatorFlags: uI,
-             generalLevelIdc: xI,
-             minSpatialSegmentationIdc: kI,
-             parallelismType: eI,
-             chromaFormatIdc: PI,
-             bitDepthLumaMinus8: DI,
-             bitDepthChromaMinus8: LI,
-             avgFrameRate: XI,
-             constantFrameRate: qI,
- ... (1558 more removed lines; see GitHub link above)
+           }), (0, aO.jsx)("span", {
+             children: OO("seasonPass:skipCardDetail", {
+               reward: (0, HO.o)(MO, OO, DO)
+             })
+           })]
+         })]
+       });
+       return (0, uO.j)(OO("seasonPass:skipTitle"), IO, SO, "seasonPassSkip")
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L2684-L2786` → after: `L512-L517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L512-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/306.js#L512-L517) · [Before (L2684-L2786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/306.js#L2684-L2786)

```diff
-     const eI = {
-         "very-low": 0,
-         low: .25,
-         medium: .5,
-         high: .75,
-         "very-high": 1
-       },
-       PI = {
-         avc: {
-           min: 0,
-           max: 51,
-           worst: 41,
-           best: 16
-         },
-         hevc: {
-           min: 0,
- ... (87 more removed lines; see GitHub link above)
+     async function LO(OO, DO) {
+       const MO = await IO.c.skipToTier(OO, DO);
+       return SO.premiumCurrencyWalletStore.refresh(), null === MO && (0, TO.reportAnalyticsClick)({
+         id: "season_pass.skip_done",
+         value: `${OO}:${DO}`
+       }), MO
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L2790` → after: `L520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/306.js#L520) · [Before (L2790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/306.js#L2790)

```diff
-   43078: (II, JI, iI) => {
+   39115: (OO, DO, MO) => {
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L2792-L2796` → after: `L522-L523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L522-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/306.js#L522-L523) · [Before (L2792-L2796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/306.js#L2792-L2796)

```diff
-       d: () => MI,
-       e: () => uI,
-       f: () => wI,
-       i: () => xI,
-       k: () => EI
+       c: () => uO,
+       f: () => IO
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L2798-L2804` → after: `L525-L527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L525-L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/306.js#L525-L527) · [Before (L2798-L2804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/306.js#L2798-L2804)

```diff
-     iI(43008);
-     var pI = iI(43020);
-     iI(42986), iI(43039);
-     var rI = iI(43061);
-     iI(43069), iI(43066);
-     iI(43029), iI(43031), "function" === typeof SuppressedError && SuppressedError;
-     class mI {
+     var TO = MO(2601),
+       SO = MO(1989);
+     const HO = new class {
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L2806-L2829` → after: `L529-L563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L529-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/306.js#L529-L563) · [Before (L2806-L2829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/306.js#L2806-L2829)

```diff
-         this._connectedTrack = null, this._closingPromise = null, this._closed = !1, this._nominalBitrate = null
-       }
-       _ensureValidAdd() {
-         if (!this._connectedTrack) throw new Error("Source is not connected to an output track.");
-         if ("canceled" === this._connectedTrack.output.state) throw new Error("Output has been canceled.");
-         if ("finalizing" === this._connectedTrack.output.state || "finalized" === this._connectedTrack.output.state) throw new Error("Output has been finalized.");
-         if ("pending" === this._connectedTrack.output.state) throw new Error("Output has not started.");
-         if (this._closed) throw new Error("Source is closed.")
-       }
-       async _start() {}
-       async _flushAndClose(II) {}
-       close() {
-         if (this._closingPromise) return;
-         const II = this._connectedTrack;
-         if (!II) throw new Error("Cannot call close without connecting the source to an output track.");
-         if ("pending" === II.output.state) throw new Error("Cannot call close before output has been started.");
- ... (8 more removed lines; see GitHub link above)
+         this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1, this.inFlight = Promise.resolve(!0), this.sendsInFlight = 0, this.heldWaiters = []
+       }
+       save(OO, DO) {
+         OO !== this.userContext && this.sendHeld(), this.userContext = OO;
+         for (const [TO, SO] of DO) this.pending.set(TO, SO);
+         if (null !== this.timer) return;
+         const MO = this.lastSentAt + 1100 - Date.now();
+         MO <= 0 ? this.send(OO) : (this.timer = setTimeout((() => {
+           this.sendHeld()
+         }), MO), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
+           "hidden" === document.visibilityState && this.sendHeld()
+         }))))
+       }
+       sendHeld() {
+         null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
+       }
+ ... (19 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L2831-L2835` → after: `L565-L568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L565-L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/306.js#L565-L568) · [Before (L2831-L2835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/306.js#L2831-L2835)

```diff
-     }
-     class EI extends mI {
-       constructor(II) {
-         if (super(), !pI.l.includes(II)) throw new TypeError(`Invalid video codec '${II}'. Must be one of: ${pI.l.join(", ")}.`);
-         this._codec = II
+       whenSaved() {
+         return null === this.timer ? this.inFlight : new Promise((OO => {
+           this.heldWaiters.push(OO)
+         }))
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L2841-L2890` → after: `L571-L573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L571-L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/306.js#L571-L573) · [Before (L2841-L2890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/306.js#L2841-L2890)

```diff
-     class wI extends EI {
-       constructor(II) {
-         super(II)
-       }
-       add(II, JI) {
-         if (!(II instanceof rI.d)) throw new TypeError("packet must be an EncodedPacket.");
-         if (II.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be added.");
-         if (void 0 !== JI && (!JI || "object" !== typeof JI)) throw new TypeError("meta, when provided, must be an object.");
-         return this._ensureValidAdd(), gI(this._connectedTrack, II), this._connectedTrack.output._muxer.addEncodedVideoPacket(this._connectedTrack, II, JI)
-       }
-     }
-     class MI extends mI {
-       constructor(II) {
-         if (super(), !pI.c.includes(II)) throw new TypeError(`Invalid audio codec '${II}'. Must be one of: ${pI.c.join(", ")}.`);
-         this._codec = II
-       }
- ... (34 more removed lines; see GitHub link above)
+ 
+     function IO() {
+       return HO.whenSaved()
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L2892-L2898` → after: `L575-L583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L575-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/306.js#L575-L583) · [Before (L2892-L2898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/306.js#L2892-L2898)

```diff
-     class mI {
-       constructor(II, JI, iI, pI) {
-         if (this.data = II, this.mimeType = JI, this.name = iI, this.description = pI, !(II instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
-         if (void 0 !== JI && "string" !== typeof JI) throw new TypeError("mimeType, when provided, must be a string.");
-         if (void 0 !== iI && "string" !== typeof iI) throw new TypeError("name, when provided, must be a string.");
-         if (void 0 !== pI && "string" !== typeof pI) throw new TypeError("description, when provided, must be a string.")
-       }
+ 
+     function uO(OO, DO) {
+       for (const [MO, TO] of DO) OO.setPlayerCosmetics(MO, TO);
+       if (null === TO.gameBridge.latest("connectedGame").websocketUrl) HO.save(OO, DO);
+       else
+         for (const [MO, SO] of DO) TO.gameBridge.send("updateMyCosmetic", {
+           lD: MO,
+           dD: SO
+         })
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L2952-L8305` → after: `L586-L587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L586-L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/306.js#L586-L587) · [Before (L2952-L8305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/306.js#L2952-L8305)

```diff
-   42986: (II, JI, iI) => {
-     function pI(II) {
-       if (!II) throw new Error("Assertion failed.")
-     }
-     iI.d(JI, {
-       $: () => wI,
-       $b: () => yJ,
-       Bd: () => SJ,
-       Cc: () => UI,
-       D: () => nI,
-       Db: () => BI,
-       Ed: () => yI,
-       F: () => lI,
-       Fc: () => PI,
-       Gd: () => KI,
-       Hb: () => dI,
- ... (5338 more removed lines; see GitHub link above)
+   39140: () => {},
+   39148: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/307.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/307.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710)

#### 1. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/307.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/307.js#L4)

```diff
-   46250: (II, JI, iI) => {
+   55430: (OO, DO, MO) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/307.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/307.js#L6)

```diff
-       default: () => mI
+       CharacterCustomisationUI: () => ZD
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L8-L12` → after: `L8-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L8-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/307.js#L8-L61) · [Before (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/307.js#L8-L12)

```diff
-     var pI = iI(41562),
-       rI = iI.n(pI);
- 
-     function mI() {
-       return rI()('/*! For license information please see replayMoments.worker.d15934f3.worker.js.LICENSE.txt */\n(()=>{var II={10:(II,JI,iI)=>{var pI=iI(17),rI=iI(37);II.exports={Protocol:pI.Service,assemble:pI.assembleProtocol},rI.copyOwnProperties(pI,II.exports)},17:(II,JI,iI) … [truncated]
+     var TO = MO(63),
+       SO = MO(3928),
+       HO = MO(6451),
+       IO = MO(6404),
+       uO = MO(1410),
+       kO = MO(1415),
+       aO = MO(1348),
+       QO = MO.n(aO),
+       LO = MO(706),
+       gO = MO(654),
+       zO = MO(647),
+       EO = MO(383),
+       PO = MO(1489),
+       xO = MO(3269),
+       XO = MO(2048),
+       pO = MO(4513),
+ ... (38 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L14-L20` → after: `L63-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L63-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/307.js#L63-L92) · [Before (L14-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/307.js#L14-L20)

```diff
-   },
-   41562: II => {
-     II.exports = function(II, JI, iI, pI) {
-       var rI = self || window;
-       try {
-         try {
-           var mI;
+     class hO extends NO.c {
+       constructor() {
+         let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new qO;
+         super("saved outfits", (async DO => {
+           const MO = OO.isFor(DO.whamm),
+             TO = new Map(OO.slots),
+             SO = await lO.d.getSavedOutfits(DO);
+           return MO ? OO.overlay(SO, TO) : SO
+         })), this.unsaved = OO, this.started = !1, this.sending = !1
+       }
+       ensureLoaded() {
+         if (this.started) {
+           if (!this.getState().failed) return
+         } else this.started = !0, this.watchAccount();
+         this.refresh()
+       }
+ ... (14 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L22` → after: `L94-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L94-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/307.js#L94-L107) · [Before (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/307.js#L22)

```diff
-             mI = new rI.Blob([II])
+             const OO = await kO.userContextManager.getCurrentUserContext();
+             if (TO = OO.whamm, this.unsaved.moveTo(OO.whamm), 0 === this.unsaved.slots.size) {
+               this.refresh();
+               break
+             }
+             const {
+               accountId: DO,
+               data: SO
+             } = this.getState();
+             let HO = SO;
+             DO === OO.whamm && null !== HO || (HO = this.unsaved.overlay(await lO.d.getSavedOutfits(OO)), this.refresh()), await lO.d.setSavedOutfits(OO, HO), this.unsaved.isFor(OO.whamm) && HO.forEach(((OO, DO) => {
+               const TO = this.unsaved.slots.get(DO);
+               void 0 === TO || TO === MO.get(DO) ? this.unsaved.before.delete(DO) : this.unsaved.before.set(DO, OO)
+             }))
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L24` → after: `L109-L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L109-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/307.js#L109-L296) · [Before (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/307.js#L24)

```diff
-             (mI = new(rI.BlobBuilder || rI.WebKitBlobBuilder || rI.MozBlobBuilder || rI.MSBlobBuilder)).append(II), mI = mI.getBlob()
+             if (console.error("Failed to save outfits", DO), this.getState().accountId === TO && [...this.unsaved.slots].every((OO => {
+                 let [DO, TO] = OO;
+                 return MO.get(DO) === TO
+               }))) {
+               const DO = [...MO.values()].every(wO.h);
+               dO.g.showMessage({
+                 translationKey: DO ? "homePage:deleteOutfitFailed" : "homePage:saveOutfitFailed"
+               });
+               const TO = new Map(this.unsaved.before);
+               this.unsaved.before.clear(), this.update((OO => OO.map(((OO, DO) => {
+                 var MO;
+                 return null !== (MO = TO.get(DO)) && void 0 !== MO ? MO : OO
+               })))), OO = !0
+             }
+           }
+           for (const [OO, DO] of MO) this.unsaved.slots.get(OO) === DO && this.unsaved.slots.delete(OO)
+ ... (172 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L26-L31` → after: `L298-L445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L298-L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/307.js#L298-L445) · [Before (L26-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/307.js#L26-L31)

```diff
-           var EI = rI.URL || rI.webkitURL,
-             gI = EI.createObjectURL(mI),
-             wI = new rI[JI](gI, iI);
-           return EI.revokeObjectURL(gI), wI
-         } catch (MI) {
-           return new rI[JI]("data:application/javascript,".concat(encodeURIComponent(II)), iI)
+         } : {
+           text: "general:ok",
+           onClick: IO
+         },
+         cancel: pO ? {
+           text: "general:cancel",
+           onClick: IO
+         } : void 0,
+         children: (0, JO.jsx)("div", {
+           className: "RankLockedCosmeticPicture",
+           children: (0, JO.jsx)(WO.c, {
+             lD: DO,
+             dD: MO
+           })
+         })
+       })
+ ... (132 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/308.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/308.js` (47 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L4-L7` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/308.js#L4-L7) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/308.js#L4-L7)

```diff
-   66641: (II, JI, iI) => {
-     iI.r(JI), iI.d(JI, {
-       loadGlbAsset: () => CJ,
-       loadGlbTree: () => nJ
+   39231: (OO, DO, MO) => {
+     MO.d(DO, {
+       d: () => SO,
+       e: () => HO
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L9-L42` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/308.js#L9) · [Before (L9-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/308.js#L9-L42)

```diff
-     var pI = iI(43657),
-       rI = iI(870),
-       mI = iI(1576);
- 
-     function EI(II) {
-       return (0, rI.isThroughDiscordProxy)() ? `https://${mI.b.discordDomain}/${II.href}` : II.href
-     }
-     const gI = {
-       scriptUrl: EI(new iI.U(iI(66649))),
-       wasmBinaryUrl: EI(new iI.U(iI(66656)))
-     };
-     var wI = iI(3461),
-       MI = iI(41562),
-       uI = iI.n(MI);
- 
-     function xI() {
- ... (18 more removed lines; see GitHub link above)
+     var TO = MO(6173);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L45-L345` → after: `L12-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L12-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/308.js#L12-L13) · [Before (L45-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/308.js#L45-L345)

```diff
-       if (!XI) return Promise.reject(new Error("Draco: configureDracoPool was not called"));
-       const {
-         scriptUrl: II,
-         wasmBinaryUrl: JI
-       } = XI;
-       return HI ??= (0, wI.z)(JI), HI.catch((() => {
-         HI = null
-       })), KI.workersStarted++, Promise.all([HI, (0, PI.i)()]).then((JI => {
-         let [iI] = JI;
-         return new Promise(((JI, pI) => {
-           const rI = new xI;
-           rI.onerror = II => {
-             rI.onmessage = null, rI.onerror = null, rI.terminate(), pI(new Error("Draco: the decode worker failed to start" + (II.message ? `: ${II.message}` : " (its script did not load)")))
-           }, rI.onmessage = II => {
-             let {
-               data: iI
- ... (285 more removed lines; see GitHub link above)
+       if ("undefined" === typeof BroadcastChannel) return null;
+       const OO = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L347-L359` → after: `L15-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L15-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/308.js#L15-L20) · [Before (L347-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/308.js#L347-L359)

```diff
-         mI = await JI(rI.bufferView.bytes, rI.attributeIds, rI.expected)
-       } catch (MI) {
-         throw new bI.o(`Draco decoding failed: ${MI instanceof Error?MI.message:String(MI)}`)
-       }
-       const {
-         vertices: EI,
-         indices: gI,
-         components: wI
-       } = rI.expected;
-       if (mI.totalVertices !== EI || (null !== (iI = null === (pI = mI.indices) || void 0 === pI ? void 0 : pI.length) && void 0 !== iI ? iI : 0) !== gI || mI.attributes.some((II => II.size !== wI[II.kind] || II.data.length !== EI * II.size))) throw new bI.o("Draco decoding gave  … [truncated]
-       for (const uI of mI.attributes) {
-         const II = rI.normalized[uI.kind];
-         void 0 !== II && (uI.normalized = II)
+         const DO = new BroadcastChannel(TO.l);
+         DO.postMessage({
+           stored: OO
+         }), DO.close()
+       } catch {
+         return null
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L372-L376` → after: `L26-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/308.js#L26-L27) · [Before (L372-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/308.js#L372-L376)

```diff
-       const JI = II.bufferView,
-         iI = 5125 === II.componentType ? Uint32Array : Uint16Array,
-         pI = JI.bytes.buffer,
-         rI = JI.bytes.byteOffset + (II.byteOffset || 0);
-       return rI % iI.BYTES_PER_ELEMENT !== 0 ? new iI(pI.slice(rI, rI + II.count * iI.BYTES_PER_ELEMENT), 0) : new iI(pI, rI, II.count)
+       const DO = "object" === typeof OO && null !== OO ? OO.stored : null;
+       return "string" === typeof DO ? DO : null
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L378-L388` → after: `L29-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L29-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/308.js#L29-L47) · [Before (L378-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/308.js#L378-L388)

```diff
- 
-     function SI(II, JI) {
-       if (II.min && II.max) return [new Float64Array(II.min), new Float64Array(II.max)];
-       const iI = JI.find((II => {
-           let {
-             kind: JI
-           } = II;
-           return "position" === JI
-         })),
-         pI = iI ? (0, VI.f)(iI, II.count) : new Float32Array(0);
-       return (0, VI.v)(pI.length / 3, ((II, JI) => pI[3 * II + JI]))
+   },
+   39222: (OO, DO, MO) => {
+     MO.d(DO, {
+       d: () => IO,
+       g: () => SO,
+       h: () => HO
+     });
+     var TO = MO(6173);
+     async function SO(OO, DO, MO) {
+       let SO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
+       const HO = IO(await OO.getItem(TO.h, DO));
+       if (null === HO || SO()) return null;
+       const uO = await OO.getItem(TO.k, DO);
+       return SO() ? null : (await async function(OO) {
+         await Promise.all([OO.removeItem(TO.h), OO.removeItem(TO.k)])
+       }(OO).catch(MO), {
+ ... (3 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L392-L427` → after: `L51-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L51-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/308.js#L51-L53) · [Before (L392-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/308.js#L392-L427)

```diff
-       const JI = II.attributes.map((II => {
-           var JI, iI;
-           let {
-             kind: pI,
-             accessor: rI
-           } = II;
-           const {
-             bufferView: mI,
-             numComponents: EI
-           } = rI;
-           if (!mI) {
-             return {
-               kind: pI,
-               data: sI(rI, (() => new Float32Array(EI * rI.count))),
-               offset: 0,
-               stride: 4 * EI,
- ... (20 more removed lines; see GitHub link above)
+       return (0, TO.s)() ? Promise.resolve(null) : SO(OO, !1, (OO => {
+         console.error("Error removing temporary texture pack: ", OO)
+       }), TO.s)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L431-L451` → after: `L56-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L56-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/308.js#L56-L59) · [Before (L431-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/308.js#L431-L451)

```diff
-     function aI(II, JI) {
-       const iI = JI.attributes.map((II => {
-         let {
-           kind: JI,
-           data: iI,
-           size: pI,
-           byteOffset: rI,
-           byteStride: mI,
-           normalized: EI
-         } = II;
-         return {
-           kind: JI,
-           data: iI,
-           offset: rI,
-           stride: mI,
-           components: pI,
- ... (5 more removed lines; see GitHub link above)
+     function IO(OO) {
+       if ("object" !== typeof OO || null === OO) return null;
+       const DO = OO.metaData;
+       return "object" !== typeof DO || null === DO || "string" !== typeof DO.id ? null : OO
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L453` → after: `L61-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L61-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/308.js#L61-L62) · [Before (L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/308.js#L453)

```diff
- 
+   },
+   56543: (OO, DO, MO) => {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L455-L456` → after: `L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/308.js#L64) · [Before (L455-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/308.js#L455-L456)

```diff
-       const JI = II.lastIndexOf("/");
-       return JI < 0 ? II : II.substring(JI + 1)
+       return null === OO.gameSource ? "player" : "customGame"
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L460-L461` → after: `L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/308.js#L75) · [Before (L460-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/308.js#L460-L461)

```diff
-       const JI = II.lastIndexOf("/");
-       return JI < 0 ? "" : II.substring(0, JI + 1)
+       return "" === OO || "string" === typeof OO && SO.test(OO)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L465-L485` → after: `L79-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L79-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/308.js#L79-L89) · [Before (L465-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/308.js#L465-L485)

```diff
-       return II.name || `node${II.index}`
-     }
-     const QI = {
-         rotation: [0, 1, 0, 0],
-         scale: [1, 1, -1]
-       },
-       UI = {
-         9728: 12,
-         9729: 2,
-         9984: 9,
-         9985: 11,
-         9986: 10
-       },
-       lI = {
-         9728: 1,
-         9729: 7,
- ... (5 more removed lines; see GitHub link above)
+       return "object" === typeof OO && null !== OO && ("earth" === OO.type || Object.entries(OO).every((OO => {
+         let [DO, MO] = OO;
+         return "type" === DO || HO(MO)
+       })))
+     }
+     const uO = /(?:src|image|image-set|cross-fade)\(/i,
+       kO = /url\(\s*(?:"(?<doubleQuoted>[^"]*)"|'(?<singleQuoted>[^']*)'|(?<unquoted>[^"'()\s]*))\s*\)/gi,
+       aO = /url\(/gi,
+       QO = ["https://bloxd.invalid/", "http://bloxd.invalid/"],
+       LO = new Set([...QO.map((OO => new URL(OO).origin)), "https://fonts.gstatic.com"]),
+       gO = new Set(["https://i.imgur.com/MEcjBFQ.png"]);
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L488-L490` → after: `L92-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L92-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/308.js#L92-L110) · [Before (L488-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/308.js#L488-L490)

```diff
-       var JI, iI, pI, rI;
-       const mI = null !== (JI = II.minFilter) && void 0 !== JI ? JI : 9987;
-       return 9729 === (null !== (iI = II.magFilter) && void 0 !== iI ? iI : 9729) ? null !== (pI = UI[mI]) && void 0 !== pI ? pI : 3 : null !== (rI = lI[mI]) && void 0 !== rI ? rI : 4
+       var DO, MO;
+       if (OO.includes("\\") || uO.test(OO)) return !0;
+       const TO = [...OO.matchAll(kO)];
+       return TO.length !== (null !== (DO = null === (MO = OO.match(aO)) || void 0 === MO ? void 0 : MO.length) && void 0 !== DO ? DO : 0) || !TO.every((OO => {
+         var DO, MO, TO;
+         let {
+           groups: SO
+         } = OO;
+         return function(OO) {
+           try {
+             return QO.every((DO => {
+               const MO = new URL(OO, DO);
+               return "data:" === MO.protocol || LO.has(MO.origin) || gO.has(MO.href)
+             }))
+           } catch {
+             return !1
+ ... (3 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L498-L499` → after: `L114-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L114-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/308.js#L114-L117) · [Before (L498-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/308.js#L498-L499)

```diff
-       var JI;
-       return null !== (JI = zI[null !== II && void 0 !== II ? II : 10497]) && void 0 !== JI ? JI : 1
+       var DO, MO, TO, SO, uO, kO, aO;
+       const QO = [...Object.values(null !== (DO = OO.textureOverrides) && void 0 !== DO ? DO : {}), ...Object.values(null !== (MO = OO.modelOverrides) && void 0 !== MO ? MO : {})],
+         LO = [...Object.values(null !== (TO = null === (SO = OO.customCss) || void 0 === SO ? void 0 : SO.fontFaces) && void 0 !== TO ? TO : {}), ...Object.values(null !== (uO = null === (kO = OO.customCss) || void 0 === kO ? void 0 : kO.classStyles) && void 0 !== uO ? uO : {})]. … [truncated]
+       return !QO.every(HO) || !Object.values(null !== (aO = OO.skyBoxes) && void 0 !== aO ? aO : {}).every(IO) || LO.some((OO => "string" === typeof OO && zO(OO)))
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L502-L503` → after: `L120-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L120-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/308.js#L120-L137) · [Before (L502-L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/308.js#L502-L503)

```diff
-     function IJ(II) {
-       return 9728 === II.minFilter || 9729 === II.minFilter
+     function PO(OO, DO) {
+       if (null === OO || "player" === DO || !EO(OO)) return OO;
+       const MO = {
+         ...OO
+       };
+       return OO.textureOverrides && (MO.textureOverrides = XO(OO.textureOverrides, HO, "texture")), OO.modelOverrides && (MO.modelOverrides = XO(OO.modelOverrides, HO, "model")), OO.skyBoxes && (MO.skyBoxes = XO(OO.skyBoxes, IO, "sky")), OO.customCss && (MO.customCss = function(O … [truncated]
+         const DO = OO => XO(OO, (OO => "string" === typeof OO && !zO(OO)), "CSS"),
+           {
+             fontFaces: MO,
+             classStyles: TO
+           } = xO(OO) ? OO : {},
+           SO = {};
+         for (const [HO, IO] of Object.entries(xO(TO) ? TO : {})) SO[HO] = DO(IO);
+         return {
+           fontFaces: (Array.isArray(MO) ? MO : []).map(DO),
+           classStyles: SO
+ ... (2 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L507-L513` → after: `L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/308.js#L141) · [Before (L507-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/308.js#L507-L513)

```diff
-       var JI, iI, pI;
-       const rI = Float64Array.from(null !== (JI = II.scale) && void 0 !== JI ? JI : [1, 1, 1]);
-       return II.hasCamera && (rI[0] = -1), {
-         translation: Float64Array.from(null !== (iI = II.translation) && void 0 !== iI ? iI : [0, 0, 0]),
-         rotation: Float64Array.from(null !== (pI = II.rotation) && void 0 !== pI ? pI : [0, 0, 0, 1]),
-         scale: rI
-       }
+       return "object" === typeof OO && null !== OO && !Array.isArray(OO)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L516-L523` → after: `L144-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L144-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/308.js#L144-L160) · [Before (L516-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/308.js#L516-L523)

```diff
-     function iJ(II, JI) {
-       let {
-         translation: iI,
-         rotation: pI,
-         scale: rI
-       } = II;
-       const mI = new Float32Array(16);
-       return (0, AI.d)(rI, 0, pI, 0, iI, 0, mI), JI && (0, AI.k)(mI, JI, 0, mI), mI
+     function XO(OO, DO, MO) {
+       const TO = Object.entries(xO(OO) ? OO : {}),
+         SO = TO.filter((OO => {
+           let [, MO] = OO;
+           return !DO(MO)
+         }));
+       if (SO.length > 0) {
+         const OO = SO.map((OO => {
+           let [DO] = OO;
+           return DO
+         }));
+         console.warn(`Ignoring a custom game texture pack's ${MO} files that name another site: ${OO.join(", ")}`)
+       }
+       return Object.fromEntries(TO.filter((OO => {
+         let [, MO] = OO;
+         return DO(MO)
+ ... (1 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L526-L553` → after: `L184-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L184-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/308.js#L184-L185) · [Before (L526-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/308.js#L526-L553)

```diff
-       constructor(II, JI, iI, pI) {
-         this.model = II, this.decode = JI, this.fileInfo = iI, this.uniqueRootUrl = pI, this.primitives = void 0, this.parents = new Map, this.uses = new Map, this.own = new Map;
-         const rI = new Set,
-           mI = (JI, iI) => {
-             const pI = II.nodes[JI];
-             if (this.parents.has(pI)) throw new bI.o(`/nodes/${JI}: Invalid recursive node hierarchy`);
-             this.parents.set(pI, iI);
-             const EI = null === pI.mesh ? [] : II.meshes[pI.mesh].primitives,
-               gI = EI.map((II => {
-                 const JI = EI.length > 1;
-                 return {
-                   name: JI ? `${RI(pI)}_primitive${II.index}` : RI(pI),
-                   node: pI,
-                   primitive: II,
-                   part: JI,
-                   geometry: null
- ... (12 more removed lines; see GitHub link above)
+       constructor(OO) {
+         this.host = OO, this.ready = void 0, this.state = zO, this.playerPack = null, this.onGamePack = !1, this.confirmGamePack = null, this.skippedKey = null, this.ownAnnouncements = new Set, this.listeners = new Map, this.ownListeners = new Set, this.changes = 0, this.picks =  … [truncated]
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L555-L563` → after: `L187-L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L187-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/308.js#L187-L190) · [Before (L555-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/308.js#L555-L563)

```diff
-       decodeGeometries() {
-         const II = new Map;
-         return Promise.all(this.primitives.map((async JI => {
-           const {
-             primitive: iI
-           } = JI, pI = iI.draco;
-           let rI = pI ? II.get(pI.bufferView.index) : Promise.resolve(TI(iI));
-           rI || (rI = oI(iI, this.decode).then((II => aI(iI, II))), II.set(pI.bufferView.index, rI)), JI.geometry = await rI
-         })))
+       readyWithin(OO) {
+         return Promise.race([this.ready, new Promise((DO => {
+           setTimeout(DO, OO)
+         }))])
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L565-L595` → after: `L192-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L192-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/308.js#L192-L193) · [Before (L565-L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/308.js#L565-L595)

```diff
-       parentOf(II) {
-         var JI;
-         return null !== (JI = this.parents.get(II)) && void 0 !== JI ? JI : null
-       }
-       meshesUnder(II) {
-         const JI = this.model.nodes.filter((II => this.uses.has(II)));
-         for (const pI of JI) {
-           const JI = this.uses.get(pI),
-             iI = JI.find((JI => JI.name === II));
-           if (iI) return 1 === JI.length ? this.subtree(pI) : this.own.get(pI).includes(iI) ? [iI] : []
-         }
-         const iI = JI.find((JI => 1 !== this.uses.get(JI).length && RI(JI) === II));
-         return iI ? this.subtree(iI) : null
-       }
-       subtree(II) {
-         return [...this.own.get(II), ...II.children.flatMap((II => this.subtree(this.model.nodes[II])))]
- ... (15 more removed lines; see GitHub link above)
+       current() {
+         return this.state
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L597-L632` → after: `L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/308.js#L195) · [Before (L597-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/308.js#L597-L632)

```diff
-       imageUrl(II) {
-         return function(II, JI, iI) {
-           let {
-             name: pI
-           } = JI;
-           return `data:${II}${pI}#image${iI}`
-         }(this.uniqueRootUrl, this.fileInfo, II)
-       }
-       textureDesc(II, JI) {
-         var iI;
-         let {
-           texture: pI,
-           transform: rI
-         } = II;
-         const {
-           sampler: mI,
- ... (20 more removed lines; see GitHub link above)
+       playerState() {
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L634-L650` → after: `L197-L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L197-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/308.js#L197-L198) · [Before (L634-L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/308.js#L634-L650)

```diff
-           url: this.imageUrl(EI),
-           noMipmap: IJ(mI),
-           invertY: !1,
-           samplingMode: vI(mI),
-           data: {
-             bytes: gI.bytes,
-             mimeType: wI,
-             label: MI,
-             context: `/textures/${pI}`
-           },
-           sets: {
-             wrapU: BI(mI.wrapS),
-             wrapV: BI(mI.wrapT),
-             ...uI,
-             coordinatesIndex: null !== (iI = null === rI || void 0 === rI ? void 0 : rI.texCoord) && void 0 !== iI ? iI : 0,
-             hasAlpha: JI
- ... (1 more removed lines; see GitHub link above)
+           pack: this.playerPack,
+           gameSource: null
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L653-L715` → after: `L201-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L201-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/308.js#L201-L204) · [Before (L653-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/308.js#L653-L715)

```diff
-     }
-     async function rJ(II, JI, iI, pI, rI, mI) {
-       let EI = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
-       const gI = function(II, JI, iI) {
-           return "string" !== typeof JI ? {
-             url: "",
-             rootUrl: II,
-             name: iI()
-           } : JI ? JI.startsWith("data:") ? {
-             url: JI,
-             rootUrl: II,
-             name: ""
-           } : II ? {
-             url: II + JI,
-             rootUrl: II,
-             name: JI
- ... (47 more removed lines; see GitHub link above)
+       onPlayerPackChange(OO) {
+         return this.ownListeners.add(OO), () => {
+           this.ownListeners.delete(OO)
+         }
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L717-L719` → after: `L206-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L206-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/308.js#L206-L207) · [Before (L717-L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/308.js#L717-L719)

```diff
-       viewBytes(II) {
-         let JI = this.viewData.get(II.index);
-         return JI || (JI = this.bufferData.then((() => II.bytes)), this.viewData.set(II.index, JI)), JI
+       isUsingCustomGameTexturePack(OO) {
+         return (0, LO.h)(this.state, OO)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L721-L723` → after: `L209-L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L209-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/308.js#L209-L210) · [Before (L721-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/308.js#L721-L723)

```diff
-       viewBuffer(II) {
-         let JI = this.viewBuffers.get(II.index);
-         return JI || (JI = this.viewBytes(II).then((II => new((0, mJ.d)().ux)(this.ip.DH(), II, !1))), this.viewBuffers.set(II.index, JI)), JI
+       setGamePackConfirm(OO) {
+         this.confirmGamePack = OO
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L725-L733` → after: `L212-L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L212-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/308.js#L212-L216) · [Before (L725-L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/308.js#L725-L733)

```diff
-       vertexBuffer(II, JI) {
-         const {
-           kind: iI,
-           data: pI
-         } = JI, rI = `${II.index}:${iI}`;
-         let mI = this.vertexBuffers.get(rI);
-         if (!mI) {
-           const EI = II.bufferView;
-           mI = EI ? this.viewBuffer(EI).then((II => this.layoutVertexBuffer(II, JI))) : Promise.resolve(pI).then((II => new((0, mJ.d)().VertexBuffer)(this.ip.DH(), II, iI, !1))), this.vertexBuffers.set(rI, mI)
+       subscribe(OO) {
+         return this.listeners.set(OO, null), this.ready.then((() => {
+           this.deliver(OO)
+         })), () => {
+           this.listeners.delete(OO)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L737-L752` → after: `L219-L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L219-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/308.js#L219-L234) · [Before (L737-L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/308.js#L737-L752)

```diff
-       layoutVertexBuffer(II, JI) {
-         let {
-           kind: iI,
-           offset: pI,
-           stride: rI,
-           components: mI,
-           glType: EI,
-           isNormalized: gI
-         } = JI;
-         const wI = this.ip.DH();
-         return new((0, mJ.d)().VertexBuffer)(wI, II, iI, !1, void 0, rI, void 0, pI, mI, EI, gI, !0, void 0, !0)
-       }
-       load(II, JI, iI) {
-         const pI = (0, EJ.e)(iI),
-           rI = II => {
-             pI || (iI._delayInfo = iI._delayInfo || [], -1 === iI._delayInfo.indexOf(II) && iI._delayInfo.push(II))
+       async setPlayerPack(OO) {
+         const DO = xO(OO) ? null : OO;
+         this.picks++, this.playerPicked = !0, this.ownChanges++, this.setOwn(DO), this.change({
+           pack: DO,
+           gameSource: null
+         }, !1);
+         const MO = await this.storePlayerPack(DO);
+         return MO && this.announce(), MO
+       }
+       async packForGame(OO, DO, MO) {
+         let SO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !0;
+         await this.readyWithin(Math.max(0, (null !== MO && void 0 !== MO ? MO : performance.now() + QO.c) - performance.now()));
+         const HO = ++this.picks,
+           IO = () => this.Vg || this.picks !== HO || !SO(),
+           uO = () => {
+             this.Vg || this.picks !== HO || SO() || this.usePlayerPack()
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L754-L763` → after: `L236-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L236-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/308.js#L236-L250) · [Before (L754-L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/308.js#L754-L763)

```diff
-           mI = JI.draco;
-         if (mI) {
-           for (const II in mI.attributeIds) rI(II);
-           let EI = this.dracoGeometry.get(mI.bufferView.index);
-           return EI || (EI = this.viewBytes(mI.bufferView).then((async () => {
-             let rI;
-             try {
-               rI = await oI(JI, this.decode)
-             } catch (wI) {
-               throw new bI.o(`${II}: ${wI instanceof Error?wI.message:String(wI)}`)
+           kO = (0, TO.m)(OO) ? (0, TO.w)(OO) : null;
+         if (null === kO) return void this.usePlayerPack();
+         let LO = null,
+           zO = null;
+         const EO = function(OO) {
+           let DO;
+           const MO = new Promise(((MO, TO) => {
+             DO = setTimeout((() => {
+               TO(new Error(`no answer in ${OO} ms`))
+             }), OO)
+           }));
+           return MO.catch((() => {})), {
+             passed: MO,
+             clear: () => {
+               clearTimeout(DO)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L792-L833` → after: `L253-L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L253-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/308.js#L253-L262) · [Before (L792-L833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/308.js#L792-L833)

```diff
-           wI.setVerticesBuffer(II, gI.vertexCount)
-         })));
-         return (0, gJ.f)(JI) && (iI.hasVertexAlpha = !0), Promise.all(EI).then((() => (wI.link(gI), wI)))
-       }
-     }
-     var xJ, kJ = iI(45406),
-       eJ = iI(44021),
-       PJ = iI(45759),
-       DJ = iI(45313),
-       LJ = iI(45385),
-       XJ = iI(3445),
-       HJ = iI(45356);
- 
-     function qJ(II, JI) {
-       II.metadata = II.metadata || {};
-       const iI = II._internalMetadata = II._internalMetadata || {},
- ... (26 more removed lines; see GitHub link above)
+         }(2e4);
+         try {
+           const OO = await Promise.race([DO.packKey(kO), EO.passed]);
+           if (null !== OO && this.onGamePack && this.state.gameSource === OO) return void uO();
+           if (null !== OO && OO === this.skippedKey) return void(this.Vg || this.picks !== HO || this.usePlayerPack());
+           LO = null === OO ? null : await Promise.race([PO(kO, OO, DO), EO.passed])
+         } catch (pO) {
+           const OO = !this.Vg && this.picks === HO && this.holdsOtherGamePack(kO);
+           this.host.warn(`the texture pack of ${kO} didn't load: ${OO?"the player's own shows":"the pack in play stays"}`, pO), OO && this.usePlayerPack(), uO(), zO = {
+             error: pO
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L836-L847` → after: `L267-L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L267-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/308.js#L267-L289) · [Before (L836-L847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/308.js#L836-L847)

```diff
-       }
-       getNodes() {
-         return [...this.meshes, ...this.transformNodes]
-       }
-       addAllToScene() {
-         if (this.release) {
-           this.release(), this.release = null;
-           for (const II of this.meshes) this.ip.TiI(II);
-           for (const II of this.materials) this.ip.addMaterial(II);
-           for (const II of this.geometries) this.ip.addGeometry(II);
-           for (const II of this.transformNodes) this.ip.addTransformNode(II);
-           for (const II of this.textures) this.ip.addTexture(II)
+         if (null !== zO) return void(IO() || this.isUsingCustomGameTexturePack(kO) || !await this.retryAfterFailure(kO, zO.error) || IO() || await this.packForGame(OO, DO, void 0, SO));
+         if (IO()) return void uO();
+         null !== LO && (0, aO.f)(LO.pack) && (this.host.warn(`the texture pack of ${kO} names files on other sites: the player's own shows`, null), LO = null);
+         const xO = null !== LO && null !== this.playerPack && (0, gO.e)(LO.pack, this.playerPack),
+           XO = null === LO || xO || await this.confirmed(LO.pack, kO) ? null : LO.key;
+         IO() ? uO() : (null !== XO && (this.skippedKey = XO, LO = null), null === LO ? this.usePlayerPack() : (this.onGamePack = !0, this.change({
+           pack: LO.pack,
+           gameSource: LO.key
+         }, !0)))
+       }
+       endGamePack() {
+         this.picks++, this.usePlayerPack()
+       }
+       holdsOtherGamePack(OO) {
+         return this.onGamePack && "" !== this.state.gameSource && !this.isUsingCustomGameTexturePack(OO)
+       }
+ ... (7 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L850` → after: `L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/308.js#L292) · [Before (L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/308.js#L850)

```diff
-       dispose() {
+       async retryAfterFailure(OO, DO) {
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L852-L854` → after: `L294-L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L294-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/308.js#L294-L299) · [Before (L852-L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/308.js#L852-L854)

```diff
-         for (const JI of [this.meshes, this.materials, this.geometries, this.transformNodes, this.textures]) {
-           for (const II of JI.slice()) II.dispose();
-           JI.length = 0
+         const TO = null === (MO = this.confirmGamePack) || void 0 === MO ? void 0 : MO.failed;
+         if (void 0 === TO) return !1;
+         try {
+           return await TO(OO, DO)
+         } catch (DO) {
+           return this.host.warn(`the texture pack failure prompt of ${OO} failed: the pack is skipped`, DO), !1
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L858-L866` → after: `L302-L307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L302-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/308.js#L302-L307) · [Before (L858-L866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/308.js#L858-L866)

```diff
-     }
-     class yJ {
-       constructor(II, JI, iI, pI, rI, mI, EI) {
-         this.asset = II, this.ip = JI, this.tree = iI, this.geometryData = rI, this.materials = mI, this.lite = EI, this.container = void 0, this.root = null, this.nodeObjects = new Map, this.nodePrimitives = new Map, this.materialData = new Map, this.container = pI ? iI : null
-       }
-       create(II) {
-         if (this.lite) return II();
-         const JI = this.ip;
-         JI._blockEntityCollection = !!this.container;
+       async readPlayerPack() {
+         let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
+         if (null !== OO && this.ownAnnouncements.delete(OO)) return;
+         await this.ready;
+         const DO = this.ownChanges;
+         let MO;
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L868-L871` → after: `L309-L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L309-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/308.js#L309-L311) · [Before (L868-L871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/308.js#L868-L871)

```diff
-           const JI = II();
-           return this.container && (JI._parentContainer = this.container), JI
-         } finally {
-           JI._blockEntityCollection = !1
+           MO = await this.host.store.getItem(IO.d, !0)
+         } catch (SO) {
+           return void this.host.warn("the stored texture pack didn't read again: the pack in play stays", SO)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L874-L875` → after: `L323-L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L323-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/308.js#L323-L324) · [Before (L874-L875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/308.js#L874-L875)

```diff
-       node(II, JI) {
-         return this.create((() => this.lite ? JI ? (0, PJ.b)(this.lite, II) : (0, PJ.k)(this.lite, II) : JI ? new((0, mJ.d)().Mesh)(II, this.ip) : new((0, mJ.d)().TransformNode)(II, this.ip)))
+       dispose() {
+         this.Vg = !0, this.listeners.clear()
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L877` → after: `L326-L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L326-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/308.js#L326-L343) · [Before (L877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/308.js#L877)

```diff
-       async load() {
+       async readStored() {
+         const {
+           store: OO,
+           warn: DO
+         } = this.host;
+         await Promise.all([!1 === this.host.oneShot ? void 0 : (0, kO.g)(OO, !0, (OO => {
+           DO("the custom game's texture pack wasn't removed from storage", OO)
+         })).then((OO => {
+           this.takeOneShot(OO)
+         }), (OO => {
+           DO("the custom game's texture pack didn't read: the player's own shows", OO)
+         })), OO.getItem(IO.d, !0).then((OO => {
+           this.takeStoredOwn(OO)
+         }), (OO => {
+           DO("the stored texture pack didn't read: the default pack shows", OO), this.takeStoredOwn(null)
+         }))]), this.update()
+ ... (2 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L879-L881` → after: `L345-L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L345-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/308.js#L345-L364) · [Before (L879-L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/308.js#L879-L881)

```diff
-         this.asset.model.json.nodes && this.createRoot();
-         const JI = this.lite ? null : this.ip,
-           iI = null !== (II = null === JI || void 0 === JI ? void 0 : JI.blockMaterialDirtyMechanism) && void 0 !== II && II;
+         null === OO || this.Vg || this.changes > 0 || this.picks > 0 || ((0, aO.f)(OO.pack) ? this.host.warn("the custom game's texture pack names files on other sites: the player's own shows", null) : (this.onGamePack = !0, this.state = {
+           pack: OO.pack,
+           gameSource: null !== (DO = OO.source) && void 0 !== DO ? DO : ""
+         }))
+       }
+       takeStoredOwn(OO) {
+         if (this.playerPicked || this.Vg) return;
+         if (this.ownChanges++, this.setOwn(XO(OO)), this.onGamePack) return;
+         const DO = {
+           pack: this.playerPack,
+           gameSource: null
+         };
+         0 === this.changes ? this.state = DO : this.change(DO, !1)
+       }
+       async update() {
+         const OO = this.playerPack,
+ ... (4 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L885-L887` → after: `L367-L369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L367-L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/308.js#L367-L369) · [Before (L885-L887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/308.js#L885-L887)

```diff
-           pI = this.loadScene()
-         } finally {
-           null === JI || void 0 === JI || JI._forceBlockMaterialDirtyMechanism(iI)
+           TO = XO(await this.host.fetchLatest(DO))
+         } catch (HO) {
+           return void this.host.warn(`texture pack ${DO} didn't update to version ${MO}`, HO)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L889-L903` → after: `L371-L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L371-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/308.js#L371-L385) · [Before (L889-L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/308.js#L889-L903)

```diff
-         await pI;
-         const {
-           root: rI,
-           tree: mI
-         } = this;
-         rI && (rI.Iy(!0), mI.meshes.push(rI), mI.rootNodes.push(rI));
-         for (const gI of this.asset.model.nodes) {
-           const II = this.nodeObjects.get(gI.index);
-           II && ["TransformNode", "LiteNode"].includes(II.getClassName()) && mI.transformNodes.push(II);
-           for (const JI of null !== (EI = this.nodePrimitives.get(gI.index)) && void 0 !== EI ? EI : []) {
-             var EI;
-             mI.meshes.push(JI);
-             const II = JI.geometry;
-             II && !mI.geometries.includes(II) && mI.geometries.push(II)
-           }
+         null === TO || this.Vg || this.playerPack !== OO || (this.ownChanges++, this.setOwn(TO), this.onGamePack || this.change({
+           pack: TO,
+           gameSource: null
+         }, !1), await this.storePlayerPack(TO) && this.announce())
+       }
+       announce() {
+         const OO = (0, uO.d)();
+         null !== OO && this.ownAnnouncements.add(OO)
+       }
+       setOwn(OO) {
+         this.playerPack = OO;
+         for (const MO of [...this.ownListeners]) try {
+           MO()
+         } catch (DO) {
+           this.host.warn("a texture pack listener threw", DO)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L906-L947` → after: `L388-L392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L388-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/308.js#L388-L392) · [Before (L906-L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/308.js#L906-L947)

```diff
-       createRoot() {
-         const II = this.node("__root__", !0);
-         this.root = II, II.Iy(!1), this.ip.useRightHandedSystem || ZJ(QI, II)
-       }
-       loadScene() {
-         const II = [];
-         for (const JI of this.asset.model.rootNodes) II.push(this.loadNode(this.asset.model.nodes[JI], (II => {
-           II.parent = this.root
-         })));
-         return II.push(Promise.resolve()), Promise.all(II).then((() => {}))
-       }
-       loadNode(II, JI) {
-         const iI = `/nodes/${II.index}`,
-           pI = [],
-           rI = rI => {
-             if (qJ(rI, iI), ZJ(II, rI), II.hasCamera && !this.ip.useRightHandedSystem) {
- ... (26 more removed lines; see GitHub link above)
+       usePlayerPack() {
+         this.onGamePack && this.change({
+           pack: this.playerPack,
+           gameSource: null
+         }, !1)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L949-L964` → after: `L394-L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L394-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/308.js#L394-L398) · [Before (L949-L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/308.js#L949-L964)

```diff
-       loadMesh(II, JI, iI, pI) {
-         const rI = [],
-           mI = RI(JI);
-         if (1 === iI.primitives.length) {
-           const pI = iI.primitives[0];
-           rI.push(this.loadPrimitive(`${II}/primitives/${pI.index}`, mI, pI, (II => {
-             this.nodeObjects.set(JI.index, II), this.nodePrimitives.set(JI.index, [II])
-           })))
-         } else {
-           const pI = this.node(mI, !1);
-           this.nodeObjects.set(JI.index, pI);
-           const EI = [];
-           this.nodePrimitives.set(JI.index, EI);
-           for (const JI of iI.primitives) rI.push(this.loadPrimitive(`${II}/primitives/${JI.index}`, `${mI}_primitive${JI.index}`, JI, (II => {
-             II.parent = pI, EI.push(II)
-           })))
+       async storePlayerPack(OO) {
+         try {
+           return null === OO ? (await this.host.store.removeItem(IO.d), !0) : await this.host.store.setItem(IO.d, OO)
+         } catch (DO) {
+           return this.host.warn("the texture pack wasn't stored: it shows until the page reloads", DO), !1
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L969-L983` → after: `L401-L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L401-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/308.js#L401-L404) · [Before (L969-L983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/308.js#L969-L983)

```diff
-       loadPrimitive(II, JI, iI, pI) {
-         const rI = [],
-           mI = this.node(JI, !0);
-         if (mI.sideOrientation = this.ip.useRightHandedSystem ? DJ.e.CounterClockWiseSideOrientation : DJ.e.ClockWiseSideOrientation, rI.push(this.geometryData.load(II, iI, mI).then((II => {
-             if ((0, EJ.e)(mI)) {
-               var JI, iI;
-               const pI = II;
-               mI.replaceModel(pI, Int32Array.of(0, null !== (JI = null === (iI = pI.indexData) || void 0 === iI ? void 0 : iI.length) && void 0 !== JI ? JI : pI.vertexCount, 0, pI.vertexCount))
-             } else this.create((() => (II.applyToMesh(mI), II)))
-           }))), this.materials) {
-           const II = 0 === iI.mode ? DJ.e.PointListDrawMode : DJ.e.TriangleFillMode,
-             JI = null === iI.material ? null : this.asset.model.materials[iI.material];
-           rI.push(this.loadMaterial(JI, II, (II => {
-             mI.material = II
-           })))
+       change(OO, DO) {
+         if (!this.Vg) {
+           this.changes++, this.onGamePack = DO, this.state = OO;
+           for (const OO of [...this.listeners.keys()]) this.deliver(OO)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L993-L1019` → after: `L407-L413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L407-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/308.js#L407-L413) · [Before (L993-L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/308.js#L993-L1019)

```diff
-       createMaterial(II, JI) {
-         const iI = II ? II.name || `material${II.index}` : "__GLTFLoader._default",
-           {
-             style: pI,
-             unlit: rI
-           } = this.materials;
-         let mI;
-         const EI = this.create((() => {
-           const EI = (0, HJ.f)({
-             name: iI,
-             ip: this.ip,
-             sets: {
-               ...(0, gJ.d)(this.asset, II, pI, rI),
-               fillMode: JI
-             },
-             unrendered: !0
- ... (11 more removed lines; see GitHub link above)
+       deliver(OO) {
+         if (!this.Vg && this.listeners.has(OO) && this.listeners.get(OO) !== this.state) {
+           this.listeners.set(OO, this.state);
+           try {
+             OO(this.state)
+           } catch (DO) {
+             this.host.warn("a texture pack listener threw", DO)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L1030-L1031` → after: `L434-L435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L434-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/308.js#L434-L435) · [Before (L1030-L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/308.js#L1030-L1031)

```diff
-     function cJ() {
-       kJ.d.dracoDecodes = KI.decodes, kJ.d.dracoWorkersStarted = KI.workersStarted, kJ.d.dracoMostWorkers = KI.mostWorkers
+     function xO(OO) {
+       return null === OO || OO.metaData.id === SO.d
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L1033-L1045` → after: `L437-L440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L437-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/308.js#L437-L440) · [Before (L1033-L1045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/308.js#L1033-L1045)

```diff
-     async function nJ(II, JI, iI, rI, mI) {
-       try {
-         return await async function(II, JI, iI, rI, mI, EI) {
-           var gI;
-           let wI;
-           const MI = null === (gI = (0, XJ.h)()) || void 0 === gI ? void 0 : gI.ox,
-             uI = null !== MI && void 0 !== MI && MI.lF && JI === MI.k_() ? MI : null,
-             xI = mI && !uI;
-           return await rJ(II, JI, iI, rI, pI.b, (II => (wI = new KJ(JI, xI), new yJ(II, JI, wI, xI, new uJ(JI, rI), EI, uI).load())), !mI), wI
-         }(II, JI, iI, NI, rI, mI)
-       } finally {
-         cJ()
-       }
+ 
+     function XO(OO) {
+       const DO = (0, kO.d)(OO);
+       return xO(DO) ? null : DO
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L1047-L1052` → after: `L442-L448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L442-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/308.js#L442-L448) · [Before (L1047-L1052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/308.js#L1047-L1052)

```diff
-     async function CJ(II, JI, iI, rI) {
-       try {
-         return await rJ(II, JI, iI, NI, pI.b, (II => rI(II, new uJ(JI, NI))))
-       } finally {
-         cJ()
-       }
+     async function pO(OO) {
+       let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : HO.c;
+       if (null === OO.pack) return null;
+       const {
+         packAssets: TO
+       } = await MO.e(64).then((() => MO(67277)));
+       return TO(OO, DO)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L1054-L1080` → after: `L450-L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L450-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/308.js#L450-L457) · [Before (L1054-L1080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/308.js#L1054-L1080)

```diff
-     xJ = gI, XI || (XI = {
-       scriptUrl: new URL(xJ.scriptUrl, location.href).href,
-       wasmBinaryUrl: new URL(xJ.wasmBinaryUrl, location.href).href
-     })
-   },
-   41562: II => {
-     II.exports = function(II, JI, iI, pI) {
-       var rI = self || window;
-       try {
-         try {
-           var mI;
-           try {
-             mI = new rI.Blob([II])
-           } catch (MI) {
-             (mI = new(rI.BlobBuilder || rI.WebKitBlobBuilder || rI.MozBlobBuilder || rI.MSBlobBuilder)).append(II), mI = mI.getBlob()
-           }
- ... (11 more removed lines; see GitHub link above)
+ 
+     function wO(OO) {
+       const DO = (0, IO.t)();
+       return null === DO ? () => {} : (DO.onmessage = DO => {
+         OO.readPlayerPack((0, uO.e)(DO.data))
+       }, () => {
+         DO.close()
+       })
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/309.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/309.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd)

#### 1. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/309.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/309.js#L4)

```diff
-   66665: (II, JI, iI) => {
+   39233: (OO, DO, MO) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L6` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/309.js#L6-L9) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/309.js#L6)

```diff
-       default: () => mI
+       packDisplayName: () => PO,
+       packModelMessage: () => xO,
+       packModelSummary: () => pO,
+       refusedPackModels: () => XO
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L8-L9` → after: `L11-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L11-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/309.js#L11-L18) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/309.js#L8-L9)

```diff
-     var pI = iI(41562),
-       rI = iI.n(pI);
+     var TO = MO(6105),
+       SO = MO(6113);
+     const HO = "DRACO",
+       IO = 0,
+       uO = 1,
+       kO = 0,
+       aO = 1,
+       QO = 32768;
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L11-L17` → after: `L20-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L20-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/309.js#L20-L39) · [Before (L11-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/309.js#L11-L17)

```diff
-     function mI() {
-       return rI()('/*! For license information please see kqlyxh.procGen.worker.a5cb766c.worker.js.LICENSE.txt */\n(()=>{var II={74:II=>{const JI="object"===typeof performance&&performance&&"function"===typeof performance.now?performance:Date,iI=()=>JI.now(),pI=II=>II===1/0||(II= … [truncated]
-     }
-   },
-   41562: II => {
-     II.exports = function(II, JI, iI, pI) {
-       var rI = self || window;
+     function LO(OO) {
+       const DO = new DataView(OO.buffer, OO.byteOffset, OO.byteLength);
+       let MO = 0;
+       const TO = () => {
+           if (MO >= OO.byteLength) throw new RangeError("past the stream");
+           return OO[MO++]
+         },
+         SO = () => {
+           if (MO + 4 > OO.byteLength) throw new RangeError("past the stream");
+           const TO = DO.getUint32(MO, !0);
+           return MO += 4, TO
+         },
+         LO = () => {
+           let OO = 0;
+           for (let DO = 0; DO < 35; DO += 7) {
+             const MO = TO();
+ ... (4 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L19-L24` → after: `L41-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L41-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/309.js#L41-L81) · [Before (L19-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/309.js#L19-L24)

```diff
-         try {
-           var mI;
-           try {
-             mI = new rI.Blob([II])
-           } catch (MI) {
-             (mI = new(rI.BlobBuilder || rI.WebKitBlobBuilder || rI.MozBlobBuilder || rI.MSBlobBuilder)).append(II), mI = mI.getBlob()
+         for (let OO = 0; OO < HO.length; OO++)
+           if (TO() !== HO.charCodeAt(OO)) return null;
+         const DO = TO(),
+           gO = TO(),
+           zO = TO(),
+           EO = TO(),
+           PO = TO() | TO() << 8;
+         if (2 !== DO) return null;
+         0 !== (PO & QO) && function(OO, DO, MO) {
+           const TO = () => {
+               DO(MO())
+             },
+             SO = () => {
+               let MO = 1,
+                 SO = !0;
+               for (; MO > 0;) {
+ ... (25 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L33-L35` → after: `L84-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L84-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/309.js#L84-L93) · [Before (L33-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/309.js#L33-L35)

```diff
-       } catch (MI) {
-         if (!pI) throw Error("Inline worker is not supported");
-         return new rI[JI](pI, iI)
+         if (EO !== aO) return null;
+         TO(), gO < 2 && LO();
+         const XO = LO();
+         return {
+           faces: LO(),
+           vertices: XO,
+           minor: gO
+         }
+       } catch {
+         return null
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/310.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/310.js` (101 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6)

#### 1. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L4-L8` → after: `L5-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L5-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/310.js#L5-L7) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/310.js#L4-L8)

```diff
-   41645: (II, JI, iI) => {
-     function pI(II, JI, iI) {
-       if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(II, JI).getContext("2d", iI);
-       const pI = document.createElement("canvas");
-       return pI.width = II, pI.height = JI, pI.getContext("2d", iI)
+   42469: (OO, DO, MO) => {
+     function TO() {
+       return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L11-L12` → after: `L10-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L10-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/310.js#L10-L37) · [Before (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/310.js#L11-L12)

```diff
-     function rI(II, JI) {
-       return II.getContext("2d", JI)
+     function SO(OO) {
+       return OO instanceof Uint8Array && (!TO() || !Buffer.isBuffer(OO))
+     }
+ 
+     function HO(OO) {
+       return OO instanceof ArrayBuffer
+     }
+ 
+     function IO(OO) {
+       return !!TO() && Buffer.isBuffer(OO)
+     }
+     var uO = MO(42473).c,
+       kO = MO(42477).c,
+       aO = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
+     DO.e = function(OO) {
+       if (!SO(OO) && !HO(OO) && !IO(OO)) throw new TypeError(aO);
+ ... (12 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L19-L26` → after: `L40-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L40-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/310.js#L40-L49) · [Before (L19-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/310.js#L19-L26)

```diff
-   41907: (II, JI, iI) => {
-     iI.d(JI, {
-       e: () => gI
-     });
-     const pI = 1 << 20,
-       rI = 1 << 21,
-       mI = 1024,
-       EI = 2048;
+   42477: (OO, DO) => {
+     var MO = new Array(15);
+ 
+     function TO(OO, DO) {
+       return 506832829 * OO >>> DO
+     }
+ 
+     function SO(OO, DO) {
+       return OO[DO] + (OO[DO + 1] << 8) + (OO[DO + 2] << 16) + (OO[DO + 3] << 24)
+     }
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L29-L32` → after: `L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/310.js#L52) · [Before (L29-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/310.js#L29-L32)

```diff
-       const gI = II + pI,
-         wI = JI + mI,
-         MI = iI + pI;
-       return gI < 0 || gI >= rI || MI < 0 || MI >= rI || wI < 0 || wI >= EI ? -1 : (gI * rI + MI) * EI + wI
+       return OO[DO] === OO[MO] && OO[DO + 1] === OO[MO + 1] && OO[DO + 2] === OO[MO + 2] && OO[DO + 3] === OO[MO + 3]
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L49` → after: `L55-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L55-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/310.js#L55-L61) · [Before (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/310.js#L49)

```diff
-     function pI(II) {}
+     function IO(OO, DO, MO, TO, SO) {
+       return MO <= 60 ? (TO[SO] = MO - 1 << 2, SO += 1) : MO < 256 ? (TO[SO] = 240, TO[SO + 1] = MO - 1, SO += 2) : (TO[SO] = 244, TO[SO + 1] = MO - 1 & 255, TO[SO + 2] = MO - 1 >>> 8, SO += 3),
+         function(OO, DO, MO, TO, SO) {
+           var HO;
+           for (HO = 0; HO < SO; HO++) MO[TO + HO] = OO[DO + HO]
+         }(OO, DO, TO, SO, MO), SO + MO
+     }
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L51` → after: `L63-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L63-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/310.js#L63-L65) · [Before (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/310.js#L51)

```diff
-     function rI(II) {}
+     function uO(OO, DO, MO, TO) {
+       return TO < 12 && MO < 2048 ? (OO[DO] = 1 + (TO - 4 << 2) + (MO >>> 8 << 5), OO[DO + 1] = 255 & MO, DO + 2) : (OO[DO] = 2 + (TO - 1 << 2), OO[DO + 1] = 255 & MO, OO[DO + 2] = MO >>> 8, DO + 3)
+     }
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L53` → after: `L67-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L67-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/310.js#L67-L70) · [Before (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/310.js#L53)

```diff
-     function mI(II) {}
+     function kO(OO, DO, MO, TO) {
+       for (; TO >= 68;) DO = uO(OO, DO, MO, 64), TO -= 64;
+       return TO > 64 && (DO = uO(OO, DO, MO, 60), TO -= 60), uO(OO, DO, MO, TO)
+     }
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L55` → after: `L72-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L72-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/310.js#L72-L106) · [Before (L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/310.js#L55)

```diff
-     function EI(II) {}
+     function aO(OO, DO, uO, aO, QO) {
+       for (var LO = 1; 1 << LO <= uO && LO <= 14;) LO += 1;
+       var gO = 32 - (LO -= 1);
+       "undefined" === typeof MO[LO] && (MO[LO] = new Uint16Array(1 << LO));
+       var zO, EO = MO[LO];
+       for (zO = 0; zO < EO.length; zO++) EO[zO] = 0;
+       var PO, xO, XO, pO, wO, CO, ZO, KO, UO, sO, AO = DO + uO,
+         RO = DO,
+         jO = DO,
+         eO = !0;
+       if (uO >= 15)
+         for (PO = AO - 15, XO = TO(SO(OO, DO += 1), gO); eO;) {
+           CO = 32, pO = DO;
+           do {
+             if (xO = XO, ZO = CO >>> 5, CO += 1, pO = (DO = pO) + ZO, DO > PO) {
+               eO = !1;
+ ... (19 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L57` → after: `L108-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L108-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/310.js#L108-L129) · [Before (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/310.js#L57)

```diff
-     function gI(II) {}
+     function QO(OO) {
+       this.array = OO
+     }
+     QO.prototype.maxCompressedLength = function() {
+       var OO = this.array.length;
+       return 32 + OO + Math.floor(OO / 6)
+     }, QO.prototype.compressToBuffer = function(OO) {
+       var DO, MO = this.array,
+         TO = MO.length,
+         SO = 0,
+         HO = 0;
+       for (HO = function(OO, DO, MO) {
+           do {
+             DO[MO] = 127 & OO, (OO >>>= 7) > 0 && (DO[MO] += 128), MO += 1
+           } while (OO > 0);
+           return MO
+ ... (6 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L59` → after: `L131-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L131-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/310.js#L131-L134) · [Before (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/310.js#L59)

```diff
-     function wI(II, JI, iI) {}
+     function TO(OO, DO, MO, TO, SO) {
+       var HO;
+       for (HO = 0; HO < SO; HO++) MO[TO + HO] = OO[DO + HO]
+     }
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L61` → after: `L136-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L136-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/310.js#L136-L139) · [Before (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/310.js#L61)

```diff
-     function MI(II) {}
+     function SO(OO, DO, MO, TO) {
+       var SO;
+       for (SO = 0; SO < TO; SO++) OO[DO + SO] = OO[DO - MO + SO]
+     }
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L63` → after: `L141-L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L141-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/310.js#L141-L200) · [Before (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/310.js#L63)

```diff
-     function uI(II) {}
+     function HO(OO) {
+       this.array = OO, this.pos = 0
+     }
+     HO.prototype.readUncompressedLength = function() {
+       for (var OO, DO, MO = 0, TO = 0; TO < 32 && this.pos < this.array.length;) {
+         if (OO = this.array[this.pos], this.pos += 1, (DO = 127 & OO) << TO >>> TO !== DO) return -1;
+         if (MO |= DO << TO, OO < 128) return MO;
+         TO += 7
+       }
+       return -1
+     }, HO.prototype.uncompressToBuffer = function(OO) {
+       for (var DO, HO, IO, uO, kO = this.array, aO = kO.length, QO = this.pos, LO = 0; QO < kO.length;)
+         if (DO = kO[QO], QO += 1, 0 === (3 & DO)) {
+           if ((HO = 1 + (DO >>> 2)) > 60) {
+             if (QO + 3 >= aO) return !1;
+             IO = HO - 60, HO = 1 + ((HO = kO[QO] + (kO[QO + 1] << 8) + (kO[QO + 2] << 16) + (kO[QO + 3] << 24)) & MO[IO]), QO += IO
+ ... (44 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L65` → after: `L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/310.js#L202) · [Before (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/310.js#L65)

```diff
-   41890: (II, JI, iI) => {
+   42637: (OO, DO, MO) => {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L71-L83` → after: `L209-L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L209-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/310.js#L209-L306) · [Before (L71-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/310.js#L71-L83)

```diff
-       m: () => QI,
-       q: () => WI,
-       s: () => GI,
-       w: () => hI,
-       A: () => HI,
-       C: () => qI,
-       G: () => NI,
-       H: () => aI,
-       L: () => cI,
-       P: () => tI,
-       T: () => lI,
-       X: () => jI,
-       _: () => fI
+       n: () => EO
+     });
+     var TO = MO(42646);
+     const SO = [96e3, 88200, 64e3, 48e3, 44100, 32e3, 24e3, 22050, 16e3, 12e3, 11025, 8e3, 7350],
+       HO = [-1, 1, 2, 3, 4, 5, 6, 8],
+       IO = OO => {
+         if (!OO || OO.byteLength < 2) throw new TypeError("AAC description must be at least 2 bytes long.");
+         const DO = new TO.c(OO),
+           MO = uO(DO),
+           {
+             frequencyIndex: SO,
+             sampleRate: IO
+           } = kO(DO),
+           aO = DO.readBits(4);
+         let QO = null;
+         aO >= 1 && aO <= 7 && (QO = HO[aO]);
+ ... (82 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L89-L162` → after: `L309-L310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L309-L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/310.js#L309-L310) · [Before (L89-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/310.js#L89-L162)

```diff
-       constructor(II, JI) {
-         this.memory = II, this.access = JI, this.cursor = 0, this.dropped = 0, this.buffer = null, this.ptr = 0, this.capacity = 0, this.u32 = new mI.h(0), this.f32 = new mI.e(0), this.u8 = new mI.d(0), this.dataView = new mI.f(new ArrayBuffer(0)), this.refresh()
-       }
-       refresh() {
-         this.ptr = this.access.ptr(), this.capacity = this.access.capacity(), this.buffer = (0, mI.I)(this.memory()), this.u32 = new mI.h(this.buffer, this.ptr, this.capacity >>> 2), this.f32 = new mI.e(this.buffer, this.ptr, this.capacity >>> 2), this.u8 = new mI.d(this.buffer,  … [truncated]
-       }
-       ensureViews() {
-         (0, mI.I)(this.memory()) !== this.buffer && this.refresh()
-       }
-       get view() {
-         return this.ensureViews(), this.dataView
-       }
-       room(II) {
-         return !!this.fits(II) || (this.dropped++, !1)
-       }
-       fits(II) {
- ... (58 more removed lines; see GitHub link above)
+       constructor(OO) {
+         this.bytes = OO, this.pos = 0
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L164-L170` → after: `L312-L313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L312-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/310.js#L312-L313) · [Before (L164-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/310.js#L164-L170)

```diff
-       Ax(II, JI, iI) {
-         const rI = pI.s + (0, pI.De)(iI);
-         if (!this.room(rI)) return -1;
-         const mI = this.cursor;
-         this.u32[mI >>> 2] = 65535 & II | (65535 & JI) << 16, this.u32[1 + (mI >>> 2)] = iI;
-         const EI = mI + pI.s;
-         return this.u8.fill(0, EI, mI + rI), this.cursor += rI, EI
+       seekToByte(OO) {
+         this.pos = 8 * OO
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L172-L173` → after: `L315-L320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L315-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/310.js#L315-L320) · [Before (L172-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/310.js#L172-L173)

```diff
-       growForCmd(II) {
-         return this.fits(pI.s + (0, pI.De)(II), 0)
+       readBit() {
+         const OO = Math.floor(this.pos / 8),
+           DO = this.bytes[OO] ?? 0,
+           MO = 7 - (7 & this.pos),
+           TO = (DO & 1 << MO) >> MO;
+         return this.pos++, TO
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L175-L177` → after: `L322-L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L322-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/310.js#L322-L326) · [Before (L175-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/310.js#L175-L177)

```diff
-       writeCmd(II, JI, iI) {
-         const pI = this.Ax(II, JI, iI.byteLength);
-         return !(pI < 0) && (this.u8.set(iI, pI), !0)
+       readBits(OO) {
+         if (1 === OO) return this.readBit();
+         let DO = 0;
+         for (let MO = 0; MO < OO; MO++) DO <<= 1, DO |= this.readBit();
+         return DO
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L179-L180` → after: `L328-L358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L328-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/310.js#L328-L358) · [Before (L179-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/310.js#L179-L180)

```diff
-       copyWritten(II, JI) {
-         return this.ensureViews(), this.u8.slice(II, II + JI)
+       writeBits(OO, DO) {
+         const MO = this.pos + OO;
+         for (let TO = this.pos; TO < MO; TO++) {
+           const OO = Math.floor(TO / 8);
+           let SO = this.bytes[OO];
+           const HO = 7 - (7 & TO);
+           SO &= ~(1 << HO), SO |= (DO & 1 << MO - TO - 1) >> MO - TO - 1 << HO, this.bytes[OO] = SO
+         }
+         this.pos = MO
+       }
+       copyBits(OO, DO) {
+         let MO = 0;
+         for (; MO < OO - 7; MO += 8) this.writeBits(8, DO.readBits(8));
+         const TO = OO - MO;
+         TO > 0 && this.writeBits(TO, DO.readBits(TO))
+       }
+ ... (15 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L183-L208` → after: `L361-L421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L361-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/310.js#L361-L421) · [Before (L183-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/310.js#L183-L208)

```diff
-     const gI = new mI.d(0);
- 
-     function wI(II) {
-       if (0 === II) return gI;
-       const JI = new mI.d(pI.ac);
-       for (let iI = 0; iI < pI.ac; iI++) JI[iI] = II >>> 8 * iI & 255;
-       return JI
-     }
-     class MI {
-       constructor(II, JI) {
-         this.input = void 0, this.net = void 0, this.worker = void 0, this.cmd = void 0, this.input = new EI(JI, {
-           ptr: () => II.Yk(),
-           capacity: () => II.HII(),
-           reserve: JI => II.OII(JI)
-         }), this.net = new EI(JI, {
-           ptr: () => II.NII(),
- ... (10 more removed lines; see GitHub link above)
+   },
+   42653: (OO, DO, MO) => {
+     MO.d(DO, {
+       b: () => nO,
+       f: () => kO,
+       j: () => OD,
+       k: () => VO,
+       l: () => aO,
+       m: () => BO,
+       o: () => ED,
+       r: () => XO,
+       v: () => pO,
+       x: () => bO,
+       B: () => ZO,
+       C: () => dO,
+       G: () => vO,
+ ... (45 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L210-L244` → after: `L423-L501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L423-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/310.js#L423-L501) · [Before (L210-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/310.js#L210-L244)

```diff
-       }
-       reset(II, JI, iI) {
-         this.input.consume(II), this.worker.consume(JI), this.cmd.consume(iI)
-       }
-     }
-     var uI = iI(5994),
-       xI = iI(41570),
-       kI = iI(4349),
-       eI = iI(7850),
-       PI = iI(41913);
-     const DI = 1 << 24,
-       LI = "coreFrame",
-       XI = "fatalStatus",
-       HI = "otherCall",
-       qI = "coreRings",
-       hI = "netIn",
- ... (19 more removed lines; see GitHub link above)
+       },
+       zO = function*(OO, DO) {
+         let MO = 0;
+         const TO = new DataView(OO.buffer, OO.byteOffset, OO.byteLength);
+         for (; MO + DO <= OO.length;) {
+           let OO;
+           1 === DO ? OO = TO.getUint8(MO) : 2 === DO ? OO = TO.getUint16(MO, !1) : 3 === DO ? OO = (0, SO.wb)(TO, MO, !1) : ((0, SO.Q)(4 === DO), OO = TO.getUint32(MO, !1)), MO += DO, yield {
+             offset: MO,
+             length: OO
+           }, MO += OO
+         }
+       },
+       EO = OO => 31 & OO,
+       PO = OO => {
+         const DO = [],
+           MO = OO.length;
+ ... (63 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L246-L249` → after: `L503-L577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L503-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/310.js#L503-L577) · [Before (L246-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/310.js#L246-L249)

```diff
-           II.crash(cI, wI)
-         } else try {
-           var gI;
-           null === (gI = JI.mesh) || void 0 === gI || gI.take(iI, rI, mI)
+           return HO.d._error("Error building AVC Decoder Configuration Record:", DO), null
+         }
+       },
+       CO = OO => {
+         const DO = [];
+         DO.push(OO.configurationVersion), DO.push(OO.avcProfileIndication), DO.push(OO.profileCompatibility), DO.push(OO.avcLevelIndication), DO.push(252 | 3 & OO.lengthSizeMinusOne), DO.push(224 | 31 & OO.sequenceParameterSets.length);
+         for (const MO of OO.sequenceParameterSets) {
+           const OO = MO.byteLength;
+           DO.push(OO >> 8), DO.push(255 & OO);
+           for (let TO = 0; TO < OO; TO++) DO.push(MO[TO])
+         }
+         DO.push(OO.pictureParameterSets.length);
+         for (const MO of OO.pictureParameterSets) {
+           const OO = MO.byteLength;
+           DO.push(OO >> 8), DO.push(255 & OO);
+           for (let TO = 0; TO < OO; TO++) DO.push(MO[TO])
+ ... (59 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L251` → after: `L579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/310.js#L579) · [Before (L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/310.js#L251)

```diff
-           II.crash(GI, wI)
+           return HO.d._error("Error deserializing AVC Decoder Configuration Record:", DO), null
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L253-L277` → after: `L581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/310.js#L581) · [Before (L253-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/310.js#L253-L277)

```diff
-       }))
-     }
-     const oI = 1048576;
- 
-     function fI(II, JI) {
-       let iI = !1;
-       const pI = () => {
-         iI = !1, JI()
-       };
-       return () => {
-         !iI && II.cursor >= oI && (iI = !0, queueMicrotask(pI))
-       }
-     }
-     const sI = new Set([XI, HI, cI, GI]);
- 
-     function tI(II) {
- ... (9 more removed lines; see GitHub link above)
+       },
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L279-L281` → after: `L583-L646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L583-L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/310.js#L583-L646) · [Before (L279-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/310.js#L279-L281)

```diff
-         Home: 0,
-         Play: 1,
-         Joined: 2
+         1: {
+           num: 1,
+           den: 1
+         },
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
+ ... (48 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L283-L322` → after: `L648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/310.js#L648) · [Before (L283-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/310.js#L283-L322)

```diff
-       UI = new TextDecoder;
- 
-     function lI(II, JI) {
-       const {
-         site: iI,
-         error: rI,
-         header: mI
-       } = II, EI = mI ? (0, pI.ie)(mI.lastError) : "noFrame", gI = `CORE-${iI===XI?EI:iI}`, wI = null === rI || void 0 === rI ? "" : ` ${(0,xI.j)(rI)}`, MI = {
-         site: iI,
-         wasmBuild: JI.wasm,
-         clientVersion: JI.client
-       };
-       return mI && (MI.status = String(mI.status), MI.lastError = EI, MI.lastErrorCode = String(mI.lastError), MI.lastErrorDetail = String(mI.lastErrorDetail), MI.errorCount = String(mI.errorCount), MI.frameIndex = String(mI.frameIndex), MI.tickIndex = String(mI.tickIndex)), {
-         code: gI,
-         message: `core ${iI}, last error ${EI};${wI}`,
-         details: MI
- ... (24 more removed lines; see GitHub link above)
+       UO = OO => {
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L324` → after: `L650-L776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L650-L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/310.js#L650-L776) · [Before (L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/310.js#L324)

```diff
-           return this.core.DII(II)
+           const DO = PO(OO),
+             MO = new QO.c(DO);
+           MO.skipBits(1), MO.skipBits(2);
+           if (7 !== MO.readBits(5)) return null;
+           const HO = MO.readAlignedByte(),
+             IO = MO.readAlignedByte(),
+             uO = MO.readAlignedByte();
+           (0, SO.Nc)(MO);
+           let kO = 1,
+             aO = 0,
+             LO = 0,
+             gO = 0;
+           if (100 === HO || 110 === HO || 122 === HO || 244 === HO || 44 === HO || 83 === HO || 86 === HO || 118 === HO || 128 === HO) {
+             kO = (0, SO.Nc)(MO), 3 === kO && (gO = MO.readBits(1)), aO = (0, SO.Nc)(MO), LO = (0, SO.Nc)(MO), MO.skipBits(1);
+             if (MO.readBits(1))
+               for (let OO = 0; OO < (3 !== kO ? 8 : 12); OO++) {
+ ... (111 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L326` → after: `L778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/310.js#L778) · [Before (L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/310.js#L326)

```diff
-           return this.crash(LI, JI), !1
+           return HO.d._error("Error parsing AVC SPS:", DO), null
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L328-L330` → after: `L780-L795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L780-L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/310.js#L780-L795) · [Before (L328-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/310.js#L328-L330)

```diff
-       }
-       renderMid(II) {
-         if (this.stopped || this.drawsHeld || !this.writePendingInput()) return pI.Ub.Refused;
+       },
+       sO = OO => {
+         const DO = (0, SO.Nc)(OO);
+         OO.skipBits(4), OO.skipBits(4);
+         for (let MO = 0; MO <= DO; MO++)(0, SO.Nc)(OO), (0, SO.Nc)(OO), OO.skipBits(1);
+         OO.skipBits(5), OO.skipBits(5), OO.skipBits(5), OO.skipBits(5)
+       },
+       AO = (OO, DO) => {
+         if (DO.description) {
+           const MO = 3 & (0, SO.Bd)(DO.description)[21];
+           return zO(OO, MO + 1)
+         }
+         return gO(OO)
+       },
+       RO = OO => OO >> 1 & 63,
+       jO = OO => {
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L332` → after: `L797-L937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L797-L937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/310.js#L797-L937) · [Before (L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/310.js#L332)

```diff
-           return this.core.vk(II, this.rings.input.cursor)
+           const DO = [],
+             MO = [],
+             TO = [],
+             IO = [];
+           for (const SO of gO(OO)) {
+             const HO = OO.subarray(SO.offset, SO.offset + SO.length),
+               uO = RO(HO[0]);
+             uO === aO.VPS_NUT ? DO.push(HO) : uO === aO.SPS_NUT ? MO.push(HO) : uO === aO.PPS_NUT ? TO.push(HO) : uO !== aO.PREFIX_SEI_NUT && uO !== aO.SUFFIX_SEI_NUT || IO.push(HO)
+           }
+           if (0 === MO.length || 0 === TO.length) return null;
+           const uO = (OO => {
+             try {
+               const DO = new QO.c(PO(OO));
+               DO.skipBits(16), DO.readBits(4);
+               const MO = DO.readBits(3),
+                 TO = DO.readBits(1),
+ ... (125 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L334` → after: `L939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/310.js#L939) · [Before (L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/310.js#L334)

```diff
-           return this.crash(LI, JI), pI.Ub.Refused
+           return HO.d._error("Error building HEVC Decoder Configuration Record:", DO), null
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L336-L338` → after: `L941-L1065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L941-L1065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/310.js#L941-L1065) · [Before (L336-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/310.js#L336-L338)

```diff
-       }
-       midRefusal(II) {
-         if (this.stopped || this.drawsHeld || void 0 === this.core.CII) return DI;
+       },
+       eO = (OO, DO) => {
+         const MO = OO.readBits(2),
+           TO = OO.readBits(1),
+           SO = OO.readBits(5);
+         let HO = 0;
+         for (let QO = 0; QO < 32; QO++) HO = HO << 1 | OO.readBits(1);
+         const IO = new Uint8Array(6);
+         for (let QO = 0; QO < 6; QO++) IO[QO] = OO.readBits(8);
+         const uO = OO.readBits(8),
+           kO = [],
+           aO = [];
+         for (let QO = 0; QO < DO; QO++) kO.push(OO.readBits(1)), aO.push(OO.readBits(1));
+         if (DO > 0)
+           for (let QO = DO; QO < 8; QO++) OO.skipBits(2);
+         for (let QO = 0; QO < DO; QO++) kO[QO] && OO.skipBits(88), aO[QO] && OO.skipBits(8);
+ ... (109 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L340` → after: `L1067-L1129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R1067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L1067-L1129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/310.js#L1067-L1129) · [Before (L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/310.js#L340)

```diff
-           return this.core.CII(II)
+           const DO = (0, SO.Ad)(OO);
+           let MO = 0;
+           const TO = DO.getUint8(MO++),
+             HO = DO.getUint8(MO++),
+             IO = HO >> 6 & 3,
+             uO = HO >> 5 & 1,
+             kO = 31 & HO,
+             aO = DO.getUint32(MO, !1);
+           MO += 4;
+           const QO = OO.subarray(MO, MO + 6);
+           MO += 6;
+           const LO = DO.getUint8(MO++),
+             gO = (15 & DO.getUint8(MO++)) << 8 | DO.getUint8(MO++),
+             zO = 3 & DO.getUint8(MO++),
+             EO = 3 & DO.getUint8(MO++),
+             PO = 7 & DO.getUint8(MO++),
+ ... (47 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L342` → after: `L1131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R1131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L1131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/310.js#L1131) · [Before (L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/310.js#L342)

```diff
-           return this.crash(LI, JI), DI
+           return HO.d._error("Error deserializing HEVC Decoder Configuration Record:", DO), null
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L344-L372` → after: `L1133-L7003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R1133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L1133-L7003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/310.js#L1133-L7003) · [Before (L344-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/310.js#L344-L372)

```diff
-       }
-       get isStopped() {
-         return this.stopped
-       }
-       frame(II, JI) {
-         var iI;
-         let mI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         if (this.stopped) return !1;
-         if (!this.writePendingInput()) return !1;
-         const {
-           input: EI,
-           net: gI,
-           worker: wI,
-           cmd: MI
-         } = this.rings, uI = gI.cursor, xI = JI && !this.drawsHeld;
-         let kI = pI.H.Fatal;
- ... (13 more removed lines; see GitHub link above)
+       };
+     var qO;
+     ! function(OO) {
+       OO[OO.audAllowed = 0] = "audAllowed", OO[OO.beforeFirstVcl = 1] = "beforeFirstVcl", OO[OO.afterFirstVcl = 2] = "afterFirstVcl", OO[OO.eoBitstreamAllowed = 3] = "eoBitstreamAllowed", OO[OO.noMoreDataAllowed = 4] = "noMoreDataAllowed"
+     }(qO || (qO = {}));
+     const hO = {
+         1: {
+           colourPrimaries: 5,
+           transferCharacteristics: 6,
+           matrixCoefficients: 5
+         },
+         2: {
+           colourPrimaries: 1,
+           transferCharacteristics: 1,
+           matrixCoefficients: 1
+         },
+ ... (5855 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L419-L425` → after: `L7007-L7021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R7007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L7007-L7021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/310.js#L7007-L7021) · [Before (L419-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/310.js#L419-L425)

```diff
-         for (const pI of sI) {
-           if (this.stopped) return !1;
-           try {
-             var SI, dI;
-             null === (SI = (dI = this.handlers).onNetEvent) || void 0 === SI || SI.call(dI, pI)
-           } catch (aI) {
-             return this.crashOn(CI, aI), !1
+         const MO = AO(this, DO);
+         (0, TO.Q)(this.format);
+         const SO = (0, TO.Bd)(OO);
+         if (SO.byteLength < MO.allocationSize) throw new TypeError(`Destination buffer too small. Required: ${MO.allocationSize}, Available: ${SO.byteLength}`);
+         const uO = sO(this.format);
+         let kO;
+         if (this._data instanceof QO) {
+           let OO = this._data.getDataPlanes();
+           if ((0, TO.ac)(OO) && (OO = await OO), !Array.isArray(OO) || OO.some((OO => !(OO.data instanceof Uint8Array) || !Number.isInteger(OO.stride) || OO.stride < 0))) throw new TypeError('getDataPlanes() must return an array of objects with a Uint8Array "data" property and a  … [truncated]
+           kO = OO
+         } else if (this._data instanceof Uint8Array)(0, TO.Q)(this._layout), (0, TO.Q)(this._layout.length === uO.length), kO = this._layout.map(((OO, DO) => {
+           const MO = Math.ceil(this.codedHeight / uO[DO].heightDivisor);
+           return {
+             data: this._data.subarray(OO.offset, OO.offset + OO.stride * MO),
+             stride: OO.stride
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L428-L437` → after: `L7033-L7051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R7033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L7033-L7051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/310.js#L7033-L7051) · [Before (L428-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/310.js#L428-L437)

```diff
-         return this.handEnvEvents()
-       }
-       handEnvEvents() {
-         for (const mI of this.graceEvents) {
-           if (this.stopped) return !1;
-           try {
-             var II, JI;
-             null === (II = (JI = this.handlers).onReconnectGrace) || void 0 === II || II.call(JI, mI)
-           } catch (rI) {
-             return this.crashOn(CI, rI), !1
+         const aO = [],
+           LO = uO.length;
+         for (let TO = 0; TO < LO; TO++) {
+           const OO = MO.computedLayouts[TO],
+             DO = kO[TO].stride,
+             HO = kO[TO].data;
+           let IO = OO.sourceTop * DO;
+           IO += OO.sourceLeftBytes;
+           let uO = OO.destinationOffset;
+           const QO = OO.sourceWidthBytes,
+             LO = {
+               offset: uO,
+               stride: OO.destinationStride
+             };
+           for (let MO = 0; MO < OO.sourceHeight; MO++) {
+             if (IO + QO > HO.byteLength) throw new Error("Source buffer OOB read.");
+ ... (3 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L440-L447` → after: `L7055-L7066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R7055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L7055-L7066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/310.js#L7055-L7066) · [Before (L440-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/310.js#L440-L447)

```diff
-         for (const mI of this.envEvents) {
-           if (this.stopped) return !1;
-           try {
-             var iI, pI;
-             null === (iI = (pI = this.handlers).onEnvEvent) || void 0 === iI || iI.call(pI, mI)
-           } catch (rI) {
-             return this.crashOn(FI, rI), !1
-           }
+         if (void 0 !== DO.format) {
+           const OO = this.format.startsWith("RGB") !== DO.format.startsWith("RGB"),
+             TO = this.format.includes("X") && DO.format.includes("A");
+           if (OO || TO)
+             for (let DO = 0; DO < MO.allocationSize; DO += 4) {
+               if (OO) {
+                 const OO = SO[DO],
+                   MO = SO[DO + 2];
+                 SO[DO] = MO, SO[DO + 2] = OO
+               }
+               TO && (SO[DO + 3] = 255)
+             }
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L449-L452` → after: `L7068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R7068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L7068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/310.js#L7068) · [Before (L449-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/310.js#L449-L452)

```diff
-         return !this.stopped
-       }
-       setEventWalker(II) {
-         this.eventWalker = II
+         return aO
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L454-L465` → after: `L7070-L7077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R7070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L7070-L7077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/310.js#L7070-L7077) · [Before (L454-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/310.js#L454-L465)

```diff
-       writePendingInput() {
-         if (this.stopped) return !1;
-         const {
-           input: II
-         } = this.rings;
-         try {
-           const JI = this.unsentUiPrefs;
-           JI && II.writeRecord(pI.ub.UiPrefs, 0, JI.nametagCutDistance, 0, (0, pI.Ge)(JI)) && (this.unsentUiPrefs = null);
-           const iI = this.unsentEnvPrefs;
-           iI && II.writeRecord(pI.ub.EnvPrefs, (0, pI.le)(iI), iI.fogChunks, 0, 0) && (this.unsentEnvPrefs = null);
-           const rI = this.unsentLookPrefs;
-           rI && II.writeRecord(pI.ub.Sensitivity, 0, rI.mouse, rI.touch, (0, kI.k)(rI.fovPercent)) && (this.unsentLookPrefs = null);
+       toVideoFrame() {
+         if (this._closed) throw new Error("VideoSample is closed.");
+         if ((0, TO.Q)(null !== this._data), this._data instanceof QO) {
+           if (null === this.format) throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if format is null.");
+           const OO = this._data.getDataPlanes();
+           if ((0, TO.ac)(OO)) throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if getDataPlanes() returns a promise.");
+           const DO = OO.reduce(((OO, DO) => OO + DO.data.byteLength), 0),
+             MO = new Uint8Array(DO);
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L467-L480` → after: `L7079-L7095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R7079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L7079-L7095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/310.js#L7079-L7095) · [Before (L467-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/310.js#L467-L480)

```diff
-           for (const {
-               aux: pI,
-               payload: EI
-             }
-             of this.unsentOptions) {
-             if (!II.writeOptions(pI, EI)) {
-               if (II.cursor > 0) break;
-               this.optionsDropped++
-             }
-             mI++
-           }
-           mI > 0 && this.unsentOptions.splice(0, mI)
-         } catch (JI) {
-           return this.crash(qI, JI), !1
+           const HO = [];
+           for (const TO of OO) MO.set(TO.data, SO), HO.push(SO), SO += TO.data.byteLength;
+           return new VideoFrame(MO, {
+             format: this.format,
+             layout: OO.map(((OO, DO) => ({
+               offset: HO[DO],
+               stride: OO.stride
+             }))),
+             codedWidth: this.codedWidth,
+             codedHeight: this.codedHeight,
+             timestamp: this.microsecondTimestamp,
+             duration: this.microsecondDuration,
+             colorSpace: this.colorSpace,
+             visibleRect: this.visibleRect,
+             displayWidth: this.squarePixelWidth,
+             displayHeight: this.squarePixelHeight
+ ... (1 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L482` → after: `L7097-L7114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R7097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L7097-L7114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/310.js#L7097-L7114) · [Before (L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/310.js#L482)

```diff
-         return !0
+         return wO(this._data) ? new VideoFrame(this._data, {
+           timestamp: this.microsecondTimestamp,
+           duration: this.microsecondDuration || void 0
+         }) : this._data instanceof Uint8Array ? ((0, TO.Q)(this._layout), new VideoFrame(this._data, {
+           format: this.format,
+           codedWidth: this.codedWidth,
+           codedHeight: this.codedHeight,
+           layout: this._layout,
+           timestamp: this.microsecondTimestamp,
+           duration: this.microsecondDuration || void 0,
+           colorSpace: this.colorSpace,
+           visibleRect: this.visibleRect,
+           displayWidth: this.squarePixelWidth,
+           displayHeight: this.squarePixelHeight
+         })) : new VideoFrame(this._data, {
+           timestamp: this.microsecondTimestamp,
+ ... (2 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L484-L485` → after: `L7116-L7147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R7116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L7116-L7147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/310.js#L7116-L7147) · [Before (L484-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/310.js#L484-L485)

```diff
-       setHoldDraws(II) {
-         this.drawsHeld = II
+       draw(OO, DO, MO, TO, SO, HO, IO, uO, kO) {
+         let aO = 0,
+           QO = 0,
+           LO = this.displayWidth,
+           gO = this.displayHeight,
+           zO = 0,
+           EO = 0,
+           PO = this.displayWidth,
+           xO = this.displayHeight;
+         if (void 0 !== HO ? (aO = DO, QO = MO, LO = TO, gO = SO, zO = HO, EO = IO, void 0 !== uO ? (PO = uO, xO = kO) : (PO = LO, xO = gO)) : (zO = DO, EO = MO, void 0 !== TO && (PO = TO, xO = SO)), !("undefined" !== typeof CanvasRenderingContext2D && OO instanceof CanvasRenderin … [truncated]
+         if (!Number.isFinite(aO)) throw new TypeError("sx must be a number.");
+         if (!Number.isFinite(QO)) throw new TypeError("sy must be a number.");
+         if (!Number.isFinite(LO) || LO < 0) throw new TypeError("sWidth must be a non-negative number.");
+         if (!Number.isFinite(gO) || gO < 0) throw new TypeError("sHeight must be a non-negative number.");
+         if (!Number.isFinite(zO)) throw new TypeError("dx must be a number.");
+         if (!Number.isFinite(EO)) throw new TypeError("dy must be a number.");
+ ... (16 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L487-L489` → after: `L7149-L7172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R7149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L7149-L7172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/310.js#L7149-L7172) · [Before (L487-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/310.js#L487-L489)

```diff
-       setUiPrefs(II) {
-         this.unsentUiPrefs = {
-           ...II
+       drawWithFit(OO, DO) {
+         if (!("undefined" !== typeof CanvasRenderingContext2D && OO instanceof CanvasRenderingContext2D || "undefined" !== typeof OffscreenCanvasRenderingContext2D && OO instanceof OffscreenCanvasRenderingContext2D)) throw new TypeError("context must be a CanvasRenderingContext2D … [truncated]
+         if (!DO || "object" !== typeof DO) throw new TypeError("options must be an object.");
+         if (!["fill", "contain", "cover"].includes(DO.fit)) throw new TypeError("options.fit must be 'fill', 'contain', or 'cover'.");
+         if (void 0 !== DO.rotation && ![0, 90, 180, 270].includes(DO.rotation)) throw new TypeError("options.rotation, when provided, must be 0, 90, 180, or 270.");
+         if (void 0 !== DO.flip && "boolean" !== typeof DO.flip) throw new TypeError("options.flip, when provided, must be a boolean.");
+         void 0 !== DO.crop && ZO(DO.crop, "options.");
+         const MO = OO.canvas.width,
+           TO = OO.canvas.height,
+           SO = DO.rotation ?? this.rotation,
+           HO = DO.flip ?? this.flip,
+           [IO, uO] = SO % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth];
+         let kO, aO, QO, LO, gO = DO.crop;
+         gO && (gO = CO(gO, IO, uO));
+         const {
+           sx: zO,
+ ... (8 more added lines; see GitHub link above)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L492-L494` → after: `L7178-L7180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R7178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L7178-L7180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/310.js#L7178-L7180) · [Before (L492-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/310.js#L492-L494)

```diff
-       setEnvPrefs(II) {
-         this.unsentEnvPrefs = {
-           ...II
+       _unmapSourceRegion(OO, DO, MO, TO, SO, HO) {
+         if (HO) {
+           OO = (SO % 180 === 0 ? this.squarePixelWidth : this.squarePixelHeight) - OO - MO
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L496-L499` → after: `L7182-L7186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R7182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L7182-L7186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/310.js#L7182-L7186) · [Before (L496-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/310.js#L496-L499)

```diff
-       }
-       setLookPrefs(II) {
-         this.unsentLookPrefs = {
-           ...II
+         return 90 === SO ? [OO, DO, MO, TO] = [DO, this.squarePixelHeight - OO - MO, TO, MO] : 180 === SO ? [OO, DO] = [this.squarePixelWidth - OO - MO, this.squarePixelHeight - DO - TO] : 270 === SO && ([OO, DO, MO, TO] = [this.squarePixelWidth - DO - TO, OO, TO, MO]), {
+           sx: OO,
+           sy: DO,
+           sWidth: MO,
+           sHeight: TO
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L502-L506` → after: `L7189-L7219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R7189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L7189-L7219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/310.js#L7189-L7219) · [Before (L502-L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/310.js#L502-L506)

```diff
-       queueOptions(II, JI) {
-         return !this.isStopped && (JI.byteLength > pI.ic.PayloadMaxBytes ? (this.optionsDropped++, !1) : (this.unsentOptions.push({
-           aux: II,
-           payload: JI
-         }), !0))
+       _drawWithFitAndMipmapping(OO, DO, MO) {
+         const TO = OO.width,
+           SO = OO.height,
+           [HO, IO] = MO.rotation % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth],
+           uO = MO.crop ? MO.crop.width : HO,
+           kO = MO.crop ? MO.crop.height : IO;
+         let aO = 0;
+         2 * TO < uO && 2 * SO < kO && (aO = Math.floor(Math.log2(Math.min(uO / TO, kO / SO))));
+         const QO = TO * 2 ** aO,
+           LO = SO * 2 ** aO,
+           {
+             canvas: gO,
+             context: zO,
+             isNew: EO
+           } = aO > 0 ? XO(QO, LO) : {
+             canvas: OO,
+ ... (15 more added lines; see GitHub link above)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L508-L509` → after: `L7221-L7227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R7221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L7221-L7227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/310.js#L7221-L7227) · [Before (L508-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/310.js#L508-L509)

```diff
-       setChunkCap(II) {
-         return this.callCore("setChunkCap", null, (JI => JI.JJI(II)))
+       toCanvasImageSource() {
+         if (this._closed) throw new Error("VideoSample is closed.");
+         if ((0, TO.Q)(null !== this._data), this._data instanceof QO || this._data instanceof Uint8Array) {
+           const OO = this.toVideoFrame();
+           return queueMicrotask((() => OO.close())), OO
+         }
+         return this._data
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L511-L513` → after: `L7229-L7285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R7229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L7229-L7285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/310.js#L7229-L7285) · [Before (L511-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/310.js#L511-L513)

```diff
-       shedMemory(II) {
-         const JI = this.callCore("shedMemory", null, (JI => JI.uJI(II)));
-         return 0 === JI ? null : JI
+       async transform(OO) {
+         if (!OO || "object" !== typeof OO) throw new TypeError("options must be an object.");
+         if (void 0 !== OO.width && (!Number.isInteger(OO.width) || OO.width <= 0)) throw new TypeError("options.width, when provided, must be a positive integer.");
+         if (void 0 !== OO.height && (!Number.isInteger(OO.height) || OO.height <= 0)) throw new TypeError("options.height, when provided, must be a positive integer.");
+         if (void 0 !== OO.roundDimensionsTo && (!Number.isInteger(OO.roundDimensionsTo) || OO.roundDimensionsTo <= 0)) throw new TypeError("options.roundDimensionsTo, when provided, must be a positive integer.");
+         if (void 0 !== OO.fit && !["fill", "contain", "cover"].includes(OO.fit)) throw new TypeError('options.fit, when provided, must be one of "fill", "contain", or "cover".');
+         if (void 0 !== OO.width && void 0 !== OO.height && void 0 === OO.fit) throw new TypeError("When both options.width and options.height are provided, options.fit must also be provided.");
+         if (void 0 !== OO.rotate && ![0, 90, 180, 270].includes(OO.rotate)) throw new TypeError("options.rotate, when provided, must be 0, 90, 180 or 270.");
+         if (void 0 !== OO.flip && "boolean" !== typeof OO.flip) throw new TypeError("options.flip, when provided, must be a boolean.");
+         if (void 0 !== OO.crop && ZO(OO.crop, "options."), void 0 !== OO.alpha && !["keep", "discard"].includes(OO.alpha)) throw new TypeError("options.alpha, when provided, must be 'keep' or 'discard'.");
+         const {
+           rotation: DO,
+           flip: MO
+         } = (0, TO.qb)(this.rotation, this.flip, OO.rotate ?? 0, OO.flip ?? !1), [SO, HO] = DO % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth];
+         let IO = OO.crop;
+         IO && (IO = CO(IO, SO, HO));
+ ... (41 more added lines; see GitHub link above)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L515-L518` → after: `L7287-L7289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R7287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L7287-L7289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/310.js#L7287-L7289) · [Before (L515-L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/310.js#L515-L518)

```diff
-       releaseLeftGame() {
-         this.callCore("releaseLeftGame", void 0, (II => {
-           II.sII()
-         }))
+       setRotation(OO) {
+         if (![0, 90, 180, 270].includes(OO)) throw new TypeError("newRotation must be 0, 90, 180, or 270.");
+         this.rotation = OO
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L520-L522` → after: `L7291-L7293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R7291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L7291-L7293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/310.js#L7291-L7293) · [Before (L520-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/310.js#L520-L522)

```diff
-       addDistanceInUse() {
-         const II = this.callCore("addDistanceInUse", null, (II => II.o5()));
-         return 0 === II ? null : II
+       setFlip(OO) {
+         if ("boolean" !== typeof OO) throw new TypeError("newFlip must be a boolean.");
+         this.flip = OO
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L524-L525` → after: `L7295-L7297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R7295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L7295-L7297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/310.js#L7295-L7297) · [Before (L524-L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/310.js#L524-L525)

```diff
-       setChunkAddDistance(II, JI) {
-         return this.callCore("setChunkAddDistance", !1, (iI => iI.IJI(II, JI)))
+       setTimestamp(OO) {
+         if (!Number.isFinite(OO)) throw new TypeError("newTimestamp must be a number.");
+         this.timestamp = OO
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L527-L528` → after: `L7299-L7301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R7299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L7299-L7301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/310.js#L7299-L7301) · [Before (L527-L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/310.js#L527-L528)

```diff
-       setGameHost(II) {
-         return this.callCore("setGameHost", !1, (JI => (JI.PII(II), this.gameHost = II, !0)))
+       setDuration(OO) {
+         if (!Number.isFinite(OO) || OO < 0) throw new TypeError("newDuration must be a non-negative number.");
+         this.duration = OO
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L530-L531` → after: `L7303-L7307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R7303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L7303-L7307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/310.js#L7303-L7307) · [Before (L530-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/310.js#L530-L531)

```diff
-       setAntiCheatProbes(II) {
-         return this.callCore("setAntiCheatProbes", !1, (JI => JI.zII(II)))
+       setEncodeOptions(OO) {
+         if (!OO || "object" !== typeof OO) throw new TypeError("newEncodeOptions must be an object.");
+         this.encodeOptions = OO
+       } [Symbol.dispose]() {
+         this.close()
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L533-L536` → after: `L7309-L7324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R7309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L7309-L7324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/310.js#L7309-L7324) · [Before (L533-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/310.js#L533-L536)

```diff
-       setAmbientOcclusion(II) {
-         this.callCore("setAmbientOcclusion", void 0, (JI => {
-           JI.vII(II)
-         }))
+     }
+     const EO = [],
+       PO = [];
+     let xO = 0;
+     const XO = (OO, DO) => {
+       for (const TO of PO)
+         if (TO.canvas.width === OO && TO.canvas.height === DO) return TO.age = xO++, {
+           canvas: TO.canvas,
+           context: TO.context,
+           isNew: !1
+         };
+       let MO;
+       if ("undefined" !== typeof OffscreenCanvas) MO = new OffscreenCanvas(OO, DO);
+       else {
+         if ("undefined" === typeof window || "undefined" === typeof document) throw new Error("Cannot transform VideoSamples in this environment. Either run in an environment with OffscreenCanvas or HTMLCanvasElement, or supply a custom VideoSample transformer using registerVideo … [truncated]
+         MO = document.createElement("canvas"), MO.width = OO, MO.height = DO
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L538-L541` → after: `L7326-L7338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R7326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L7326-L7338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/310.js#L7326-L7338) · [Before (L538-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/310.js#L538-L541)

```diff
-       setPoseLod(II) {
-         this.callCore("setPoseLod", void 0, (JI => {
-           JI.mJI(II)
-         }))
+       const SO = MO.getContext("2d", {
+         alpha: !0,
+         willReadFrequently: !1
+       });
+       if (!SO) throw new Error("The '2d' canvas context is required to transform VideoSamples. Register a custom transformer using registerVideoSampleTransformer to work around this limitation.");
+       return PO.length >= 3 && PO.splice((0, TO.I)(PO, (OO => OO.age)), 1), PO.push({
+         canvas: MO,
+         context: SO,
+         age: xO++
+       }), {
+         canvas: MO,
+         context: SO,
+         isNew: !0
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L543-L546` → after: `L7340-L7353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R7340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L7340-L7353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/310.js#L7340-L7353) · [Before (L543-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/310.js#L543-L546)

```diff
-       setReleaseHiddenDayNight(II) {
-         this.callCore("setReleaseHiddenDayNight", void 0, (JI => {
-           JI.kR(II)
-         }))
+     };
+     class pO {
+       constructor(OO) {
+         if (void 0 !== OO) {
+           if (!OO || "object" !== typeof OO) throw new TypeError("init.colorSpace, when provided, must be an object.");
+           const DO = Object.keys(TO.h);
+           if (null != OO.primaries && !DO.includes(OO.primaries)) throw new TypeError(`init.colorSpace.primaries, when provided, must be one of ${DO.join(", ")}.`);
+           const MO = Object.keys(TO.z);
+           if (null != OO.transfer && !MO.includes(OO.transfer)) throw new TypeError(`init.colorSpace.transfer, when provided, must be one of ${MO.join(", ")}.`);
+           const SO = Object.keys(TO.u);
+           if (null != OO.matrix && !SO.includes(OO.matrix)) throw new TypeError(`init.colorSpace.matrix, when provided, must be one of ${SO.join(", ")}.`);
+           if (null != OO.fullRange && "boolean" !== typeof OO.fullRange) throw new TypeError("init.colorSpace.fullRange, when provided, must be a boolean.")
+         }
+         this.primaries = OO?.primaries ?? null, this.transfer = OO?.transfer ?? null, this.matrix = OO?.matrix ?? null, this.fullRange = OO?.fullRange ?? null
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L548-L551` → after: `L7355-L7361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R7355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L7355-L7361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/310.js#L7355-L7361) · [Before (L548-L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/310.js#L548-L551)

```diff
-       setDebugLog(II, JI) {
-         this.callCore(dI, void 0, (iI => {
-           iI.Bk(II, JI)
-         }))
+       toJSON() {
+         return {
+           primaries: this.primaries,
+           transfer: this.transfer,
+           matrix: this.matrix,
+           fullRange: this.fullRange
+         }
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L553-L554` → after: `L7363-L7579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R7363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L7363-L7579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/310.js#L7363-L7579) · [Before (L553-L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/310.js#L553-L554)

```diff
-       takeDebugLog(II) {
-         return this.callCore(dI, [], (JI => JI.Ie(II)))
+     }
+     const wO = OO => "undefined" !== typeof VideoFrame && OO instanceof VideoFrame,
+       CO = (OO, DO, MO) => {
+         const SO = Math.min(OO.left, DO),
+           HO = Math.min(OO.top, MO),
+           IO = Math.min(OO.width, DO - SO),
+           uO = Math.min(OO.height, MO - HO);
+         return (0, TO.Q)(IO >= 0), (0, TO.Q)(uO >= 0), {
+           left: SO,
+           top: HO,
+           width: IO,
+           height: uO
+         }
+       },
+       ZO = (OO, DO) => {
+         if (!OO || "object" !== typeof OO) throw new TypeError(DO + "crop, when provided, must be an object.");
+ ... (201 more added lines; see GitHub link above)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L556-L557` → after: `L7581-L7584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R7581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L7581-L7584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/310.js#L7581-L7584) · [Before (L556-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/310.js#L556-L557)

```diff
-       setTextureLayers(II) {
-         return this.callCore("setTextureLayers", !1, (JI => JI.wJI(II)))
+     }
+     class YO {
+       get microsecondTimestamp() {
+         return Math.trunc(TO.y * this.timestamp)
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L559-L565` → after: `L7586-L7587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R7586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L7586-L7587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/310.js#L7586-L7587) · [Before (L559-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/310.js#L559-L565)

```diff
-       setBlockColours(II) {
-         let {
-           blocks: JI,
-           counts: iI,
-           values: pI
-         } = II;
-         return this.callCore("setBlockColours", !1, (II => II.rR(JI, iI, pI)))
+       get microsecondDuration() {
+         return Math.trunc(TO.y * this.duration)
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L567-L568` → after: `L7589-L7621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R7589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L7589-L7621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/310.js#L7589-L7621) · [Before (L567-L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/310.js#L567-L568)

```diff
-       terrainTextureNames() {
-         return this.callCore(aI, [], (II => II.DJI()))
+       constructor(OO) {
+         if (this._closed = !1, dO(OO)) {
+           if (null === OO.format) throw new TypeError("AudioData with null format is not supported.");
+           this._data = OO, this.format = OO.format, this.sampleRate = OO.sampleRate, this.numberOfFrames = OO.numberOfFrames, this.numberOfChannels = OO.numberOfChannels, this.timestamp = OO.timestamp / 1e6, this.duration = OO.numberOfFrames / OO.sampleRate
+         } else if (OO instanceof iO) {
+           if (this._data = OO, OO._referenceCount++, this.format = OO.getFormat(), !yO.has(this.format)) throw new TypeError("getFormat() must return an AudioSampleFormat.");
+           if (this.sampleRate = OO.getSampleRate(), !Number.isInteger(this.sampleRate) || this.sampleRate <= 0) throw new TypeError("getSampleRate() must return a positive integer.");
+           if (this.numberOfFrames = OO.getNumberOfFrames(), !Number.isInteger(this.numberOfFrames) || this.numberOfFrames < 0) throw new TypeError("getNumberOfFrames() must return a non-negative integer.");
+           if (this.numberOfChannels = OO.getNumberOfChannels(), !Number.isInteger(this.numberOfChannels) || this.numberOfChannels <= 0) throw new TypeError("getNumberOfChannels() must return a positive integer.");
+           if (this.timestamp = OO.getTimestamp(), !Number.isFinite(this.timestamp)) throw new TypeError("getTimestamp() must return a finite number.");
+           this.duration = this.numberOfFrames / this.sampleRate
+         } else {
+           if (!OO || "object" !== typeof OO) throw new TypeError("Invalid AudioDataInit: must be an object.");
+           if (!yO.has(OO.format)) throw new TypeError("Invalid AudioDataInit: invalid format.");
+           if (!Number.isFinite(OO.sampleRate) || OO.sampleRate <= 0) throw new TypeError("Invalid AudioDataInit: sampleRate must be > 0.");
+           if (!Number.isInteger(OO.numberOfChannels) || 0 === OO.numberOfChannels) throw new TypeError("Invalid AudioDataInit: numberOfChannels must be an integer > 0.");
+ ... (17 more added lines; see GitHub link above)
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L570-L571` → after: `L7623-L7639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R7623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L7623-L7639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/310.js#L7623-L7639) · [Before (L570-L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/310.js#L570-L571)

```diff
-       setTerrainTextures(II, JI, iI, pI) {
-         return this.callCore(aI, !1, (rI => rI.JQ(II, iI, JI, pI)))
+       allocationSize(OO) {
+         if (!OO || "object" !== typeof OO) throw new TypeError("options must be an object.");
+         if (!Number.isInteger(OO.planeIndex) || OO.planeIndex < 0) throw new TypeError("planeIndex must be a non-negative integer.");
+         if (void 0 !== OO.format && !yO.has(OO.format)) throw new TypeError("Invalid format.");
+         if (void 0 !== OO.frameOffset && (!Number.isInteger(OO.frameOffset) || OO.frameOffset < 0)) throw new TypeError("frameOffset must be a non-negative integer.");
+         if (void 0 !== OO.frameCount && (!Number.isInteger(OO.frameCount) || OO.frameCount < 0)) throw new TypeError("frameCount must be a non-negative integer.");
+         if (this._closed) throw new Error("AudioSample is closed.");
+         const DO = OO.format ?? this.format,
+           MO = OO.frameOffset ?? 0;
+         if (MO >= this.numberOfFrames) throw new RangeError("frameOffset out of range");
+         const TO = void 0 !== OO.frameCount ? OO.frameCount : this.numberOfFrames - MO;
+         if (TO > this.numberOfFrames - MO) throw new RangeError("frameCount out of range");
+         const SO = WO(DO),
+           HO = fO(DO);
+         if (HO && OO.planeIndex >= this.numberOfChannels) throw new RangeError("planeIndex out of range");
+         if (!HO && 0 !== OO.planeIndex) throw new RangeError("planeIndex out of range");
+ ... (1 more added lines; see GitHub link above)
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L573-L577` → after: `L7641-L7738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R7641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L7641-L7738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/310.js#L7641-L7738) · [Before (L573-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/310.js#L573-L577)

```diff
-       setShaderPack(II, JI, iI, pI, rI, mI) {
-         return this.callCore(OI, !1, (EI => {
-           var gI, wI;
-           return null !== (gI = null === (wI = EI.IU) || void 0 === wI ? void 0 : wI.call(EI, II, JI, iI, pI, rI, mI)) && void 0 !== gI && gI
-         }))
+       copyTo(OO, DO) {
+         if (!(0, TO.Eb)(OO)) throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
+         if (!DO || "object" !== typeof DO) throw new TypeError("options must be an object.");
+         if (!Number.isInteger(DO.planeIndex) || DO.planeIndex < 0) throw new TypeError("planeIndex must be a non-negative integer.");
+         if (void 0 !== DO.format && !yO.has(DO.format)) throw new TypeError("Invalid format.");
+         if (void 0 !== DO.frameOffset && (!Number.isInteger(DO.frameOffset) || DO.frameOffset < 0)) throw new TypeError("frameOffset must be a non-negative integer.");
+         if (void 0 !== DO.frameCount && (!Number.isInteger(DO.frameCount) || DO.frameCount < 0)) throw new TypeError("frameCount must be a non-negative integer.");
+         if (this._closed) throw new Error("AudioSample is closed.");
+         const {
+           format: MO,
+           frameCount: SO,
+           frameOffset: HO
+         } = DO;
+         let {
+           planeIndex: IO
+         } = DO, uO = this.format;
+ ... (82 more added lines; see GitHub link above)
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L579-L583` → after: `L7740-L7757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R7740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L7740-L7757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/310.js#L7740-L7757) · [Before (L579-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/310.js#L579-L583)

```diff
-       setShaderPackPreset(II, JI) {
-         return this.callCore(OI, !1, (iI => {
-           var pI, rI;
-           return null !== (pI = null === (rI = iI.vF) || void 0 === rI ? void 0 : rI.call(iI, II, JI)) && void 0 !== pI && pI
-         }))
+       clone() {
+         if (this._closed) throw new Error("AudioSample is closed.");
+         if (this._data instanceof iO) {
+           const OO = new YO(this._data);
+           return OO.setTimestamp(this.timestamp), OO
+         }
+         if (dO(this._data)) {
+           const OO = new YO(this._data.clone());
+           return OO.setTimestamp(this.timestamp), OO
+         }
+         return new YO({
+           format: this.format,
+           sampleRate: this.sampleRate,
+           numberOfFrames: this.numberOfFrames,
+           numberOfChannels: this.numberOfChannels,
+           timestamp: this.timestamp,
+ ... (2 more added lines; see GitHub link above)
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L585-L589` → after: `L7759-L7791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R7759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L7759-L7791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/310.js#L7759-L7791) · [Before (L585-L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/310.js#L585-L589)

```diff
-       warmBeforeJoin(II, JI) {
-         JI !== QI.Joined && (0, uI.f)(this.webGpu) || this.callCore(RI, void 0, (iI => {
-           var pI;
-           null === (pI = iI.eII) || void 0 === pI || pI.call(iI, II, JI)
-         }))
+       trim(OO) {
+         let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.numberOfFrames;
+         if (!Number.isInteger(OO) || OO < 0) throw new TypeError("startFrame must be a non-negative integer.");
+         if (!Number.isInteger(DO) || DO < 0) throw new TypeError("endFrame must be a non-negative integer.");
+         if (OO > this.numberOfFrames) throw new RangeError("startFrame out of range.");
+         if (DO > this.numberOfFrames) throw new RangeError("endFrame out of range.");
+         if (DO < OO) throw new RangeError("endFrame must not be less than startFrame.");
+         if (this._closed) throw new Error("AudioSample is closed.");
+         const MO = DO - OO,
+           TO = WO(this.format);
+         let SO;
+         if (fO(this.format)) {
+           const DO = MO * TO;
+           if (SO = new Uint8Array(DO * this.numberOfChannels), MO > 0)
+             for (let TO = 0; TO < this.numberOfChannels; TO++) this.copyTo(SO.subarray(TO * DO, (TO + 1) * DO), {
+               planeIndex: TO,
+ ... (17 more added lines; see GitHub link above)
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L591-L595` → after: `L7793-L7794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R7793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L7793-L7794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/310.js#L7793-L7794) · [Before (L591-L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/310.js#L591-L595)

```diff
-       firstViewTerrainCodes() {
-         return this.callCore(RI, null, (II => {
-           var JI, iI;
-           return null !== (JI = null === (iI = II.lR) || void 0 === iI ? void 0 : iI.call(II)) && void 0 !== JI ? JI : null
-         }))
+       close() {
+         this._closed || (aO?.unregister(this), this._data instanceof iO ? (this._data._referenceCount--, 0 === this._data._referenceCount && this._data.close()) : dO(this._data) ? this._data.close() : this._data = new Uint8Array(0), this._closed = !0)
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L597-L601` → after: `L7796-L7805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R7796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L7796-L7805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/310.js#L7796-L7805) · [Before (L597-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/310.js#L597-L601)

```diff
-       sunShadowWantedTextures() {
-         return this.callCore(YI, null, (II => {
-           var JI, iI;
-           return null !== (JI = null === (iI = II.xJI) || void 0 === iI ? void 0 : iI.call(II)) && void 0 !== JI ? JI : null
-         }))
+       toAudioData() {
+         if (this._closed) throw new Error("AudioSample is closed.");
+         return this._data instanceof iO ? this._createAudioDataFromData() : dO(this._data) ? this._data.timestamp === this.microsecondTimestamp ? this._data.clone() : this._createAudioDataFromData() : new AudioData({
+           format: this.format,
+           sampleRate: this.sampleRate,
+           numberOfFrames: this.numberOfFrames,
+           numberOfChannels: this.numberOfChannels,
+           timestamp: this.microsecondTimestamp,
+           data: this._data.buffer instanceof ArrayBuffer ? this._data.buffer : this._data.slice()
+         })
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L603-L607` → after: `L7807-L7842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R7807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L7807-L7842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/310.js#L7807-L7842) · [Before (L603-L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/310.js#L603-L607)

```diff
-       setSunShadowTexture(II, JI, iI, pI, rI) {
-         this.callCore(YI, void 0, (mI => {
-           var EI;
-           null === (EI = mI.gJI) || void 0 === EI || EI.call(mI, II, JI, iI, pI, rI)
-         }))
+       _createAudioDataFromData() {
+         if (fO(this.format)) {
+           const OO = this.allocationSize({
+               planeIndex: 0,
+               format: this.format
+             }),
+             DO = new ArrayBuffer(OO * this.numberOfChannels);
+           for (let MO = 0; MO < this.numberOfChannels; MO++) this.copyTo(new Uint8Array(DO, MO * OO, OO), {
+             planeIndex: MO,
+             format: this.format
+           });
+           return new AudioData({
+             format: this.format,
+             sampleRate: this.sampleRate,
+             numberOfFrames: this.numberOfFrames,
+             numberOfChannels: this.numberOfChannels,
+ ... (20 more added lines; see GitHub link above)
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L609-L613` → after: `L7844-L7859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R7844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L7844-L7859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/310.js#L7844-L7859) · [Before (L609-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/310.js#L609-L613)

```diff
-       takeSunShadowWarnings() {
-         return this.callCore(YI, [], (II => {
-           var JI, iI;
-           return null !== (JI = null === (iI = II.eJI) || void 0 === iI ? void 0 : iI.call(II)) && void 0 !== JI ? JI : []
-         }))
+       toAudioBuffer() {
+         if (this._closed) throw new Error("AudioSample is closed.");
+         const OO = new AudioBuffer({
+             numberOfChannels: this.numberOfChannels,
+             length: this.numberOfFrames,
+             sampleRate: this.sampleRate
+           }),
+           DO = new Float32Array(this.allocationSize({
+             planeIndex: 0,
+             format: "f32-planar"
+           }) / 4);
+         for (let MO = 0; MO < this.numberOfChannels; MO++) this.copyTo(DO, {
+           planeIndex: MO,
+           format: "f32-planar"
+         }), OO.copyToChannel(DO, MO);
+         return OO
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L615-L619` → after: `L7861-L7865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R7861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L7861-L7865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/310.js#L7861-L7865) · [Before (L615-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/310.js#L615-L619)

```diff
-       sunShadowsHeld() {
-         return this.callCore(YI, null, (II => {
-           var JI, iI;
-           return null !== (JI = null === (iI = II.kJI) || void 0 === iI ? void 0 : iI.call(II)) && void 0 !== JI ? JI : null
-         }))
+       setTimestamp(OO) {
+         if (!Number.isFinite(OO)) throw new TypeError("newTimestamp must be a number.");
+         this.timestamp = OO
+       } [Symbol.dispose]() {
+         this.close()
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L621-L625` → after: `L7867-L7887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R7867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L7867-L7887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/310.js#L7867-L7887) · [Before (L621-L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/310.js#L621-L625)

```diff
-       shaderPackSpotFrames() {
-         return this.callCore(HI, null, (II => {
-           var JI, iI;
-           return null !== (JI = null === (iI = II.MJI) || void 0 === iI ? void 0 : iI.call(II)) && void 0 !== JI ? JI : null
-         }))
+       static * _fromAudioBuffer(OO, DO) {
+         if (!(OO instanceof AudioBuffer)) throw new TypeError("audioBuffer must be an AudioBuffer.");
+         const MO = OO.numberOfChannels,
+           TO = OO.sampleRate,
+           SO = OO.length,
+           HO = Math.floor(24e4 / MO);
+         let IO = 0,
+           uO = SO;
+         for (; uO > 0;) {
+           const SO = Math.min(HO, uO),
+             kO = new Float32Array(MO * SO);
+           for (let DO = 0; DO < MO; DO++) OO.copyFromChannel(kO.subarray(DO * SO, (DO + 1) * SO), DO, IO);
+           yield new YO({
+             format: "f32-planar",
+             sampleRate: TO,
+             numberOfFrames: SO,
+ ... (5 more added lines; see GitHub link above)
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L627-L632` → after: `L7889-L7910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R7889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L7889-L7910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/310.js#L7889-L7910) · [Before (L627-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/310.js#L627-L632)

```diff
-       callCore(II, JI, iI) {
-         if (this.stopped) return JI;
-         try {
-           return iI(this.core)
-         } catch (pI) {
-           return this.crash(II, pI), JI
+       static fromAudioBuffer(OO, DO) {
+         if (!(OO instanceof AudioBuffer)) throw new TypeError("audioBuffer must be an AudioBuffer.");
+         const MO = OO.numberOfChannels,
+           TO = OO.sampleRate,
+           SO = OO.length,
+           HO = Math.floor(24e4 / MO);
+         let IO = 0,
+           uO = SO;
+         const kO = [];
+         for (; uO > 0;) {
+           const SO = Math.min(HO, uO),
+             aO = new Float32Array(MO * SO);
+           for (let DO = 0; DO < MO; DO++) OO.copyFromChannel(aO.subarray(DO * SO, (DO + 1) * SO), DO, IO);
+           const QO = new YO({
+             format: "f32-planar",
+             sampleRate: TO,
+ ... (6 more added lines; see GitHub link above)
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L635-L676` → after: `L7914-L8004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R7914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L7914-L8004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/310.js#L7914-L8004) · [Before (L635-L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/310.js#L635-L676)

```diff
-       readEvents(II) {
-         this.netOffsets.length = 0;
-         const JI = this.headerView(),
-           iI = JI[pI.hb.EventsPtr],
-           rI = JI[pI.hb.EventsLen];
-         if (this.envEvents.length = 0, this.graceEvents.length = 0, 0 === rI) return TI;
-         const mI = [],
-           EI = this.memory().buffer;
-         if (iI % 4 !== 0 || iI + rI > EI.byteLength) return this.crash(SI, `events of ${rI} bytes at ${iI} outside ${EI.byteLength} bytes of memory`), TI;
-         const gI = new DataView(EI, iI, rI),
-           wI = this.rings.net,
-           MI = (JI, iI) => JI + iI <= II ? wI.copyWritten(JI, iI) : null;
-         let uI = 0;
-         for (; uI < rI;) {
-           const II = uI + pI.O,
-             JI = II <= rI ? gI.getUint32(uI, !0) : -1,
- ... (26 more removed lines; see GitHub link above)
+     }
+     const WO = OO => {
+         switch (OO) {
+           case "u8":
+           case "u8-planar":
+             return 1;
+           case "s16":
+           case "s16-planar":
+             return 2;
+           case "s32":
+           case "s32-planar":
+           case "f32":
+           case "f32-planar":
+             return 4;
+           default:
+             throw new Error("Unknown AudioSampleFormat")
+ ... (75 more added lines; see GitHub link above)
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L678-L736` → after: `L8006-L8034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R8006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L8006-L8034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/310.js#L8006-L8034) · [Before (L678-L736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/310.js#L678-L736)

```diff
-             null === (xI = (kI = this.handlers).onCoreErrors) || void 0 === xI || xI.call(kI, JI, NI(1 + 2 * II))
-           } else if (FI === pI.Q.RenderReload) {
-             var eI, PI;
-             if (wI !== pI.jd.BYTES) return this.crash(SI, `RenderReload at ${uI} of ${wI} bytes`), TI;
-             null === (eI = (PI = this.handlers).onRenderReload) || void 0 === eI || eI.call(PI, NI(0), NI(1), NI(2))
-           } else if (FI === pI.Q.JoinPreloadEnded) {
-             var DI, LI;
-             if (wI !== pI.Cb.BYTES) return this.crash(SI, `JoinPreloadEnded at ${uI} of ${wI} bytes`), TI;
-             null === (DI = (LI = this.handlers).onJoinPreloadEnded) || void 0 === DI || DI.call(LI, {
-               chunks: NI(pI.Cb.CHUNKS),
-               bytes: NI(pI.Cb.BYTES_HELD),
-               asked: NI(pI.Cb.ASKED),
-               replaced: NI(pI.Cb.REPLACED),
-               dropped: NI(pI.Cb.DROPPED)
-             })
-           } else if (FI === pI.Q.Images) {
- ... (43 more removed lines; see GitHub link above)
+             for (let OO = 0; OO < kO; OO++) {
+               QO(DO, OO * gO, aO(HO, OO * LO))
+             }
+           } else {
+             const SO = new ArrayBuffer(kO * HO * LO),
+               zO = (0, TO.Ad)(SO);
+             OO.copyTo(SO, {
+               planeIndex: 0,
+               frameOffset: uO,
+               frameCount: kO,
+               format: MO
+             });
+             for (let OO = 0; OO < kO; OO++) {
+               QO(DO, OO * gO, aO(zO, (OO * HO + IO) * LO))
+             }
+           }
+ ... (13 more added lines; see GitHub link above)
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L738` → after: `L8036-L8049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R8036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L8036-L8049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/310.js#L8036-L8049) · [Before (L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/310.js#L738)

```diff
-           uI = II + (0, pI.De)(wI)
+         } else {
+           const SO = new ArrayBuffer(kO * HO * LO),
+             IO = (0, TO.Ad)(SO);
+           OO.copyTo(SO, {
+             planeIndex: 0,
+             frameOffset: uO,
+             frameCount: kO,
+             format: MO
+           });
+           for (let OO = 0; OO < kO; OO++)
+             for (let MO = 0; MO < HO; MO++) {
+               const TO = OO * HO + MO;
+               QO(DO, TO * gO, aO(IO, TO * LO))
+             }
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L740` → after: `L8051-L8068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R8051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L8051-L8068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/310.js#L8051-L8068) · [Before (L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/310.js#L740)

```diff
-         return mI
+       },
+       rO = (OO, DO) => {
+         const MO = OO.allocationSize({
+             format: DO,
+             planeIndex: 0
+           }),
+           TO = new ArrayBuffer(MO);
+         return OO.copyTo(TO, {
+           format: DO,
+           planeIndex: 0
+         }), new YO({
+           data: TO,
+           format: DO,
+           numberOfChannels: OO.numberOfChannels,
+           sampleRate: OO.sampleRate,
+           timestamp: OO.timestamp,
+ ... (2 more added lines; see GitHub link above)
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L742-L749` → after: `L8070-L8116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R8070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L8070-L8116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/310.js#L8070-L8116) · [Before (L742-L749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/310.js#L742-L749)

```diff
-       takeSends(II) {
-         this.atSendsStop = !0;
-         try {
-           II()
-         } catch (JI) {
-           this.crashOn(VI, JI)
-         } finally {
-           this.atSendsStop = !1
+   },
+   42673: (OO, DO, MO) => {
+     MO.d(DO, {
+       d: () => IO,
+       f: () => aO,
+       g: () => HO,
+       h: () => kO
+     });
+     const TO = /(?:(.+?)\n)?((?:\d{2}:)?\d{2}:\d{2}.\d{3})\s+-->\s+((?:\d{2}:)?\d{2}:\d{2}.\d{3})/g,
+       SO = /^WEBVTT(.|\n)*?\n{2}/,
+       HO = /<(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})>/g;
+     class IO {
+       constructor(OO) {
+         this.preambleText = null, this.preambleEmitted = !1, this.options = OO
+       }
+       parse(OO) {
+ ... (31 more added lines; see GitHub link above)
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L753-L757` → after: `L8119-L8131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R8119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L8119-L8131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/310.js#L8119-L8131) · [Before (L753-L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/310.js#L753-L757)

```diff
-       forEachNetOut(II) {
-         this.forEachOut(KI, "net-out", pI.hb.NetOutPtr, pI.hb.NetOutLen, pI.cc, 0, ((JI, iI, rI, mI) => {
-           const EI = (0, pI.te)(iI);
-           EI === pI.ec.Frame ? II((0, pI.re)(iI), rI) : this.crash(KI, `net-out record at ${mI} is kind ${EI}, not a frame`)
-         }))
+     }
+     const uO = /(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})/,
+       kO = OO => {
+         const DO = uO.exec(OO);
+         if (!DO) throw new Error("Expected match.");
+         return 36e5 * Number(DO[1] || "0") + 6e4 * Number(DO[2]) + 1e3 * Number(DO[3]) + Number(DO[4])
+       },
+       aO = OO => {
+         const DO = Math.floor(OO / 36e5),
+           MO = Math.floor(OO % 36e5 / 6e4),
+           TO = Math.floor(OO % 6e4 / 1e3),
+           SO = OO % 1e3;
+         return DO.toString().padStart(2, "0") + ":" + MO.toString().padStart(2, "0") + ":" + TO.toString().padStart(2, "0") + "." + SO.toString().padStart(3, "0")
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L759-L764` → after: `L8133-L8147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R8133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L8133-L8147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/310.js#L8133-L8147) · [Before (L759-L764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/310.js#L759-L764)

```diff
-       forEachWorkerOut(II) {
-         this.forEachOut(yI, "worker-out", pI.hb.WorkerOutPtr, pI.hb.WorkerOutLen, pI.Pd, 4, ((JI, iI, rI, mI) => {
-           const EI = 255 & JI,
-             gI = EI === pI.de.Init ? this.initOf(rI, mI) : rI;
-           null !== gI && II(EI, JI >>> 8 & 16777215, gI)
-         }))
+   },
+   42684: (OO, DO, MO) => {
+     var TO;
+     MO.d(DO, {
+       d: () => aO,
+       f: () => QO,
+       j: () => gO,
+       n: () => IO
+     });
+     var SO = MO(42689),
+       HO = MO(42614);
+     "undefined" !== typeof(TO || (TO = MO.t(SO, 2))) && (TO || (TO = MO.t(SO, 2)));
+     class IO extends HO.m {
+       constructor() {
+         super(...arguments), this._writerAcquired = !1, this._monotonicity = null, this.onwrite = null
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L766-L807` → after: `L8149-L8189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R8149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L8149-L8189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/310.js#L8149-L8189) · [Before (L766-L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/310.js#L766-L807)

```diff
-       initOf(II, JI) {
-         const iI = this.memory().buffer;
-         if (II.byteLength !== pI.lb) return this.crash(yI, `worker-out Init record at ${JI} is ${II.byteLength} bytes, not a view`), null;
-         const rI = new DataView(II.buffer, II.byteOffset, pI.lb),
-           mI = rI.getUint32(0, !0),
-           EI = rI.getUint32(4, !0);
-         return mI + EI > iI.byteLength ? (this.crash(yI, `worker-out Init record at ${JI} names ${EI} bytes at ${mI} outside ${iI.byteLength} bytes of memory`), null) : new Uint8Array(iI, mI, EI)
-       }
-       forEachOut(II, JI, iI, rI, mI, EI, gI) {
-         if (!this.headerReadable()) return;
-         const wI = this.headerView(),
-           MI = wI[iI],
-           uI = wI[rI];
-         if (0 === uI) return;
-         const xI = this.memory().buffer;
-         if (MI % 4 !== 0 || MI + uI > xI.byteLength) return void this.crash(II, `${JI} of ${uI} bytes at ${MI} outside ${xI.byteLength} bytes of memory`);
- ... (26 more removed lines; see GitHub link above)
+       _setMonotonicity(OO) {
+         !1 !== this._monotonicity && (this._monotonicity = OO)
+       }
+       _dispatchWrite(OO, DO) {
+         this.onwrite?.(OO, DO), this._emit("write", {
+           start: OO,
+           end: DO
+         })
+       }
+       slice(OO) {
+         if (!Number.isInteger(OO) || OO < 0) throw new TypeError("offset must be a non-negative integer.");
+         return new LO(this, OO)
+       }
+     }
+     const uO = 65536,
+       kO = 2 ** 32;
+ ... (25 more added lines; see GitHub link above)
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L810-L811` → after: `L8192-L8194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R8192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L8192-L8194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/310.js#L8192-L8194) · [Before (L810-L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/310.js#L810-L811)

```diff
-       crashOn(II, JI) {
-         JI instanceof rI.d ? this.crash(SI, JI.message) : this.crash(II, JI)
+       _start() {}
+       _write(OO, DO) {
+         this._ensureSize(DO + OO.byteLength), this._bytes.set(OO, DO), this._maxPos = Math.max(this._maxPos, DO + OO.byteLength), this._dispatchWrite(DO, DO + OO.byteLength)
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L813-L814` → after: `L8196-L8198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R8196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L8196-L8198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/310.js#L8196-L8198) · [Before (L813-L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/310.js#L813-L814)

```diff
-       retire() {
-         this.stopped = !0
+       async _flush() {}
+       async _finalize() {
+         this.buffer = this._buffer.slice(0, this._maxPos), this._options.onFinalize && await this._options.onFinalize(this.buffer), this._emit("finalized")
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L816-L821` → after: `L8200-L8202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R8200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L8200-L8202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/310.js#L8200-L8202) · [Before (L816-L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/310.js#L816-L821)

```diff
-       crash(II, JI) {
-         this.stopped || (this.stopped = !0, this.handlers.onCrash({
-           site: II,
-           error: JI,
-           header: this.lastHeader
-         }))
+       async _close() {}
+       _getSlice(OO, DO) {
+         return this._bytes.slice(OO, DO)
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L823-L824` → after: `L8204-L8208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R8204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L8204-L8208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/310.js#L8204-L8208) · [Before (L823-L824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/310.js#L823-L824)

```diff
-       headerWord(II) {
-         return this.headerReadable() ? this.headerView()[II] : 0
+     }
+     class QO extends IO {
+       _start() {}
+       _write(OO, DO) {
+         this._dispatchWrite(DO, DO + OO.byteLength)
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L826-L827` → after: `L8210-L8212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R8210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L8210-L8212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/310.js#L8210-L8212) · [Before (L826-L827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/310.js#L826-L827)

```diff
-       headerReadable() {
-         return !this.stopped && (null !== this.lastHeader || this.atSendsStop)
+       async _flush() {}
+       async _finalize() {
+         this._emit("finalized")
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L829-L831` → after: `L8214-L8218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R8214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L8214-L8218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/310.js#L8214-L8218) · [Before (L829-L831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/310.js#L829-L831)

```diff
-       readLoadCounts(II) {
-         const JI = this.loadCountWords();
-         return null !== JI && (II.chunksReceived = JI[pI.Qb.ChunksReceived], II.chunksCancelled = this.headerView()[pI.hb.ChunksCancelled], II.chunksStored = JI[pI.Qb.ChunksStored], II.jobsSent = JI[pI.Qb.JobsSent], II.jobsDone = JI[pI.Qb.JobsDone], II.jobsInFlight = JI[pI.Qb.Job … [truncated]
+       async _close() {}
+     }
+     class LO extends IO {
+       constructor(OO, DO) {
+         super(), this._baseTarget = OO, this._offset = DO
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L833-L836` → after: `L8220-L8222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R8220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L8220-L8222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/310.js#L8220-L8222) · [Before (L833-L836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/310.js#L833-L836)

```diff
-       readViewQueuedPrograms() {
-         var II, JI;
-         const iI = null !== (II = null === (JI = this.loadCountWords()) || void 0 === JI ? void 0 : JI[pI.Qb.ViewQueuedPrograms]) && void 0 !== II ? II : 0;
-         return 0 === iI ? null : iI - 1
+       _start() {}
+       _write(OO, DO) {
+         this._baseTarget._write(OO, this._offset + DO), this._dispatchWrite(DO, DO + OO.byteLength)
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L838-L840` → after: `L8224-L8225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R8224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L8224-L8225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/310.js#L8224-L8225) · [Before (L838-L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/310.js#L838-L840)

```diff
-       readFirstViewWait(II, JI) {
-         const iI = this.loadCountWords();
-         return null === iI ? null : [iI[pI.Qb.FirstViewLinkMs], iI[pI.Qb.FirstViewTerrainMs], iI[pI.Qb.FirstViewHeldMs], iI[pI.Qb.FirstViewOtherMs], iI[pI.Qb.FirstViewGaps], iI[pI.Qb.FirstViewGapMs], II, JI]
+       _flush() {
+         return this._baseTarget._flush()
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L842-L847` → after: `L8227-L8228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R8227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L8227-L8228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/310.js#L8227-L8228) · [Before (L842-L847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/310.js#L842-L847)

```diff
-       loadCountWords() {
-         if (this.stopped || null === this.lastHeader) return null;
-         const II = this.core.zk();
-         if (0 === II) return null;
-         const JI = this.memory().buffer;
-         return JI !== this.loadCountsBuffer && (this.loadCountsBuffer = JI, this.loadCounts = new Uint32Array(JI, II, pI.Gb)), this.loadCounts
+       async _finalize() {
+         this._emit("finalized")
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L849-L851` → after: `L8230-L8232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R8230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L8230-L8232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/310.js#L8230-L8232) · [Before (L849-L851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/310.js#L849-L851)

```diff
-       headerView() {
-         const II = this.memory().buffer;
-         return II !== this.headerBuffer && (this.headerBuffer = II, this.header = new Uint32Array(II, this.core.FD(), pI.db)), this.header
+       async _close() {}
+       _setMonotonicity(OO) {
+         super._setMonotonicity(OO), this._baseTarget._setMonotonicity(OO)
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L854-L870` → after: `L8235-L8238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R8235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L8235-L8238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/310.js#L8235-L8238) · [Before (L854-L870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/310.js#L854-L870)

```diff
-   },
-   41913: (II, JI, iI) => {
-     iI.d(JI, {
-       e: () => EI,
-       f: () => mI
-     });
-     var pI = iI(7672);
-     let rI = null;
- 
-     function mI(II) {
-       rI = {
-         scanned: !1
-       };
-       try {
-         return II()
-       } finally {
- ... (1 more removed lines; see GitHub link above)
+     class gO {
+       constructor(OO, DO) {
+         if (this.rootPath = OO, this.getTarget = DO, "string" !== typeof OO) throw new TypeError("rootPath must be a string.");
+         if ("function" !== typeof DO) throw new TypeError("getTarget must be a function.")
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L881` → after: `L8242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R8242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L8242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/310.js#L8242) · [Before (L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/310.js#L881)

```diff
-   42033: (II, JI, iI) => {
+   42664: (OO, DO, MO) => {
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L883` → after: `L8244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R8244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L8244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/310.js#L8244) · [Before (L883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/310.js#L883)

```diff
-       d: () => pI
+       c: () => TO
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L885-L889` → after: `L8246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R8246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L8246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/310.js#L8246) · [Before (L885-L889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/310.js#L885-L889)

```diff
-     const pI = {
-       webgpu: "rust_webgpu",
-       webgl: "rust_webgl2",
-       webgl1: "rust_webgl1"
-     }
+     const TO = "Mediabunny v1.61.3"
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L891` → after: `L8248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R8248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L8248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/310.js#L8248) · [Before (L891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/310.js#L891)

```diff
-   41977: (II, JI, iI) => {
+   42681: (OO, DO, MO) => {
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L893-L895` → after: `L8250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R8250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L8250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/310.js#L8250) · [Before (L893-L895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/310.js#L893-L895)

```diff
-       d: () => wI,
-       f: () => mI,
-       g: () => EI
+       c: () => SO
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L897-L907` → after: `L8252-L8281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R8252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L8252-L8281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/310.js#L8252-L8281) · [Before (L897-L907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/310.js#L897-L907)

```diff
-     var pI = iI(5819),
-       rI = iI(5817);
- 
-     function mI(II, JI) {
-       if (void 0 === II.builtIn) return function(II, JI) {
-         const iI = II.filter((II => (0, pI.s)([II], JI))),
-           rI = II => iI.some((JI => JI[II]));
-         return {
-           sceneDepth: rI("sceneDepth"),
-           sunShadow: rI("sunShadow"),
-           airShadow: rI("airShadow")
+     var TO = MO(42614);
+     class SO {
+       constructor(OO, DO) {
+         if (this.finalized = !1, this.started = !1, this.pos = 0, this.trackedWrites = null, this.trackedStart = -1, this.trackedEnd = -1, OO._writerAcquired) throw new Error("Can't have multiple Writers for the same Target.");
+         this.target = OO, OO._setMonotonicity(DO), OO._writerAcquired = !0
+       }
+       start() {
+         (0, TO.Q)(!this.started), this.target._start(), this.started = !0
+       }
+       write(OO) {
+         (0, TO.Q)(this.started && !this.finalized), this.maybeTrackWrites(OO), this.target._write(OO, this.pos), this.pos += OO.byteLength
+       }
+       seek(OO) {
+         this.pos = OO
+       }
+       getPos() {
+ ... (14 more added lines; see GitHub link above)
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L909-L913` → after: `L8283-L8290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R8283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L8283-L8290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/310.js#L8283-L8290) · [Before (L909-L913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/310.js#L909-L913)

```diff
-       }(II.variants, JI);
-       return {
-         sceneDepth: (0, rI.n)(JI) && rI.e[II.builtIn].sceneDepth,
-         sunShadow: !1,
-         airShadow: !1
+         const MO = DO + OO.byteLength - this.trackedStart;
+         let TO = this.trackedWrites.byteLength;
+         for (; TO < MO;) TO *= 2;
+         if (TO !== this.trackedWrites.byteLength) {
+           const OO = new Uint8Array(TO);
+           OO.set(this.trackedWrites, 0), this.trackedWrites = OO
+         }
+         this.trackedWrites.set(OO, DO - this.trackedStart), this.trackedEnd = Math.max(this.trackedEnd, DO + OO.byteLength)
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L915-L955` → after: `L8292-L8293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R8292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L8292-L8293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/310.js#L8292-L8293) · [Before (L915-L955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/310.js#L915-L955)

```diff
-     }
- 
-     function EI(II, JI) {
-       return JI && function(II) {
-         return gI.test(II)
-       }(II) ? `${II}_spot` : II
-     }
-     const gI = new RegExp(`^(${["builtin","builtin_plantless"].join("|")})_levers\\d+$`);
- 
-     function wI(II) {
-       if (void 0 === II.builtIn) return "compiled";
-       const JI = II.plantless ? "builtin_plantless" : "builtin",
-         iI = (0, rI.k)(II.builtIn);
-       return 0 === iI ? JI : `${JI}_levers${iI}`
-     }
-   },
- ... (25 more removed lines; see GitHub link above)
+       startTrackingWrites() {
+         this.trackedWrites = new Uint8Array(1024), this.trackedStart = this.getPos(), this.trackedEnd = this.trackedStart
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L957-L970` → after: `L8295-L8302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R8295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L8295-L8302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/310.js#L8295-L8302) · [Before (L957-L970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/310.js#L957-L970)

```diff
-     }
-     const wI = 500;
- 
-     function MI(II) {
-       let JI = "[object Object]";
-       try {
-         JI = String(II)
-       } catch {}
-       if ("[object Object]" !== JI) return JI;
-       try {
-         var iI, pI;
-         return null !== (iI = null === (pI = JSON.stringify(II)) || void 0 === pI ? void 0 : pI.slice(0, wI)) && void 0 !== iI ? iI : JI
-       } catch {
-         return JI
+       stopTrackingWrites() {
+         if (!this.trackedWrites) throw new Error("Internal error: Can't get tracked writes since nothing was tracked.");
+         const OO = {
+           data: this.trackedWrites.subarray(0, this.trackedEnd - this.trackedStart),
+           start: this.trackedStart,
+           end: this.trackedEnd
+         };
+         return this.trackedWrites = null, OO
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/311.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/311.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/311.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/311.js#L4)

```diff
-   41596: (II, JI, iI) => {
+   45753: (OO, DO, MO) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L6-L10` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/311.js#L6) · [Before (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/311.js#L6-L10)

```diff
-       ITEM_FILES_WITHOUT_SPRITE: () => gI,
-       ITEM_SPRITES: () => mI,
-       ITEM_SPRITES_WITHOUT_FILE: () => EI,
-       ITEM_SPRITE_RUNS: () => rI,
-       MAX_SPRITE_ITEM_ID: () => pI
+       default: () => HO
```
