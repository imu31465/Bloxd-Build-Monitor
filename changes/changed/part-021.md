# Changed — Bundle Modifications Report (Part 021 / 094)

- **Updated at**: `2026-12-24T01:25 JST`
- **Part**: `21 / 94` (**314** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 020](part-020.md) · [Part 022 →](part-022.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/147.js` (72s1ex.6adffc56 → teh2lt.de3f7299 · continued)

- **File**: `bundles/bloxd.io/chunks/js/147.js` (49 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05)

#### 39. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L1851-L1877` → after: `L498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/147.js#L498) · [Before (L1851-L1877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/147.js#L1851-L1877)

```diff
-   7897: (II, LI, eI) => {
-     eI.d(LI, {
-       e: () => KI,
-       h: () => aI
-     });
-     var AI = eI(1451),
-       XI = eI(1905);
-     async function aI(II, LI) {
-       try {
-         return await XI.b.getGame(II, LI, !0)
-       } catch (eI) {
-         if ((0, XI.c)(eI)) throw eI;
-         return console.error("Failed to get game, asking again", eI), await XI.b.getGame(II, LI, !0)
-       }
-     }
-     async function KI(II) {
- ... (11 more removed lines; see GitHub link above)
+   10038: (VV, GV, FV) => {
```

#### 40. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L1879-L1881` → after: `L500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/147.js#L500) · [Before (L1879-L1881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/147.js#L1879-L1881)

```diff
-       b: () => SI,
-       f: () => fI,
-       h: () => GI
+       d: () => KV
```

#### 41. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L1883-L1928` → after: `L502-L505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L502-L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/147.js#L502-L505) · [Before (L1883-L1928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/147.js#L1883-L1928)

```diff
-     var AI = eI(73),
-       XI = eI(1905),
-       aI = eI(1438),
-       KI = eI(1367);
- 
-     function SI() {
-       let II = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
-       const {
-         userContext: LI
-       } = (0, KI.d)(), [eI, aI] = (0, AI.useState)((() => ({
-         loading: II && LI.isLoggedIn(),
-         eligibility: null
-       })));
-       if ((0, AI.useEffect)((() => {
-           if (!II || !LI.isLoggedIn()) return void aI({
-             loading: !1,
- ... (30 more removed lines; see GitHub link above)
+     var kV = FV(76),
+       iV = FV(2054),
+       lV = FV(2645),
+       fV = FV(1422);
```

#### 42. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L1931-L1938` → after: `L508-L513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L508-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/147.js#L508-L513) · [Before (L1931-L1938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/147.js#L1931-L1938)

```diff
-       const {
-         t: II,
-         selectedLanguage: LI
-       } = (0, aI.C)();
-       return (eI, AI) => II(eI, {
-         date: (0, aI.c)(LI.code, eI, AI, {
-           dateStyle: "medium",
-           timeStyle: "short"
+       const VV = (0, iV.o)();
+       (0, kV.useEffect)((() => {
+         lV.gameBridge.send("leaveGame", {
+           reloadPath: null
+         }), fV.f.close({
+           gameState: "landingPage"
```

#### 43. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L1940-L1957` → after: `L515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/147.js#L515) · [Before (L1940-L1957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/147.js#L1940-L1957)

```diff
-       })
-     }
- 
-     function GI() {
-       const {
-         t: II,
-         selectedLanguage: LI
-       } = (0, aI.C)();
-       return eI => {
-         const AI = "worldBuilder:publishSuspended";
-         return II(AI, {
-           date: (0, aI.c)(LI.code, AI, eI, {
-             dateStyle: "medium",
-             timeStyle: "short",
-             timeZone: "UTC"
-           })
- ... (2 more removed lines; see GitHub link above)
+       }), [VV.key])
```

#### 44. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L1960` → after: `L518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/147.js#L518) · [Before (L1960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/147.js#L1960)

```diff
-   7946: (II, LI, eI) => {
+   10036: (VV, GV, FV) => {
```

#### 45. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L1962-L2112` → after: `L520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/147.js#L520) · [Before (L1962-L2112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/147.js#L1962-L2112)

```diff
-       b: () => pI
-     });
-     var AI = eI(73),
-       XI = eI(139),
-       aI = eI(733),
-       KI = eI(707),
-       SI = eI(3838),
-       fI = eI(1957),
-       GI = eI(26),
-       uI = eI(2532),
-       yI = eI(1905),
-       TI = eI(3015),
-       HI = eI(1736),
-       vI = eI(2120),
-       cI = eI(1367),
-       JI = eI(1921),
- ... (135 more removed lines; see GitHub link above)
+       e: () => yV
```

#### 46. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L2114-L2118` → after: `L522-L526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L522-L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/147.js#L522-L526) · [Before (L2114-L2118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/147.js#L2114-L2118)

```diff
-     var AI = eI(73),
-       XI = eI(1309),
-       aI = eI.n(XI),
-       KI = eI(6877),
-       SI = eI(1336);
+     var kV = FV(797),
+       iV = FV(2043),
+       lV = FV(7053),
+       fV = FV(10038),
+       KV = FV(1472);
```

#### 47. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L2120-L2127` → after: `L528-L530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L528-L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/147.js#L528-L530) · [Before (L2120-L2127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/147.js#L2120-L2127)

```diff
-     function fI(II) {
-       let {
-         children: LI,
-         className: eI,
-         padDefaultFocus: XI = !1,
-         onScrolledToEnd: fI
-       } = II;
-       const GI = (0, AI.useRef)(null),
+     function yV() {
+       let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
+       const GV = (0, iV.useNavigatePreserveSearch)(),
```

#### 48. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L2129-L2142` → after: `L532-L541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L532-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/147.js#L532-L541) · [Before (L2129-L2142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/147.js#L2129-L2142)

```diff
-           after: uI
-         } = (0, KI.g)(GI, "y");
-       return (0, AI.useEffect)((() => {
-         uI || null === fI || void 0 === fI || fI()
-       }), [uI, fI]), (0, SI.jsx)("div", {
-         ref: GI,
-         className: aI()("ScrollToEndText", eI, {
-           ScrollToEndTextMoreBelow: uI
-         }),
-         tabIndex: 0,
-         "data-pad-focusable": !0,
-         "data-pad-default-focus": XI || void 0,
-         children: LI
-       })
+           userContext: FV
+         } = (0, KV.e)();
+       (0, fV.d)();
+       const yV = () => {
+         const lV = (0, iV.getPreviousLocation)();
+         null !== VV ? GV(lV === VV ? -1 : VV) : null === lV || lV.startsWith("/play") ? GV((0, kV.h)({
+           name: FV.getPlayerName()
+         })) : GV(-1)
+       };
+       return (0, lV.e)(yV), yV
```

#### 49. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L2144-L2145` → after: `L543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/147.js#L543) · [Before (L2144-L2145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/147.js#L2144-L2145)

```diff
-   },
-   7831: () => {}
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/148.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/148.js` (32 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162)

#### 1. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/148.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/148.js#L2)

```diff
- export const ids = [148];
+ export const ids = [148, 277];
```

#### 2. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/148.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/148.js#L4)

```diff
-   38799: (II, LI, eI) => {
+   42647: (VV, GV, FV) => {
```

#### 3. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L6` → after: `L6-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/148.js#L6-L10) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/148.js#L6)

```diff
-       c: () => fI
+       b: () => YV,
+       f: () => qV,
+       g: () => tV,
+       k: () => gV,
+       o: () => OV
```

#### 4. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L8-L12` → after: `L12-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L12-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/148.js#L12-L146) · [Before (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/148.js#L8-L12)

```diff
-     var AI = eI(1309),
-       XI = eI.n(AI),
-       aI = eI(73),
-       KI = eI(6877),
-       SI = eI(1336);
+     var kV = FV(76),
+       iV = FV(89),
+       lV = FV(4056),
+       fV = FV(42242),
+       KV = FV(12934),
+       yV = FV(2645),
+       IV = FV(5006),
+       dV = FV(1754),
+       XV = FV(21),
+       MV = FV(481),
+       LV = FV(1428),
+       jV = FV(1966),
+       RV = FV(12943),
+       eV = (FV(42217), FV(1444));
+     const gV = Object.entries(lV.g),
+       YV = 3e4;
+ ... (119 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L16-L17` → after: `L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/148.js#L150) · [Before (L16-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/148.js#L16-L17)

```diff
-         locked: LI,
-         children: eI
+         index: GV
```

#### 6. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L19-L29` → after: `L152-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L152-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/148.js#L152-L171) · [Before (L19-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/148.js#L19-L29)

```diff
-       const AI = (0, aI.useRef)(null),
-         fI = (0, KI.g)(AI, "y");
-       return (0, SI.jsx)("div", {
-         ref: AI,
-         className: XI()("CreateCustomLobbyBody", {
-           CreateCustomLobbyBodyMoreAbove: fI.before,
-           CreateCustomLobbyBodyMoreBelow: fI.after
-         }),
-         "data-pad-ignore": LI || void 0,
-         children: eI
-       })
+       const FV = gV[GV];
+       if (void 0 === FV) return null;
+       const [, kV] = FV;
+       return (0, iV.createPortal)((0, eV.jsx)("div", {
+         className: "ChatMessages ChatEffectPrewarm",
+         "aria-hidden": !0,
+         children: (0, eV.jsxs)("div", {
+           className: "MessageWrapper ChatMsgSelectWrapper Still",
+           children: [(0, eV.jsx)(kV, {
+             className: "ChatMessageBackground",
+             simple: !0
+           }), (0, eV.jsx)("div", {
+             className: "TextFromServer",
+             children: (0, eV.jsx)("div", {
+               className: "IndividualText",
+               children: "Bloxd: gg"
+ ... (4 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L32-L49` → after: `L174-L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L174-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/148.js#L174-L199) · [Before (L32-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/148.js#L32-L49)

```diff
-   42021: (II, LI, eI) => {
-     eI.r(LI), eI.d(LI, {
-       showFirstWorldSetupV2Popup: () => JI
-     });
-     eI(7831), eI(38784);
-     var AI = eI(6925),
-       XI = eI(73),
-       aI = eI(3015),
-       KI = eI(1438),
-       SI = eI(1736),
-       fI = eI(38799),
-       GI = eI(7835),
-       uI = eI(1853),
-       yI = eI(1559),
-       TI = eI(2940),
-       HI = eI(38790),
- ... (2 more removed lines; see GitHub link above)
+   42367: (VV, GV, FV) => {
+     FV.d(GV, {
+       e: () => eV,
+       f: () => YV,
+       i: () => LV,
+       m: () => oV,
+       o: () => MV,
+       q: () => wV,
+       t: () => gV
+     });
+     var kV = FV(39246),
+       iV = FV(4327),
+       lV = FV(4334),
+       fV = FV(12809),
+       KV = FV(1966),
+       yV = FV(6679),
+ ... (10 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L52-L64` → after: `L202-L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L202-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/148.js#L202-L233) · [Before (L52-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/148.js#L52-L64)

```diff
-       const LI = {
-         requested: !1,
-         closed: !1
-       };
-       SI.NotificationProvider.showCustomPopup({
-         body: eI => (0, cI.jsx)(BI, {
-           flow: LI,
-           close: eI,
-           ...II
-         }),
-         middleScreenPopupClassName: "CreateCustomLobbyPopup",
-         onClose: () => {
-           LI.closed = !0, LI.requested || (0, vI.k)("none")
+       var GV;
+       let {
+         show: FV
+       } = VV;
+       (0, KV.f)(iV.d, (0, iV.A)());
+       const yV = null === (GV = (0, iV.A)()) || void 0 === GV ? void 0 : GV.menu;
+       return (0, IV.useEffect)((() => {
+         var VV;
+         FV || (null === yV || void 0 === yV || null === (VV = yV.onClose) || void 0 === VV || VV.call(yV), (0, lV.p)())
+       }), [FV, yV]), (0, IV.useEffect)((() => FV ? (0, fV.h)(lV.w, lV.i) : void 0), [FV]), (0, XV.jsx)(kV.b, {
+         showing: FV,
+         globallyUniqueKey: "clientGameMenu",
+         children: null === yV || void 0 === yV ? void 0 : yV.content
+       })
+     }
+     const jV = new Map;
+ ... (16 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L71-L76` → after: `L244-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L244-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/148.js#L244-L245) · [Before (L71-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/148.js#L71-L76)

```diff
-         flow: LI,
-         close: eI,
-         onCreating: SI,
-         onCreated: JI,
-         onFailedClosed: BI,
-         join: hI
+         children: GV,
+         placement: FV = "bottom"
```

#### 10. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L79-L80` → after: `L296-L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L296-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/148.js#L296-L308) · [Before (L79-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/148.js#L79-L80)

```diff
-         t: pI
-       } = (0, KI.C)(), [zI, dI] = (0, XI.useState)(AI.q), [CI, wI] = (0, XI.useState)(!1), [mI, UI] = (0, XI.useState)(""), sI = (0, TI.c)();
+         loadingOverlayVisible: VV,
+         menuStack: GV
+       } = (0, jV.l)(["loadingOverlayVisible", "menuStack"]), FV = (0, IV.c)();
+       return VV || GV.length > 0 || FV
+     }
+ 
+     function AV(VV, GV, FV) {
+       const iV = (0, kV.useRef)(FV);
+       iV.current = FV;
+       const lV = (0, kV.useRef)({
+         card: VV,
+         ms: 0
+       });
```

#### 11. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L82-L96` → after: `L310-L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L310-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/148.js#L310-L321) · [Before (L82-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/148.js#L82-L96)

```diff
-         (0, vI.o)()
-       }), []);
-       const WI = II => ({
-         isEnabled: () => zI.plugins[II],
-         fW: LI => {
-           (0, vI.m)({
-             plugin: II,
-             enabled: LI
-           }), dI({
-             ...zI,
-             plugins: {
-               ...zI.plugins,
-               [II]: LI
-             }
-           })
+         if (GV || null === VV) return;
+         lV.current.card !== VV && (lV.current = {
+           card: VV,
+           ms: 0
+         });
+         const FV = lV.current,
+           kV = performance.now(),
+           fV = setTimeout((() => {
+             iV.current()
+           }), tV - FV.ms);
+         return () => {
+           clearTimeout(fV), FV.ms += performance.now() - kV
```

#### 12. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L98` → after: `L323-L373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L323-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/148.js#L323-L373) · [Before (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/148.js#L98)

```diff
-       });
+       }), [GV, VV])
+     }
+     const TV = (0, kV.memo)((function() {
+       const {
+         isTouchScreen: VV
+       } = (0, jV.l)(["isTouchScreen"]), GV = (0, eV.x)();
+       (0, fV.d)();
+       const FV = (0, yV.l)("showBasicMovementControls"),
+         [iV, IV] = (0, kV.useState)("movement"),
+         XV = "movement" === iV,
+         LV = GV && !1 !== FV;
+       (0, kV.useEffect)((() => {
+         "padActions" !== iV || LV || IV("done")
+       }), [iV, LV]);
+       const RV = qV();
+       AV("done" === iV ? null : iV, RV, (() => {
+ ... (35 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L100-L106` → after: `L375-L388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L375-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/148.js#L375-L388) · [Before (L100-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/148.js#L100-L106)

```diff
-         className: "CreateCustomLobby",
-         children: [(0, cI.jsx)(yI.c, {
-           children: pI("homePage:myWorld")
-         }), (0, cI.jsx)(fI.c, {
-           locked: CI,
-           children: (0, cI.jsxs)("div", {
-             className: "CreateCustomLobbyFields",
+         className: "KeyControlDiv",
+         children: [(0, OV.jsx)("div", {
+           className: "KeyHeader",
+           children: "Move"
+         }), VV && (0, OV.jsx)(RV.e, {
+           noaAction: "forward"
+         }), !VV && (0, OV.jsxs)(OV.Fragment, {
+           children: [(0, OV.jsx)("div", {
+             className: "WasdKeysTopRow",
+             children: (0, OV.jsx)(RV.e, {
+               noaAction: "forward"
+             })
+           }), (0, OV.jsxs)("div", {
+             className: "WasdKeysBottomRow",
```

#### 14. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L108-L139` → after: `L390-L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L390-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/148.js#L390-L394) · [Before (L108-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/148.js#L108-L139)

```diff
-               value: zI.defaultGamemode,
-               onChange: II => {
-                 (0, AI.u)(II) && II !== zI.defaultGamemode && ((0, vI.m)({
-                   defaultGamemode: II
-                 }), dI({
-                   ...zI,
-                   defaultGamemode: II
-                 }))
-               },
-               showAll: !1,
-               disabled: CI
-             }), (0, cI.jsx)(HI.g, {
-               mapTypes: AI.e,
-               value: zI.mapType,
-               onChange: II => {
-                 (0, AI.y)(II) && II !== zI.mapType && ((0, vI.m)({
- ... (16 more removed lines; see GitHub link above)
+               noaAction: "left"
+             }), (0, OV.jsx)(RV.e, {
+               noaAction: "backward"
+             }), (0, OV.jsx)(RV.e, {
+               noaAction: "right"
```

#### 15. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L185-L197` → after: `L407-L434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L407-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/148.js#L407-L434) · [Before (L185-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/148.js#L185-L197)

```diff
-       } = (0, KI.C)(), XI = (II.advancedMode ? GI.map((LI => [LI, II.callbacks[LI]])) : aI.i.map((LI => [LI, II.callbacks[LI]]))).map((II => {
-         let [eI, AI] = II;
-         return (0, fI.jsx)(yI, {
-           plugin: eI,
-           callbacks: AI,
-           disabled: LI
-         }, eI)
-       }));
-       return eI ? (0, fI.jsx)("div", {
-         className: "PluginsGrid",
-         children: XI
-       }) : (0, fI.jsxs)("div", {
-         className: "BloxdForm",
+       } = (0, wV.D)(), kV = (0, yV.l)("useInventory");
+       return (0, OV.jsxs)("div", {
+         className: lV()("ControlsTutorialDiv", {
+           Covered: GV
+         }),
+         children: [(0, OV.jsx)(aV, {
+           header: FV("controller:tutorialMine"),
+           noaAction: "primary-fire"
+         }), (0, OV.jsx)(aV, {
+           header: FV("controller:tutorialPlace"),
+           noaAction: "alt-fire"
+         }), !1 !== kV && (0, OV.jsx)(aV, {
+           header: FV("controller:tutorialInventory"),
+           noaAction: "OpenInventory"
+         }), (0, OV.jsx)(aV, {
+           header: FV("controller:tutorialPause"),
+ ... (12 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L199-L203` → after: `L436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/148.js#L436) · [Before (L199-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/148.js#L199-L203)

```diff
-           className: "SectionTitle",
-           children: AI("worldBuilder:pluginsSection")
-         }), (0, fI.jsx)(SI.b, {
-           level: 2,
-           className: "PluginsGrid SectionBody",
+           className: "KeyHeader",
```

#### 17. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L211-L216` → after: `L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/148.js#L446) · [Before (L211-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/148.js#L211-L216)

```diff
-         plugin: LI,
-         callbacks: {
-           isEnabled: eI,
-           fW: AI
-         },
-         disabled: aI
+         showingMovementControls: GV
```

#### 18. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L219-L250` → after: `L449-L487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L449-L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/148.js#L449-L487) · [Before (L219-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/148.js#L219-L250)

```diff
-         t: GI
-       } = (0, KI.C)(), uI = eI();
-       return (0, fI.jsxs)(SI.b, {
-         level: 2,
-         className: XI()("PluginCard", {
-           PluginCardEnabled: uI,
-           PluginCardDisabledForm: aI
-         }),
-         "data-pad-focusable": !0,
-         "aria-disabled": aI || void 0,
-         onClick: () => {
-           aI || AI(!uI)
-         },
-         children: [(0, fI.jsx)("div", {
-           className: "PluginCardIcon",
-           children: (0, fI.jsx)("img", {
- ... (16 more removed lines; see GitHub link above)
+         isTouchScreen: FV
+       } = (0, jV.l)(["isTouchScreen"]), iV = (0, eV.x)(), lV = (0, YV.b)("OpenShop"), [fV, KV] = (0, kV.useState)(!1), IV = `SeenShopControls|${(0,LV.g)("connectedGame",(VV=>VV.gameNameWithVariation))}`, RV = () => (!(0, eV.k)() || null !== (0, gV.e)("OpenShop")) && !MV.j.getItem … [truncated]
+         KV(!1)
+       }), 7e3));
+       (0, kV.useEffect)((() => {
+         let VV;
+         const GV = dV.i.subscribe("showShopTutorial", (() => {
+           RV() && (VV = wV())
+         }));
+         return () => {
+           clearTimeout(VV), dV.i.unsubscribe(GV)
+         }
+       }), [GV]);
+       const oV = (0, kV.useRef)();
+       return (0, yV.h)("currencyAmounts", (VV => {
+         if (RV()) {
+ ... (23 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L254-L270` → after: `L519-L546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L519-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/148.js#L519-L546) · [Before (L254-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/148.js#L254-L270)

```diff
-         fallDamage: "classic:enableFallDamage",
-         tpRequests: "classic:enableTpRequests",
-         spawnProtection: "classic:enableSpawnProtection",
-         spawnReset: "classic:enableSpawnReset",
-         smpMarketplace: "classic:enableSmpMarketplace",
-         survivalGuns: "classic:enableSurvivalGuns",
-         dayNight: "classic:enableDayNight"
-       },
-       HI = {
-         fallDamage: "classic:enableFallDamageDescription",
-         tpRequests: "classic:enableTpRequestsDescription",
-         spawnProtection: "classic:enableSpawnProtectionDescription",
-         spawnReset: "classic:enableSpawnResetDescription",
-         smpMarketplace: "classic:enableSmpMarketplaceDescription",
-         survivalGuns: "classic:enableSurvivalGunsDescription",
-         dayNight: "classic:enableDayNightDescription"
- ... (1 more removed lines; see GitHub link above)
+       "aurora-cyan": iV,
+       "aurora-green": lV,
+       "aurora-ridge": fV,
+       "aurora-violet": KV,
+       "bee-comb": yV,
+       "candy-cane": IV,
+       "halloween-bat-body": dV,
+       "halloween-bat-wing": XV,
+       "halloween-bat-wing-right": MV,
+       "halloween-hills-far": LV,
+       "halloween-hills-near": jV,
+       "halloween-manor": RV,
+       "halloween-manor-windows": eV,
+       "halloween-tree": gV,
+       "jingle-bell": YV,
+       "jingle-bow": wV,
+ ... (12 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L272` → after: `L548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/148.js#L548) · [Before (L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/148.js#L272)

```diff
-   38790: (II, LI, eI) => {
+   42156: (VV, GV, FV) => {
```

#### 21. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L274-L275` → after: `L550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/148.js#L550) · [Before (L274-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/148.js#L274-L275)

```diff
-       e: () => uI,
-       g: () => yI
+       b: () => hg
```

#### 22. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L277-L278` → after: `L552-L556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L552-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/148.js#L552-L556) · [Before (L277-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/148.js#L277-L278)

```diff
-     var AI = eI(1533),
-       XI = (eI(73), eI(1309)),
+     FV(42147);
+     var kV = FV(2526),
+       iV = FV(1996),
+       lV = FV(76),
+       fV = FV(1414),
```

#### 23. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L280-L283` → after: `L558-L815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L558-L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/148.js#L558-L815) · [Before (L280-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/148.js#L280-L283)

```diff
-       KI = eI(6925),
-       SI = eI(435),
-       fI = eI(1438),
-       GI = eI(1336);
+       yV = FV(42162),
+       IV = FV(1966),
+       dV = FV(2605),
+       XV = FV(1444);
+ 
+     function MV() {
+       const VV = 2e3,
+         [GV, FV] = (0, lV.useState)(null),
+         [kV, iV] = (0, lV.useState)(null),
+         fV = (0, lV.useRef)(null);
+       (0, IV.d)("showBottomMessage", (GV => {
+         let {
+           message: FV,
+           timeoutLength: kV = VV,
+           type: lV,
+           raised: KV
+ ... (242 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L287-L290` → after: `L819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/148.js#L819) · [Before (L287-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/148.js#L287-L290)

```diff
-         value: LI,
-         onChange: eI,
-         showAll: XI,
-         disabled: uI = !1
+         goals: GV
```

#### 25. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L294` → after: `L823-L826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L823-L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/148.js#L823-L826) · [Before (L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/148.js#L294)

```diff
-       } = (0, fI.C)();
+       } = (0, tV.D)(), {
+         steps: kV,
+         current: iV
+       } = GV, lV = kV.filter((VV => VV.done)).length, fV = kV[iV];
```

#### 26. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L296-L297` → after: `L828-L829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L828-L829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/148.js#L828-L829) · [Before (L296-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/148.js#L296-L297)

```diff
-         className: aI()("BloxdForm GamemodeForm", {
-           BasicOptions: !XI
+         className: KV()("StarterGoalsCard", {
+           AllDone: void 0 === fV
```

#### 27. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L299-L319` → after: `L831-L855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L831-L855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/148.js#L831-L855) · [Before (L299-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/148.js#L299-L319)

```diff
-         children: [(0, GI.jsx)("div", {
-           className: "SectionTitle",
-           children: yI("classic:defaultGamemode")
-         }), (0, GI.jsx)(AI.b, {
-           level: 2,
-           className: "SectionBody",
-           children: KI.C.map((II => XI || (0, KI.u)(II) ? (0, GI.jsx)("button", {
-             type: "button",
-             className: aI()("WorldGamemode", {
-               Selected: LI === II
-             }),
-             disabled: uI,
-             onClick: () => {
-               eI(II)
-             },
-             style: {
- ... (5 more removed lines; see GitHub link above)
+         children: [(0, XV.jsxs)("div", {
+           className: "StarterGoalsHeader",
+           children: [(0, XV.jsx)("span", {
+             children: FV("classicGame:starterGoalsTitle")
+           }), (0, XV.jsxs)("span", {
+             children: [lV, "/", kV.length]
+           })]
+         }), fV && (0, XV.jsxs)("div", {
+           className: "StarterGoalsStep",
+           children: [(0, XV.jsx)("div", {
+             className: "StarterGoalsIcon",
+             children: (0, XV.jsx)(CV.e, {
+               itemName: fV.icon,
+               amount: 0
+             })
+           }), (0, XV.jsxs)("div", {
+ ... (9 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L325-L330` → after: `L968-L972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L968-L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/148.js#L968-L972) · [Before (L325-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/148.js#L325-L330)

```diff
-         mapTypes: LI,
-         value: eI,
-         onChange: XI,
-         showAll: uI,
-         disabled: yI = !1,
-         children: TI
+         idx: GV,
+         draggedInfo: FV,
+         specialItemInfo: kV,
+         craftFlyHoldbackInfo: iV,
+         ...lV
```

#### 29. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L332-L334` → after: `L974-L1027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L974-L1027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/148.js#L974-L1027) · [Before (L332-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/148.js#L332-L334)

```diff
-       const {
-         t: HI
-       } = (0, fI.C)();
+       const fV = GV === sV ? kV : null;
+       return (0, XV.jsx)(GG, {
+         idx: GV,
+         draggedHeld: bV(FV, GV),
+         specialHeld: bV(kV, GV),
+         craftHeld: bV(iV, GV),
+         specialName: null === fV || void 0 === fV ? void 0 : fV.name,
+         specialAmount: null === fV || void 0 === fV ? void 0 : fV.amount,
+         specialAttributes: null === fV || void 0 === fV ? void 0 : fV.attributes,
+         ...lV
+       })
+     }
+     const GG = (0, lV.memo)((function(VV) {
+       var GV, FV, kV;
+       let {
+         idx: iV,
+ ... (38 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L336-L337` → after: `L1029-L1033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R1029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L1029-L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/148.js#L1029-L1033) · [Before (L336-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/148.js#L336-L337)

```diff
-         className: aI()("BloxdForm MapTypeForm", {
-           BasicOptions: !uI
+         className: KV()("InvenItem", {
+           Highlighted: EV && uV,
+           Selected: wV,
+           HotbarHighlighted: oV,
+           HoverDisabled: OV
```

#### 31. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L339-L359` → after: `L1035-L1157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R1035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L1035-L1157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/148.js#L1035-L1157) · [Before (L339-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/148.js#L339-L359)

```diff
-         children: [(0, GI.jsx)("div", {
-           className: "SectionTitle",
-           children: HI("customLobby:mapType")
-         }), (0, GI.jsx)(AI.b, {
-           level: 2,
-           className: "SectionBody",
-           children: LI.map((II => uI || (0, KI.y)(II) ? (0, GI.jsx)("button", {
-             type: "button",
-             className: aI()("MapType", {
-               Selected: eI === II
-             }),
-             disabled: yI,
-             onClick: () => {
-               XI(II)
-             },
-             style: {
- ... (5 more removed lines; see GitHub link above)
+         onPointerEnter: () => {
+           null === lV || void 0 === lV || lV(!0)
+         },
+         onPointerLeave: () => {
+           null === lV || void 0 === lV || lV(!1)
+         },
+         onPointerDown: fV,
+         onPointerUp: yV,
+         "data-inven-idx": iV,
+         children: [EV && (0, XV.jsx)(CV.e, {
+           itemName: null !== (kV = cV) && void 0 !== kV ? kV : TV,
+           amount: UV,
+           enchantmentTier: mV,
+           bar: DV
+         }), EV && qV && (0, XV.jsx)("div", {
+           className: "InvenItemNewDot"
+ ... (107 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L363-L364` → after: `L21864-L21866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R21864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L21864-L21866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/148.js#L21864-L21866) · [Before (L363-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/148.js#L363-L364)

```diff
-   7831: () => {},
-   38784: () => {}
+   24135: VV => {
+     VV.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAKElEQVR4nGMwsIpkIAYzIHH+48AMyApxKfoPU0yRQgZsYkNJIcEABwCQU3/5LLo7QwAAAABJRU5ErkJggg=="
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/149.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/149.js` (39 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353)

#### 1. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/149.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/149.js#L4)

```diff
-   38799: (II, LI, eI) => {
+   8022: (VV, GV, FV) => {
```

#### 2. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L6` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/149.js#L6-L8) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/149.js#L6)

```diff
-       c: () => fI
+       e: () => MV,
+       g: () => XV,
+       k: () => LV
```

#### 3. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L8` → after: `L10-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L10-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/149.js#L10-L12) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/149.js#L8)

```diff
-     var AI = eI(1309),
+     var kV = FV(1649),
+       iV = (FV(8027), FV(1565)),
+       lV = FV(1414),
```

#### 4. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L10-L12` → after: `L14-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L14-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/149.js#L14-L17) · [Before (L10-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/149.js#L10-L12)

```diff
-       aI = eI(73),
-       KI = eI(6877),
-       SI = eI(1336);
+       KV = FV(1878),
+       yV = (FV(76), FV(6816)),
+       IV = FV(1897),
+       dV = FV(1444);
```

#### 5. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L16-L17` → after: `L21-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L21-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/149.js#L21-L26) · [Before (L16-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/149.js#L16-L17)

```diff
-         locked: LI,
-         children: eI
+         children: GV,
+         label: FV,
+         className: lV,
+         circleInfoText: yV,
+         disabled: XV,
+         onLabelClick: MV
```

#### 6. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L19-L25` → after: `L28-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L28-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/149.js#L28-L34) · [Before (L19-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/149.js#L19-L25)

```diff
-       const AI = (0, aI.useRef)(null),
-         fI = (0, KI.g)(AI, "y");
-       return (0, SI.jsx)("div", {
-         ref: AI,
-         className: XI()("CreateCustomLobbyBody", {
-           CreateCustomLobbyBodyMoreAbove: fI.before,
-           CreateCustomLobbyBodyMoreBelow: fI.after
+       const {
+         t: LV
+       } = (0, iV.D)(), jV = (0, dV.jsxs)(kV.e, {
+         level: 2,
+         surface: "panel",
+         className: fV()("Label", {
+           ClickableLabel: void 0 !== MV
```

#### 7. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L27-L28` → after: `L36-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L36-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/149.js#L36-L52) · [Before (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/149.js#L27-L28)

```diff
-         "data-pad-ignore": LI || void 0,
-         children: eI
+         onClick: MV,
+         children: [LV(FV), yV && (0, dV.jsx)(IV.e, {
+           name: "circle-info"
+         })]
+       });
+       return (0, dV.jsxs)("div", {
+         className: fV()("LabeledInput", {
+           [lV]: lV,
+           DisabledLabelInput: XV
+         }),
+         children: [yV && (0, dV.jsx)(KV.i, {
+           tooltipInner: (0, dV.jsx)("div", {
+             className: "LabeledInputTooltip",
+             children: LV(yV)
+           }),
+           children: jV
+ ... (1 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L53-L70` → after: `L57-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L57-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/149.js#L57-L70) · [Before (L53-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/149.js#L53-L70)

```diff
-       const LI = {
-         requested: !1,
-         closed: !1,
-         requestClose: () => {}
-       };
-       SI.NotificationProvider.showCustomPopup({
-         body: eI => (0, JI.jsx)(hI, {
-           flow: LI,
-           close: eI,
-           ...II
-         }),
-         middleScreenPopupClassName: "CreateCustomLobbyPopup",
-         ignoreBackgroundPress: !0,
-         onExitButton: () => {
-           LI.requestClose("x")
-         },
- ... (2 more removed lines; see GitHub link above)
+       let {
+         checked: GV,
+         setChecked: FV,
+         disabled: iV = !1,
+         ariaLabel: lV
+       } = VV;
+       return (0, dV.jsx)(kV.e, {
+         level: 2,
+         surface: "panel",
+         className: "OtherInput ClickableOtherInput",
+         "data-pad-focusable": !0,
+         "aria-disabled": iV || void 0,
+         onClick: VV => {
+           iV || FV(!GV)
```

#### 9. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L72-L74` → after: `L72-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L72-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/149.js#L72-L79) · [Before (L72-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/149.js#L72-L74)

```diff
-         onClose: () => {
-           LI.closed = !0, LI.requested || (0, cI.k)("none")
-         }
+         children: (0, dV.jsx)(yV.e, {
+           checked: GV,
+           onChange: VV => {
+             FV(VV.target.checked)
+           },
+           disabled: iV,
+           ariaLabel: lV
+         })
```

#### 10. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L80-L85` → after: `L85-L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L85-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/149.js#L85-L87) · [Before (L80-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/149.js#L80-L85)

```diff
-         flow: LI,
-         close: eI,
-         onCreating: SI,
-         onCreated: BI,
-         onFailedClosed: hI,
-         join: pI
+         checked: GV,
+         setChecked: FV,
+         disabled: kV
```

#### 11. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L87-L107` → after: `L89-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L89-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/149.js#L89-L91) · [Before (L87-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/149.js#L87-L107)

```diff
-       const {
-         t: zI
-       } = (0, KI.C)(), [dI, CI] = (0, XI.useState)(AI.q), [wI, mI] = (0, XI.useState)(!1), [UI, sI] = (0, XI.useState)(!1), [WI, FI] = (0, XI.useState)(""), lI = (0, XI.useRef)(performance.now()), nI = (0, HI.c)();
-       (0, XI.useEffect)((() => {
-         (0, cI.o)()
-       }), []);
-       const DI = () => (performance.now() - lI.current) / 1e3,
-         OI = II => ({
-           isEnabled: () => dI.plugins[II],
-           fW: LI => {
-             (0, cI.m)({
-               plugin: II,
-               enabled: LI
-             }), CI({
-               ...dI,
-               plugins: {
- ... (5 more removed lines; see GitHub link above)
+       return (0, dV.jsx)("div", {
+         className: fV()("SwitchContainer", {
+           SwitchContainerDisabled: kV
```

#### 12. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L109-L197` → after: `L93-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L93-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/149.js#L93-L102) · [Before (L109-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/149.js#L109-L197)

```diff
-         MI = II => {
-           (0, cI.g)(II, DI()), LI.requested = !0, sI(!0), SI(!0), FI(""), (0, cI.n)(dI), aI.e.createPersonalWorld(dI).then((II => {
-             SI(!1);
-             const AI = BI(II);
-             !LI.closed && nI.current ? (eI(), pI(II)) : AI || (0, cI.k)("my")
-           }), (II => {
-             if (console.error("Failed to create personal world:", II), SI(!1), LI.requested = !1, LI.closed || !nI.current) return (0, cI.k)("none"), void hI(II);
-             FI(II.message), sI(!1)
-           }))
-         };
-       (0, XI.useLayoutEffect)((() => {
-         LI.requestClose = II => {
-           if (LI.requested || WI) return (0, cI.g)(II, DI()), void eI();
-           MI(II)
-         }
-       }));
- ... (73 more removed lines; see GitHub link above)
+         onClick: () => {
+           kV || FV(!GV)
+         },
+         children: (0, dV.jsx)(yV.e, {
+           checked: GV,
+           onChange: VV => {
+             FV(VV.target.checked)
+           },
+           disabled: !!kV
+         })
```

#### 13. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L201` → after: `L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/149.js#L106) · [Before (L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/149.js#L201)

```diff
-   7835: (II, LI, eI) => {
+   8036: (VV, GV, FV) => {
```

#### 14. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L203` → after: `L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/149.js#L108) · [Before (L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/149.js#L203)

```diff
-       d: () => uI
+       e: () => dV
```

#### 15. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L205` → after: `L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/149.js#L110) · [Before (L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/149.js#L205)

```diff
-     var AI = eI(1309),
+     var kV = FV(1414),
```

#### 16. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L207-L211` → after: `L112-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L112-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/149.js#L112-L116) · [Before (L207-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/149.js#L207-L211)

```diff
-       aI = eI(6925),
-       KI = eI(1438),
-       SI = eI(1533),
-       fI = eI(1336);
-     const GI = [...aI.i, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];
+       lV = FV(7126),
+       fV = FV(1565),
+       KV = FV(1649),
+       yV = FV(1444);
+     const IV = [...lV.k, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];
```

#### 17. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L219` → after: `L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/149.js#L124) · [Before (L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/149.js#L219)

```diff
-       } = (0, KI.C)(), XI = (II.advancedMode ? GI.map((LI => [LI, II.callbacks[LI]])) : aI.i.map((LI => [LI, II.callbacks[LI]]))).map((II => {
+       } = (0, fV.D)(), iV = (VV.advancedMode ? IV.map((GV => [GV, VV.callbacks[GV]])) : lV.k.map((GV => [GV, VV.callbacks[GV]]))).map((VV => {
```

#### 18. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L235` → after: `L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/149.js#L140) · [Before (L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/149.js#L235)

```diff
-         }), (0, fI.jsx)(SI.b, {
+         }), (0, yV.jsx)(KV.e, {
```

#### 19. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L248` → after: `L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/149.js#L153) · [Before (L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/149.js#L248)

```diff
-           fW: AI
+           Um: kV
```

#### 20. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L254-L255` → after: `L159-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L159-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/149.js#L159-L160) · [Before (L254-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/149.js#L254-L255)

```diff
-       } = (0, KI.C)(), uI = eI();
-       return (0, fI.jsxs)(SI.b, {
+       } = (0, fV.D)(), dV = FV();
+       return (0, yV.jsxs)(KV.e, {
```

#### 21. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L269` → after: `L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/149.js#L174) · [Before (L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/149.js#L269)

```diff
-             src: `/textures/games/classic/customGames/${LI}.png`,
+             src: `/textures/games/classic/customGames/${GV}.png`,
```

#### 22. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L306` → after: `L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/149.js#L211) · [Before (L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/149.js#L306)

```diff
-   38790: (II, LI, eI) => {
+   8060: (VV, GV, FV) => {
```

#### 23. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L308-L309` → after: `L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/149.js#L213) · [Before (L308-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/149.js#L308-L309)

```diff
-       e: () => uI,
-       g: () => yI
+       c: () => IV
```

#### 24. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L311-L312` → after: `L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/149.js#L215) · [Before (L311-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/149.js#L311-L312)

```diff
-     var AI = eI(1533),
-       XI = (eI(73), eI(1309)),
+     var kV = FV(1414),
```

#### 25. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L314-L317` → after: `L217-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L217-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/149.js#L217-L219) · [Before (L314-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/149.js#L314-L317)

```diff
-       KI = eI(6925),
-       SI = eI(435),
-       fI = eI(1438),
-       GI = eI(1336);
+       lV = FV(1565),
+       fV = FV(1897),
+       KV = FV(1444);
```

#### 26. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L321-L324` → after: `L223-L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L223-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/149.js#L223-L224) · [Before (L321-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/149.js#L321-L324)

```diff
-         value: LI,
-         onChange: eI,
-         showAll: XI,
-         disabled: uI = !1
+         textKey: GV,
+         allowed: FV
```

#### 27. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L328` → after: `L228-L419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L228-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/149.js#L228-L419) · [Before (L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/149.js#L328)

```diff
-       } = (0, fI.C)();
+       } = (0, lV.D)();
+       return (0, KV.jsxs)("li", {
+         className: iV()("PolicyListItem", FV ? "Allowed" : "NotAllowed"),
+         children: [(0, KV.jsx)(fV.e, {
+           name: FV ? "check" : "x"
+         }), (0, KV.jsx)("span", {
+           children: kV(GV)
+         })]
+       })
+     }
+ 
+     function IV(VV) {
+       let {
+         allowed: GV,
+         notAllowed: FV
+       } = VV;
+ ... (176 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L330-L331` → after: `L421-L444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L421-L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/149.js#L421-L444) · [Before (L330-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/149.js#L330-L331)

```diff
-         className: aI()("BloxdForm GamemodeForm", {
-           BasicOptions: !XI
+         className: "ManageStackedField",
+         children: [void 0 !== GV && (0, jV.jsx)("div", {
+           className: "ManageStackedFieldLabel",
+           children: GV
+         }), iV, kV && (0, jV.jsx)("div", {
+           className: "ManageStackedFieldProblem",
+           children: kV
+         }), !kV && FV && (0, jV.jsx)("div", {
+           className: "ManageStackedFieldCaption",
+           children: FV
+         })]
+       })
+     }
+ 
+     function gV(VV) {
+       let {
+ ... (8 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L335-L336` → after: `L1312-L1316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1312-L1316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/149.js#L1312-L1316) · [Before (L335-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/149.js#L335-L336)

```diff
-           children: yI("classic:defaultGamemode")
-         }), (0, GI.jsx)(AI.b, {
+           children: [LV("thumbnail:gameThumbnail"), CV && (0, uV.jsx)("span", {
+             className: RV()("ThumbnailActionMsg", `ThumbnailActionMsg--${CV.type}`),
+             children: CV.text
+           })]
+         }), (0, uV.jsxs)(nV.e, {
```

#### 30. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L339-L342` → after: `L1319-L1500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1319-L1500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/149.js#L1319-L1500) · [Before (L339-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/149.js#L339-L342)

```diff
-           children: KI.C.map((II => XI || (0, KI.u)(II) ? (0, GI.jsx)("button", {
-             type: "button",
-             className: aI()("WorldGamemode", {
-               Selected: LI === II
+           children: [AV.length > 0 && (0, uV.jsx)(bV, {
+             rejectedThumbnails: AV,
+             isAcknowledging: aV,
+             onAcknowledge: async function() {
+               BV(!0);
+               const VV = await Promise.allSettled(AV.map((VV => {
+                 let {
+                   thumbnail: GV
+                 } = VV;
+                 return gV.e.deleteSchematicThumbnail(jV, GG(GV))
+               })));
+               if (!OV.current) return;
+               BV(!1);
+               const GV = VV.filter((VV => "rejected" === VV.status));
+               GV.length > 0 && (console.error("Failed to acknowledge some thumbnail rejections:", GV), SV({
+                 text: LV("thumbnail:failedToHideRejections"),
+ ... (166 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L346` → after: `L1503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/149.js#L1503) · [Before (L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/149.js#L346)

```diff
-               eI(II)
+               eV && (IV(null), FV(null), XV(null))
```

#### 32. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L348-L352` → after: `L1505-L1520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1505-L1520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/149.js#L1505-L1520) · [Before (L348-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/149.js#L348-L352)

```diff
-             style: {
-               "--background-image": `url(${SI.D[II]})`
-             },
-             children: SI.B[II]
-           }, II) : null))
+             children: (0, uV.jsx)("div", {
+               className: "TexturePackName",
+               children: "No Override"
+             })
+           }), Object.values(kG.r).map((VV => (0, uV.jsx)(lG.d, {
+             id: VV,
+             isSelected: VV === yV,
+             setSelected: wV,
+             disabled: !eV
+           }, VV)))]
+         }), yV === kG.r.CUSTOM && (0, uV.jsx)(fG.c, {
+           folderName: dV,
+           onTexturePackUpdated: wV,
+           disabled: !eV,
+           maxFileSizeMb: 25,
+           packOwner: "customGame"
```

#### 33. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L359-L364` → after: `L1532-L1577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1532-L1577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/149.js#L1532-L1577) · [Before (L359-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/149.js#L359-L364)

```diff
-         mapTypes: LI,
-         value: eI,
-         onChange: XI,
-         showAll: uI,
-         disabled: yI = !1,
-         children: TI
+         gameCategory: FV,
+         setGameCategory: kV,
+         disabled: iV
+       } = VV;
+       const fV = null !== (GV = (0, IG.Db)(FV)) && void 0 !== GV ? GV : "other";
+       return (0, uV.jsxs)("div", {
+         className: "GameCategoryPicker",
+         children: [(0, uV.jsx)(dG.g, {
+           label: "worldBuilder:gameCategoryGroup",
+           className: "GameCategoryGroup",
+           disabled: iV,
+           children: (0, uV.jsx)(XG.b, {
+             options: IG.lb.map((VV => ({
+               value: VV,
+               label: IG.jb[VV]
+             }))),
+ ... (30 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L368-L371` → after: `L1581-L1745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1581-L1745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/149.js#L1581-L1745) · [Before (L368-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/149.js#L368-L371)

```diff
-       } = (0, fI.C)();
-       return (0, GI.jsxs)("div", {
-         className: aI()("BloxdForm MapTypeForm", {
-           BasicOptions: !uI
+       } = (0, KV.D)(), {
+         schematicData: iV,
+         updateSchematicData: lV,
+         publishFormEnabled: yV,
+         formEnabled: IV
+       } = GV;
+       return (0, uV.jsxs)(uV.Fragment, {
+         children: [(0, uV.jsxs)(MV.b, {
+           icon: "pen-to-square",
+           title: kV("worldBuilder:basicsSection"),
+           disabled: !IV,
+           children: [(0, uV.jsx)(MV.c, {
+             label: kV("general:name"),
+             caption: kV("worldBuilder:schematicNameTagsHint"),
+             children: (0, uV.jsx)(fV.c, {
+               className: "SchematicPageName",
+ ... (149 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L373-L384` → after: `L1747-L1799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1747-L1799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/149.js#L1747-L1799) · [Before (L373-L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/149.js#L373-L384)

```diff
-         children: [(0, GI.jsx)("div", {
-           className: "SectionTitle",
-           children: HI("customLobby:mapType")
-         }), (0, GI.jsx)(AI.b, {
-           level: 2,
-           className: "SectionBody",
-           children: LI.map((II => uI || (0, KI.y)(II) ? (0, GI.jsx)("button", {
-             type: "button",
-             className: aI()("MapType", {
-               Selected: eI === II
-             }),
-             disabled: yI,
+         middleScreenPopupClassName: "SchematicPopup",
+         onClose: kV,
+         unlockPointerKey: "schematicPagePopup"
+       })
+     }
+   },
+   8038: (VV, GV, FV) => {
+     FV.d(GV, {
+       d: () => RV
+     });
+     var kV = FV(76),
+       iV = FV(1414),
+       lV = FV.n(iV),
+       fV = FV(1565),
+       KV = FV(1897),
+       yV = FV(1979),
+ ... (37 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L386` → after: `L1801-L1802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1801-L1802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/149.js#L1801-L1802) · [Before (L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/149.js#L386)

```diff
-               XI(II)
+               if (!0 !== eV.isStarterAutoExport) return GV.saveSchematic(!0);
+               qV(!0)
```

#### 37. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L388-L389` → after: `L1804-L2053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1804-L2053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/149.js#L1804-L2053) · [Before (L388-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/149.js#L388-L389)

```diff
-             style: {
-               "--background-image": `url(${SI.n[II]})`
+             disabled: oV || null !== iV || null !== wV,
+             children: [(0, jV.jsx)(KV.e, {
+               name: "rocket-launch"
+             }), " ", RV("worldBuilder:publishAsGame"), " ", (0, jV.jsx)(KV.e, {
+               name: "info-circle"
+             })]
+           })
+         }), !0 === eV.gamePublished && (0, jV.jsxs)(jV.Fragment, {
+           children: [(0, jV.jsx)(IV.i, {
+             tooltipInner: (0, jV.jsx)("div", {
+               className: "PublishButtonTooltip",
+               children: RV("worldBuilder:unpublishAsGameDescription")
+             }),
+             children: (0, jV.jsxs)(yV.N, {
+               onClick: GV.unpublishSchematic,
+               disabled: oV,
+ ... (234 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L391-L393` → after: `L2055-L2141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R2055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L2055-L2141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/149.js#L2055-L2141) · [Before (L391-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/149.js#L391-L393)

```diff
-             children: SI.k[II]
-           }, II) : null))
-         }), TI]
+             confirmText: "general:ok"
+           });
+           setTimeout((() => {
+             aV("Enter")
+           }), 1e3)
+         }))
+       }
+       return {
+         schematicData: TV,
+         updateSchematicData: WV,
+         setTexturePack: mV,
+         initializeTexturePack: vV,
+         updateState: pV,
+         formEnabled: EV,
+         publishFormEnabled: rV,
+         hasUnsavedChanges: ZV,
+ ... (71 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L397-L398` → after: `L2145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R2145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L2145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/149.js#L2145) · [Before (L397-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/149.js#L397-L398)

```diff
-   7831: () => {},
-   38784: () => {}
+   8027: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/150.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/150.js` (29 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166)

#### 1. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/150.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/150.js#L4-L6)

```diff
-   9467: (II, LI, eI) => {
-     eI.r(LI), eI.d(LI, {
-       default: () => DL
+   38885: (VV, GV, FV) => {
+     FV.d(GV, {
+       e: () => yV
```

#### 2. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L8-L32` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/150.js#L8-L12) · [Before (L8-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/150.js#L8-L32)

```diff
-     eI(7778);
-     var AI = eI(73),
-       XI = eI(1929),
-       aI = eI(7766),
-       KI = eI(1438),
-       SI = eI(1771),
-       fI = eI(1864),
-       GI = eI(1853),
-       uI = eI(1360),
-       yI = eI(1367),
-       TI = eI(1114),
-       HI = eI(9473),
-       vI = eI(9478),
-       cI = eI(7758),
-       JI = eI(9494),
-       BI = (eI(9485), eI(9505)),
- ... (9 more removed lines; see GitHub link above)
+     var kV = FV(1414),
+       iV = FV.n(kV),
+       lV = FV(76),
+       fV = FV(7080),
+       KV = FV(1444);
```

#### 3. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L36` → after: `L16-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L16-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/150.js#L16-L17) · [Before (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/150.js#L36)

```diff
-         canEdit: LI
+         locked: GV,
+         children: FV
```

#### 4. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L38-L55` → after: `L19-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L19-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/150.js#L19-L28) · [Before (L38-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/150.js#L38-L55)

```diff
-       const {
-         t: eI
-       } = (0, KI.C)();
-       return (0, UI.jsxs)(pI.b, {
-         level: 2,
-         surface: "panel",
-         className: "StudioMonetiseSection StudioMonetiseNoGames",
-         children: [(0, UI.jsx)(SI.d, {
-           name: "gamepad"
-         }), (0, UI.jsx)("p", {
-           children: eI(LI ? "creatorMonetise:noGames" : "creatorMonetise:noGamesDev")
-         }), LI && (0, UI.jsxs)(hI.LinkPreserveSearch, {
-           className: "StudioMonetiseLink StudioMonetiseNoGamesLink",
-           to: zI.x.myGames,
-           children: [eI("creatorMonetise:noGamesLink"), (0, UI.jsx)(SI.d, {
-             name: "arrow-right"
- ... (2 more removed lines; see GitHub link above)
+       const kV = (0, lV.useRef)(null),
+         yV = (0, fV.g)(kV, "y");
+       return (0, KV.jsx)("div", {
+         ref: kV,
+         className: iV()("CreateCustomLobbyBody", {
+           CreateCustomLobbyBodyMoreAbove: yV.before,
+           CreateCustomLobbyBodyMoreBelow: yV.after
+         }),
+         "data-pad-ignore": GV || void 0,
+         children: FV
```

#### 5. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L60-L97` → after: `L52-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L52-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/150.js#L52-L65) · [Before (L60-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/150.js#L60-L97)

```diff
-       let {
-         game: LI
-       } = II;
-       const {
-         t: eI
-       } = (0, KI.C)(), AI = LI.products.filter((II => "membership" === II.kind)).length, XI = LI.products.filter(BI.d).length, aI = LI.products.filter(wI.x).length;
-       return (0, UI.jsx)("li", {
-         children: (0, UI.jsxs)(hI.LinkPreserveSearch, {
-           className: "StudioMonetiseGame",
-           to: (0, mI.f)(LI.schematicId),
-           children: [(0, UI.jsxs)("span", {
-             className: "StudioMonetiseGameText",
-             children: [(0, UI.jsx)("span", {
-               className: "StudioMonetiseGameTitle",
-               children: LI.published ? LI.name : eI("creatorMonetise:gameDraft", {
-                 name: LI.name
- ... (22 more removed lines; see GitHub link above)
+       const GV = {
+         requested: !1,
+         closed: !1
+       };
+       KV.NotificationProvider.showCustomPopup({
+         body: FV => (0, RV.jsx)(gV, {
+           flow: GV,
+           close: FV,
+           ...VV
+         }),
+         middleScreenPopupClassName: "CreateCustomLobbyPopup",
+         onClose: () => {
+           GV.closed = !0, GV.requested || (0, jV.m)("none")
+         }
```

#### 6. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L103-L105` → after: `L71-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L71-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/150.js#L71-L76) · [Before (L103-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/150.js#L103-L105)

```diff
-         owner: LI,
-         justAccepted: eI,
-         state: AI
+         flow: GV,
+         close: FV,
+         onCreating: KV,
+         onCreated: eV,
+         onFailedClosed: gV,
+         join: YV
```

#### 7. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L109-L140` → after: `L80-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L80-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/150.js#L80-L106) · [Before (L109-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/150.js#L109-L140)

```diff
-       } = (0, KI.C)(), aI = null === LI, GI = "loaded" === AI.status ? AI.data : null, uI = null === GI ? 0 : (0, CI.c)(GI);
-       return (0, UI.jsxs)(UI.Fragment, {
-         children: [eI && (0, UI.jsxs)("div", {
-           className: "StudioMonetiseNotice StudioMonetiseNoticeSuccess",
-           children: [(0, UI.jsx)(SI.d, {
-             name: "circle-check"
-           }), XI("creatorMonetise:accepted")]
-         }), "monetiseRevoked" === (null === LI || void 0 === LI ? void 0 : LI.tab) && (0, UI.jsxs)("div", {
-           className: "StudioMonetiseNotice",
-           children: [(0, UI.jsx)(SI.d, {
-             name: "ban"
-           }), XI("creatorMonetise:offForCreator")]
-         }), "loading" === AI.status && (0, UI.jsx)("div", {
-           className: "StudioPageLoader",
-           children: (0, UI.jsx)(fI.e, {})
-         }), "error" === AI.status && (0, UI.jsx)("div", {
- ... (16 more removed lines; see GitHub link above)
+       } = (0, fV.D)(), [oV, OV] = (0, iV.useState)(kV.u), [tV, qV] = (0, iV.useState)(!1), [AV, TV] = (0, iV.useState)(""), cV = (0, MV.d)();
+       (0, iV.useEffect)((() => {
+         (0, jV.w)()
+       }), []);
+       const pV = VV => ({
+         isEnabled: () => oV.plugins[VV],
+         Um: GV => {
+           (0, jV.p)({
+             plugin: VV,
+             enabled: GV
+           }), OV({
+             ...oV,
+             plugins: {
+               ...oV.plugins,
+               [VV]: GV
+             }
+ ... (11 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L142-L145` → after: `L108-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L108-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/150.js#L108-L139) · [Before (L142-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/150.js#L142-L145)

```diff
-               name: "hourglass"
-             }), XI("creatorMonetise:reviewCap", {
-               ...dI.g,
-               count: uI
+               value: oV.defaultGamemode,
+               onChange: VV => {
+                 (0, kV.x)(VV) && VV !== oV.defaultGamemode && ((0, jV.p)({
+                   defaultGamemode: VV
+                 }), OV({
+                   ...oV,
+                   defaultGamemode: VV
+                 }))
+               },
+               showAll: !1,
+               disabled: tV
+             }), (0, RV.jsx)(LV.f, {
+               mapTypes: kV.i,
+               value: oV.mapType,
+               onChange: VV => {
+                 (0, kV.y)(VV) && VV !== oV.mapType && ((0, jV.p)({
+ ... (16 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L147-L151` → after: `L141-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L141-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/150.js#L141-L161) · [Before (L147-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/150.js#L147-L151)

```diff
-           }), (0, UI.jsx)("ul", {
-             className: "StudioMonetiseGames",
-             children: GI.map((II => (0, UI.jsx)(FI, {
-               game: II
-             }, II.schematicId)))
+           })
+         }), (0, RV.jsxs)("div", {
+           className: "CreateCustomLobbyFooter",
+           children: [(0, RV.jsx)(dV.h, {
+             className: "CreateCustomLobbyButton",
+             padDefaultFocus: !0,
+             loading: tV,
+             onClick: () => {
+               GV.requested = !0, qV(!0), KV(!0), TV(""), (0, jV.s)(oV), lV.d.createPersonalWorld(oV).then((VV => {
+                 KV(!1);
+                 const kV = eV(VV);
+                 !GV.closed && cV.current ? (FV(), YV(VV)) : kV || (0, jV.m)("tX")
+               }), (VV => {
+                 if (console.error("Failed to create personal world:", VV), KV(!1), GV.requested = !1, GV.closed || !cV.current) return (0, jV.m)("none"), void gV(VV);
+                 TV(VV.message), qV(!1)
+               }))
+ ... (5 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L156` → after: `L166-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L166-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/150.js#L166-L171) · [Before (L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/150.js#L156)

```diff
-     var nI = eI(1309),
+   },
+   8036: (VV, GV, FV) => {
+     FV.d(GV, {
+       e: () => dV
+     });
+     var kV = FV(1414),
```

#### 11. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L158-L193` → after: `L173-L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L173-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/150.js#L173-L177) · [Before (L158-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/150.js#L158-L193)

```diff
-       OI = eI(1315),
-       MI = eI(2882),
-       NI = eI(4089),
-       ZI = eI(3143);
-     const jI = [{
-       id: "Products",
-       icon: (0, UI.jsx)("img", {
-         src: ZI.c[0],
-         alt: "",
-         draggable: !1
-       }),
-       titleKey: "creatorMonetise:productsTitle",
-       bodyKey: "creatorMonetise:productsBody"
-     }, {
-       id: "Memberships",
-       icon: (0, UI.jsx)(NI.g, {}),
- ... (20 more removed lines; see GitHub link above)
+       lV = FV(7126),
+       fV = FV(1565),
+       KV = FV(1649),
+       yV = FV(1444);
+     const IV = [...lV.k, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];
```

#### 12. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L202-L251` → after: `L185-L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L185-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/150.js#L185-L201) · [Before (L202-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/150.js#L202-L251)

```diff
-       } = (0, KI.C)();
-       return (0, UI.jsx)("ul", {
-         className: "StudioMonetiseRequirementList",
-         children: cI.h.map((II => {
-           const XI = LI.requirements[II];
-           return (0, UI.jsxs)(pI.b, {
-             level: 2,
-             surface: "card",
-             as: "li",
-             className: DI()("StudioMonetiseRequirement", {
-               StudioMonetiseRequirementMet: XI
-             }),
-             children: [(0, UI.jsx)("span", {
-               className: "StudioMonetiseRequirementIcon",
-               children: (0, UI.jsx)(SI.d, {
-                 name: XI ? "check" : "xmark"
- ... (34 more removed lines; see GitHub link above)
+       } = (0, fV.D)(), iV = (VV.advancedMode ? IV.map((GV => [GV, VV.callbacks[GV]])) : lV.k.map((GV => [GV, VV.callbacks[GV]]))).map((VV => {
+         let [FV, kV] = VV;
+         return (0, yV.jsx)(XV, {
+           plugin: FV,
+           callbacks: kV,
+           disabled: GV
+         }, FV)
+       }));
+       return FV ? (0, yV.jsx)("div", {
+         className: "PluginsGrid",
+         children: iV
+       }) : (0, yV.jsxs)("div", {
+         className: "BloxdForm",
+         children: [(0, yV.jsx)("div", {
+           className: "SectionTitle",
+           children: kV("worldBuilder:pluginsSection")
+ ... (1 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L253-L327` → after: `L203-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L203-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/150.js#L203-L204) · [Before (L253-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/150.js#L253-L327)

```diff
-           surface: "panel",
-           as: "section",
-           className: "StudioMonetiseOnboarding",
-           children: [(0, UI.jsx)(GI.J, {}), (0, UI.jsxs)("header", {
-             className: "StudioMonetiseHero",
-             children: [(0, UI.jsx)("span", {
-               className: "StudioMonetiseHeroIcon",
-               children: (0, UI.jsx)(SI.d, {
-                 name: "sparkle"
-               })
-             }), (0, UI.jsx)("h1", {
-               className: "StudioMonetiseHeroTitle",
-               children: eI ? fI("creatorMonetise:onboardingTitle") : (0, cI.o)(fI, LI)
-             })]
-           }), (0, UI.jsx)("ul", {
-             className: "StudioMonetisePerks",
- ... (59 more removed lines; see GitHub link above)
+           className: "PluginsGrid SectionBody",
+           children: iV
```

#### 14. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L454-L498` → after: `L211-L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L211-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/150.js#L211-L214) · [Before (L454-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/150.js#L454-L498)

```diff
-         visible: eI,
-         fading: AI
-       } = LI;
-       const {
-         milestones: XI,
-         rolledOver: aI,
-         barPosition: KI
-       } = II, SI = XI.length - 1, fI = Math.max(0, SI - (eI - 1)), GI = 0 === fI ? 0 : XI[fI - 1].payoutUsd, uI = 0 === fI ? 0 : XI[fI - 1].barSuperGems, yI = eI + AI, TI = [];
-       for (let wI = fI, mI = GI; TI.length < yI; wI++) {
-         var HI, vI;
-         const II = wI < XI.length ? XI[wI] : null;
-         mI = null !== (HI = null === II || void 0 === II ? void 0 : II.payoutUsd) && void 0 !== HI ? HI : kI(mI);
-         const LI = wI < SI ? "reached" : wI === SI ? "next" : "ahead",
-           AI = Math.max(0, TI.length + 1 - eI);
-         TI.push({
-           usd: mI,
- ... (29 more removed lines; see GitHub link above)
+         plugin: GV,
+         callbacks: {
+           isEnabled: FV,
+           Um: kV
```

#### 15. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L500-L511` → after: `L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/150.js#L216) · [Before (L500-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/150.js#L500-L511)

```diff
-         unlockedUsd: 0 === SI ? 0 : XI[SI - 1].payoutUsd,
-         nextUsd: XI[SI].payoutUsd
-       }
-     }
- 
-     function aL(II) {
-       return II < 1e4 ? II.toLocaleString() : (0, eL.e)(II)
-     }
- 
-     function KL(II) {
-       let {
-         line: LI
+         disabled: lV
```

#### 16. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L515-L520` → after: `L220-L225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L220-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/150.js#L220-L225) · [Before (L515-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/150.js#L515-L520)

```diff
-       } = (0, KI.C)(), AI = function(II) {
-         return null !== II.priceSuperGems && II.barSuperGems < II.priceSuperGems ? II.priceSuperGems : null
-       }(LI);
-       return (0, UI.jsxs)("span", {
-         className: DI()("CreatorPayoutLineCount", {
-           CreatorPayoutLineCountLost: null !== AI && LI.barSuperGems <= 0
+       } = (0, fV.D)(), dV = FV();
+       return (0, yV.jsxs)(KV.e, {
+         level: 2,
+         className: iV()("PluginCard", {
+           PluginCardEnabled: dV,
+           PluginCardDisabledForm: lV
```

#### 17. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L522-L632` → after: `L227-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L227-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/150.js#L227-L245) · [Before (L522-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/150.js#L522-L632)

```diff
-         children: [(0, UI.jsx)(NI.l, {}), null !== AI && (0, UI.jsx)("s", {
-           className: "CreatorPayoutLineStruck",
-           children: AI.toLocaleString()
-         }), LI.barSuperGems.toLocaleString(), null !== LI.reason && (0, UI.jsx)("span", {
-           className: "CreatorPayoutLineReason",
-           children: eI(`creatorPayout:reason_${LI.reason}`)
-         })]
-       })
-     }
- 
-     function SL(II, LI) {
-       var eI;
-       switch (LI.kind) {
-         case "adjustment":
-           return II("creatorPayout:lineAdjustment");
-         case "superGemSale":
- ... (95 more removed lines; see GitHub link above)
+         "data-pad-focusable": !0,
+         "aria-disabled": lV || void 0,
+         onClick: () => {
+           lV || kV(!dV)
+         },
+         children: [(0, yV.jsx)("div", {
+           className: "PluginCardIcon",
+           children: (0, yV.jsx)("img", {
+             src: `/textures/games/classic/customGames/${GV}.png`,
+             alt: GV
+           })
+         }), (0, yV.jsxs)("div", {
+           className: "PluginCardBody",
+           children: [(0, yV.jsx)("div", {
+             className: "PluginCardTitle",
+             children: IV(MV[GV])
+ ... (3 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L638-L655` → after: `L254-L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L254-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/150.js#L254-L260) · [Before (L638-L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/150.js#L638-L655)

```diff
-       rolledOver: "CreatorPayoutSwatch CreatorPayoutSwatchRolledOver",
-       gems: "CreatorPayoutSwatch CreatorPayoutSwatchGems",
-       cores: "CreatorPayoutSwatch CreatorPayoutSwatchCores"
-     };
- 
-     function cL(II) {
-       let {
-         part: LI
-       } = II;
-       return (0, UI.jsx)("span", {
-         className: vL[LI]
-       })
-     }
-     var JL = eI(1871);
-     const BL = 4,
-       hL = {
- ... (2 more removed lines; see GitHub link above)
+         fallDamage: "classic:enableFallDamage",
+         tpRequests: "classic:enableTpRequests",
+         spawnProtection: "classic:enableSpawnProtection",
+         spawnReset: "classic:enableSpawnReset",
+         smpMarketplace: "classic:enableSmpMarketplace",
+         survivalGuns: "classic:enableSurvivalGuns",
+         dayNight: "classic:enableDayNight"
```

#### 19. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L658-L695` → after: `L263-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L263-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/150.js#L263-L283) · [Before (L658-L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/150.js#L658-L695)

```diff
-         visible: 3,
-         fading: 1
-       };
-     const zL = (0, AI.memo)((function(II) {
-       let {
-         usd: LI,
-         barSuperGems: eI,
-         state: XI,
-         leftPercent: aI,
-         distance: fI
-       } = II;
-       const {
-         t: GI
-       } = (0, KI.C)(), uI = (0, AI.useRef)(null), yI = "next" === XI;
-       return (0, JL.e)(uI, yI), (0, UI.jsxs)("li", {
-         ref: uI,
- ... (22 more removed lines; see GitHub link above)
+         fallDamage: "classic:enableFallDamageDescription",
+         tpRequests: "classic:enableTpRequestsDescription",
+         spawnProtection: "classic:enableSpawnProtectionDescription",
+         spawnReset: "classic:enableSpawnResetDescription",
+         smpMarketplace: "classic:enableSmpMarketplaceDescription",
+         survivalGuns: "classic:enableSurvivalGunsDescription",
+         dayNight: "classic:enableDayNightDescription"
+       }
+   },
+   38876: (VV, GV, FV) => {
+     FV.d(GV, {
+       d: () => dV,
+       f: () => XV
+     });
+     var kV = FV(1649),
+       iV = (FV(76), FV(1414)),
+ ... (5 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L699` → after: `L287-L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L287-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/150.js#L287-L290) · [Before (L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/150.js#L699)

```diff
-         track: LI
+         value: GV,
+         onChange: FV,
+         showAll: iV,
+         disabled: dV = !1
```

#### 21. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L703-L730` → after: `L294-L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L294-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/150.js#L294-L308) · [Before (L703-L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/150.js#L703-L730)

```diff
-       } = (0, KI.C)(), {
-         milestones: AI,
-         fill: XI,
-         filled: aI,
-         startUsd: fI,
-         fadeFrom: GI,
-         nextUsd: uI
-       } = LI, yI = AI.length, TI = {
-         transform: `translateX(${0===aI?"-100%":`max(${100*(aI-1)}%, -100% + ${BL}px)`})`
-       };
-       return (0, UI.jsx)("div", {
-         className: "CreatorPayoutTrack",
-         children: (0, UI.jsxs)("div", {
-           className: "CreatorPayoutTrackRoad",
-           children: [aI > 0 && (0, UI.jsx)("div", {
-             className: "CreatorPayoutTrackGlow",
- ... (12 more removed lines; see GitHub link above)
+       } = (0, yV.D)();
+       return (0, IV.jsxs)("div", {
+         className: lV()("BloxdForm GamemodeForm", {
+           BasicOptions: !iV
+         }),
+         children: [(0, IV.jsx)("div", {
+           className: "SectionTitle",
+           children: XV("classic:defaultGamemode")
+         }), (0, IV.jsx)(kV.e, {
+           level: 2,
+           className: "SectionBody",
+           children: fV.A.map((VV => iV || (0, fV.x)(VV) ? (0, IV.jsx)("button", {
+             type: "button",
+             className: lV()("WorldGamemode", {
+               Selected: GV === VV
```

#### 22. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L732-L789` → after: `L310-L313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L310-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/150.js#L310-L313) · [Before (L732-L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/150.js#L732-L789)

```diff
-             children: (0, UI.jsxs)("div", {
-               className: "CreatorPayoutTrackFill",
-               style: TI,
-               children: [XI.rolledOver > 0 && (0, UI.jsx)("span", {
-                 className: "CreatorPayoutFillRolledOver",
-                 style: {
-                   width: 100 * XI.rolledOver + "%"
-                 }
-               }), XI.memberCores > 0 && (0, UI.jsx)("span", {
-                 className: "CreatorPayoutFillCores",
-                 style: {
-                   width: 100 * XI.memberCores + "%"
-                 }
-               }), XI.superGems > 0 && (0, UI.jsx)("span", {
-                 className: "CreatorPayoutFillGems",
-                 style: {
- ... (42 more removed lines; see GitHub link above)
+             disabled: dV,
+             onClick: () => {
+               FV(VV)
+             },
```

#### 23. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L791-L948` → after: `L315-L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L315-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/150.js#L315-L318) · [Before (L791-L948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/150.js#L791-L948)

```diff
-               left: 100 * GI + "%"
-             }
-           })]
-         })
-       })
-     }
- 
-     function CL(II) {
-       let {
-         progress: LI,
-         joined: eI
-       } = II;
-       const {
-         t: AI
-       } = (0, KI.C)(), XI = XL(LI, (0, TI.m)(uI.m) ? pL : hL), {
-         fill: aI,
- ... (142 more removed lines; see GitHub link above)
+               "--background-image": `url(${KV.y[VV]})`
+             },
+             children: KV.u[VV]
+           }, VV) : null))
```

#### 24. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L955-L961` → after: `L325-L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L325-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/150.js#L325-L330) · [Before (L955-L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/150.js#L955-L961)

```diff
-         load: {
-           state: LI,
-           loadingMore: eI,
-           loadMore: XI,
-           onProduct: aI,
-           onDeleted: uI
-         }
+         mapTypes: GV,
+         value: FV,
+         onChange: iV,
+         showAll: dV,
+         disabled: XV = !1,
+         children: MV
```

#### 25. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L965-L1121` → after: `L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/150.js#L334) · [Before (L965-L1121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/150.js#L965-L1121)

```diff
-       } = (0, KI.C)(), TI = (0, UL.b)(), HI = "loaded" === LI.status ? LI.data : null, vI = (0, AI.useMemo)((() => null === HI ? [] : function(II) {
-         let {
-           items: LI,
-           games: eI
-         } = II;
-         return eI.flatMap((II => {
-           const eI = LI.filter((LI => LI.product.schematicId === II));
-           return 0 === eI.length ? [] : [{
-             schematicId: II,
-             items: eI
-           }]
-         }))
-       }(HI)), [HI]);
-       return (0, UI.jsxs)(pI.b, {
-         level: 2,
-         surface: "panel",
- ... (141 more removed lines; see GitHub link above)
+       } = (0, yV.D)();
```

#### 26. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L1123-L1131` → after: `L336-L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L336-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/150.js#L336-L350) · [Before (L1123-L1131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/150.js#L1123-L1131)

```diff
-         className: "StudioPage StudioMonetise AnimFadeIn",
-         children: [DI && (0, UI.jsxs)("div", {
-           className: "StudioPageHeader",
-           children: [(0, UI.jsx)("h1", {
-             className: "StudioPageTitle",
-             children: sI ? II("creatorMonetise:tab") : (0, cI.o)(II, RI)
-           }), qI && (0, UI.jsxs)(GI.g, {
-             onPointerEnter: mI,
-             onPointerDown: mI,
+         className: lV()("BloxdForm MapTypeForm", {
+           BasicOptions: !dV
+         }),
+         children: [(0, IV.jsx)("div", {
+           className: "SectionTitle",
+           children: LV("customLobby:mapType")
+         }), (0, IV.jsx)(kV.e, {
+           level: 2,
+           className: "SectionBody",
+           children: GV.map((VV => dV || (0, fV.y)(VV) ? (0, IV.jsx)("button", {
+             type: "button",
+             className: lV()("MapType", {
+               Selected: FV === VV
+             }),
+             disabled: XV,
```

#### 27. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L1133` → after: `L352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/150.js#L352) · [Before (L1133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/150.js#L1133)

```diff
-               mI(), wI.current = null, CI(!0)
+               iV(VV)
```

#### 28. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L1135-L1197` → after: `L354-L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L354-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/150.js#L354-L359) · [Before (L1135-L1197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/150.js#L1135-L1197)

```diff
-             children: [(0, UI.jsx)(SI.d, {
-               name: "file-lines"
-             }), II("creatorMonetise:agreementTitle")]
-           })]
-         }), EI && YI && tI, "monetiseOnboarding" === RI.tab && (0, UI.jsx)(VI, {
-           status: RI,
-           isOwn: sI,
-           onAccepted: () => {
-             zI(!0)
-           }
-         }), "monetiseRevoked" === RI.tab && sI && (0, UI.jsx)(vI.c, {
-           status: RI
-         }), QI && gI, (nI || "monetiseOnboarding" === RI.tab && sI) && (0, UI.jsx)(wL, {
-           isOwn: sI,
-           joined: nI,
-           state: MI
- ... (47 more removed lines; see GitHub link above)
+             style: {
+               "--background-image": `url(${KV.i[VV]})`
+             },
+             children: KV.g[VV]
+           }, VV) : null))
+         }), MV]
```

#### 29. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L1201-L1547` → after: `L363-L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L363-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/150.js#L363-L364) · [Before (L1201-L1547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/150.js#L1201-L1547)

```diff
-   9698: (II, LI, eI) => {
-     eI.d(LI, {
-       e: () => XI,
-       i: () => KI
-     });
-     const AI = [{
-       threshold: 10n ** 180n,
-       suffix: "NoQig"
-     }, {
-       threshold: 10n ** 177n,
-       suffix: "OcQig"
-     }, {
-       threshold: 10n ** 174n,
-       suffix: "SpQig"
-     }, {
-       threshold: 10n ** 171n,
- ... (331 more removed lines; see GitHub link above)
+   8027: () => {},
+   38864: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/151.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/151.js` (17 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b)

#### 1. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L4-L19` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/151.js#L4) · [Before (L4-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/151.js#L4-L19)

```diff
-   7892: (II, LI) => {
-     LI.b = function(II, LI) {
-       if (II && LI) {
-         var eI = Array.isArray(LI) ? LI : LI.split(","),
-           AI = II.name || "",
-           XI = (II.type || "").toLowerCase(),
-           aI = XI.replace(/\/.*$/, "");
-         return eI.some((function(II) {
-           var LI = II.trim().toLowerCase();
-           return "." === LI.charAt(0) ? AI.toLowerCase().endsWith(LI) : LI.endsWith("/*") ? aI === LI.replace(/\/.*$/, "") : XI === LI
-         }))
-       }
-       return !0
-     }
-   },
-   7862: (II, LI, eI) => {
+   38885: (VV, GV, FV) => {
```

#### 2. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L23-L270` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/151.js#L8-L12) · [Before (L23-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/151.js#L23-L270)

```diff
-     var AI = eI(73),
-       XI = eI(7870),
-       aI = eI.n(XI);
- 
-     function KI(II, LI, eI, AI) {
-       return new(eI || (eI = Promise))((function(XI, aI) {
-         function KI(II) {
-           try {
-             fI(AI.next(II))
-           } catch (LI) {
-             aI(LI)
-           }
-         }
- 
-         function SI(II) {
-           try {
- ... (232 more removed lines; see GitHub link above)
+     var kV = FV(1414),
+       iV = FV.n(kV),
+       lV = FV(76),
+       fV = FV(7080),
+       KV = FV(1444);
```

#### 3. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L273` → after: `L15-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L15-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/151.js#L15-L29) · [Before (L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/151.js#L273)

```diff
-       return "object" === typeof II && null !== II
+       let {
+         locked: GV,
+         children: FV
+       } = VV;
+       const kV = (0, lV.useRef)(null),
+         yV = (0, fV.g)(kV, "y");
+       return (0, KV.jsx)("div", {
+         ref: kV,
+         className: iV()("CreateCustomLobbyBody", {
+           CreateCustomLobbyBodyMoreAbove: yV.before,
+           CreateCustomLobbyBodyMoreBelow: yV.after
+         }),
+         "data-pad-ignore": GV || void 0,
+         children: FV
+       })
```

#### 4. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L277-L279` → after: `L53-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L53-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/151.js#L53-L75) · [Before (L277-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/151.js#L277-L279)

```diff
-       return hI(II.target.files).map((function(II) {
-         return yI(II)
-       }))
+       const GV = {
+         requested: !1,
+         closed: !1,
+         requestClose: () => {}
+       };
+       KV.NotificationProvider.showCustomPopup({
+         body: FV => (0, eV.jsx)(YV, {
+           flow: GV,
+           close: FV,
+           ...VV
+         }),
+         middleScreenPopupClassName: "CreateCustomLobbyPopup",
+         ignoreBackgroundPress: !0,
+         onExitButton: () => {
+           GV.requestClose("x")
+         },
+ ... (7 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L283-L313` → after: `L79-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L79-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/151.js#L79-L106) · [Before (L283-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/151.js#L283-L313)

```diff
-       return KI(this, void 0, void 0, (function() {
-         return SI(this, (function(LI) {
-           switch (LI.label) {
-             case 0:
-               return [4, Promise.all(II.map((function(II) {
-                 return II.getFile()
-               })))];
-             case 1:
-               return [2, LI.sent().map((function(II) {
-                 return yI(II)
-               }))]
-           }
-         }))
-       }))
-     }
- 
- ... (15 more removed lines; see GitHub link above)
+       let {
+         flow: GV,
+         close: FV,
+         onCreating: KV,
+         onCreated: gV,
+         onFailedClosed: YV,
+         join: wV
+       } = VV;
+       const {
+         t: oV
+       } = (0, fV.D)(), [OV, tV] = (0, iV.useState)(kV.u), [qV, AV] = (0, iV.useState)(!1), [TV, cV] = (0, iV.useState)(!1), [pV, aV] = (0, iV.useState)(""), BV = (0, iV.useRef)(performance.now()), mV = (0, LV.d)();
+       (0, iV.useEffect)((() => {
+         (0, RV.w)()
+       }), []);
+       const DV = () => (performance.now() - BV.current) / 1e3,
+         CV = VV => ({
+ ... (12 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L315-L391` → after: `L108-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L108-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/151.js#L108-L116) · [Before (L315-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/151.js#L315-L391)

```diff
-         }))
-       }))
-     }
- 
-     function BI(II) {
-       return II.filter((function(II) {
-         return -1 === TI.indexOf(II.name)
-       }))
-     }
- 
-     function hI(II) {
-       if (null === II) return [];
-       for (var LI = [], eI = 0; eI < II.length; eI++) {
-         var AI = II[eI];
-         LI.push(AI)
-       }
- ... (61 more removed lines; see GitHub link above)
+         }),
+         UV = VV => {
+           (0, RV.h)(VV, DV()), GV.requested = !0, cV(!0), KV(!0), aV(""), (0, RV.s)(OV), lV.d.createPersonalWorld(OV).then((VV => {
+             KV(!1);
+             const kV = gV(VV);
+             !GV.closed && mV.current ? (FV(), wV(VV)) : kV || (0, RV.m)("tX")
+           }), (VV => {
+             if (console.error("Failed to create personal world:", VV), KV(!1), GV.requested = !1, GV.closed || !mV.current) return (0, RV.m)("none"), void YV(VV);
+             aV(VV.message), cV(!1)
```

#### 7. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L393-L409` → after: `L118-L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L118-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/151.js#L118-L198) · [Before (L393-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/151.js#L393-L409)

```diff
-         }()
-       }))
-     }
- 
-     function mI(II) {
-       return KI(this, void 0, void 0, (function() {
-         return SI(this, (function(LI) {
-           return [2, new Promise((function(LI, eI) {
-             II.file((function(eI) {
-               var AI = yI(eI, II.fullPath);
-               LI(AI)
-             }), (function(II) {
-               eI(II)
-             }))
-           }))]
-         }))
- ... (1 more removed lines; see GitHub link above)
+         };
+       (0, iV.useLayoutEffect)((() => {
+         GV.requestClose = VV => {
+           if (GV.requested || pV) return (0, RV.h)(VV, DV()), void FV();
+           UV(VV)
+         }
+       }));
+       const JV = (0, RV.e)(OV, oV);
+       return (0, eV.jsxs)("div", {
+         className: "CreateCustomLobby FirstWorldSetup",
+         children: [(0, eV.jsx)(MV.d, {
+           children: oV("homePage:myWorld")
+         }), (0, eV.jsxs)("div", {
+           className: "FirstWorldSetupLead",
+           children: [(0, eV.jsx)("div", {
+             className: "FirstWorldSetupSummary",
+ ... (65 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L411` → after: `L200-L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L200-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/151.js#L200-L211) · [Before (L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/151.js#L411)

```diff
-     var UI = eI(7892);
+   },
+   8036: (VV, GV, FV) => {
+     FV.d(GV, {
+       e: () => dV
+     });
+     var kV = FV(1414),
+       iV = FV.n(kV),
+       lV = FV(7126),
+       fV = FV(1565),
+       KV = FV(1649),
+       yV = FV(1444);
+     const IV = [...lV.k, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];
```

#### 9. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L414-L431` → after: `L214-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L214-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/151.js#L214-L240) · [Before (L414-L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/151.js#L414-L431)

```diff
-       return function(II) {
-         if (Array.isArray(II)) return OI(II)
-       }(II) || function(II) {
-         if ("undefined" !== typeof Symbol && null != II[Symbol.iterator] || null != II["@@iterator"]) return Array.from(II)
-       }(II) || DI(II) || function() {
-         throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
-       }()
-     }
- 
-     function WI(II, LI) {
-       var eI = Object.keys(II);
-       if (Object.getOwnPropertySymbols) {
-         var AI = Object.getOwnPropertySymbols(II);
-         LI && (AI = AI.filter((function(LI) {
-           return Object.getOwnPropertyDescriptor(II, LI).enumerable
-         }))), eI.push.apply(eI, AI)
- ... (2 more removed lines; see GitHub link above)
+       const {
+         disabled: GV,
+         hideWrapper: FV
+       } = VV, {
+         t: kV
+       } = (0, fV.D)(), iV = (VV.advancedMode ? IV.map((GV => [GV, VV.callbacks[GV]])) : lV.k.map((GV => [GV, VV.callbacks[GV]]))).map((VV => {
+         let [FV, kV] = VV;
+         return (0, yV.jsx)(XV, {
+           plugin: FV,
+           callbacks: kV,
+           disabled: GV
+         }, FV)
+       }));
+       return FV ? (0, yV.jsx)("div", {
+         className: "PluginsGrid",
+         children: iV
+ ... (11 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L435-L492` → after: `L244-L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L244-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/151.js#L244-L285) · [Before (L435-L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/151.js#L435-L492)

```diff
-       for (var LI = 1; LI < arguments.length; LI++) {
-         var eI = null != arguments[LI] ? arguments[LI] : {};
-         LI % 2 ? WI(Object(eI), !0).forEach((function(LI) {
-           lI(II, LI, eI[LI])
-         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(II, Object.getOwnPropertyDescriptors(eI)) : WI(Object(eI)).forEach((function(LI) {
-           Object.defineProperty(II, LI, Object.getOwnPropertyDescriptor(eI, LI))
-         }))
-       }
-       return II
-     }
- 
-     function lI(II, LI, eI) {
-       return LI in II ? Object.defineProperty(II, LI, {
-         value: eI,
-         enumerable: !0,
-         configurable: !0,
- ... (42 more removed lines; see GitHub link above)
+       let {
+         plugin: GV,
+         callbacks: {
+           isEnabled: FV,
+           Um: kV
+         },
+         disabled: lV
+       } = VV;
+       const {
+         t: IV
+       } = (0, fV.D)(), dV = FV();
+       return (0, yV.jsxs)(KV.e, {
+         level: 2,
+         className: iV()("PluginCard", {
+           PluginCardEnabled: dV,
+           PluginCardDisabledForm: lV
+ ... (26 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L494-L516` → after: `L287-L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L287-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/151.js#L287-L294) · [Before (L494-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/151.js#L494-L516)

```diff
-     var MI = "file-invalid-type",
-       NI = "file-too-large",
-       ZI = "file-too-small",
-       jI = "too-many-files",
-       QI = function(II) {
-         II = Array.isArray(II) && 1 === II.length ? II[0] : II;
-         var LI = Array.isArray(II) ? "one of ".concat(II.join(", ")) : II;
-         return {
-           code: MI,
-           message: "File type must be ".concat(LI)
-         }
-       },
-       iI = function(II) {
-         return {
-           code: NI,
-           message: "File is larger than ".concat(II, " ").concat(1 === II ? "byte" : "bytes")
- ... (7 more removed lines; see GitHub link above)
+     const MV = {
+         fallDamage: "classic:enableFallDamage",
+         tpRequests: "classic:enableTpRequests",
+         spawnProtection: "classic:enableSpawnProtection",
+         spawnReset: "classic:enableSpawnReset",
+         smpMarketplace: "classic:enableSmpMarketplace",
+         survivalGuns: "classic:enableSurvivalGuns",
+         dayNight: "classic:enableDayNight"
```

#### 12. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L519-L563` → after: `L297-L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L297-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/151.js#L297-L303) · [Before (L519-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/151.js#L519-L563)

```diff
-         code: jI,
-         message: "Too many files"
-       };
- 
-     function xI(II, LI) {
-       var eI = "application/x-moz-file" === II.type || (0, UI.b)(II, LI);
-       return [eI, eI ? null : QI(LI)]
-     }
- 
-     function YI(II, LI, eI) {
-       if (rI(II.size))
-         if (rI(LI) && rI(eI)) {
-           if (II.size > eI) return [!1, iI(eI)];
-           if (II.size < LI) return [!1, VI(LI)]
-         } else {
-           if (rI(LI) && II.size < LI) return [!1, VI(LI)];
- ... (29 more removed lines; see GitHub link above)
+         fallDamage: "classic:enableFallDamageDescription",
+         tpRequests: "classic:enableTpRequestsDescription",
+         spawnProtection: "classic:enableSpawnProtectionDescription",
+         spawnReset: "classic:enableSpawnResetDescription",
+         smpMarketplace: "classic:enableSmpMarketplaceDescription",
+         survivalGuns: "classic:enableSurvivalGunsDescription",
+         dayNight: "classic:enableDayNightDescription"
```

#### 13. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L565-L577` → after: `L305-L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L305-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/151.js#L305-L317) · [Before (L565-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/151.js#L565-L577)

```diff
-     }
- 
-     function PI(II) {
-       return "audio/*" === II || "video/*" === II || "image/*" === II || "text/*" === II || /\w+\/[-+.\w]+/g.test(II)
-     }
- 
-     function bI(II) {
-       return /^.*\.[\w]+$/.test(II)
-     }
-     var kI = ["children"],
-       oI = ["open"],
-       IL = ["refKey", "role", "onKeyDown", "onFocus", "onBlur", "onClick", "onDragEnter", "onDragOver", "onDragLeave", "onDrop"],
-       LL = ["refKey", "onChange", "onClick"];
+   },
+   38876: (VV, GV, FV) => {
+     FV.d(GV, {
+       d: () => dV,
+       f: () => XV
+     });
+     var kV = FV(1649),
+       iV = (FV(76), FV(1414)),
+       lV = FV.n(iV),
+       fV = FV(7126),
+       KV = FV(481),
+       yV = FV(1565),
+       IV = FV(1444);
```

#### 14. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L580-L637` → after: `L320-L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L320-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/151.js#L320-L354) · [Before (L580-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/151.js#L580-L637)

```diff
-       return function(II) {
-         if (Array.isArray(II)) return aL(II)
-       }(II) || function(II) {
-         if ("undefined" !== typeof Symbol && null != II[Symbol.iterator] || null != II["@@iterator"]) return Array.from(II)
-       }(II) || XL(II) || function() {
-         throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
-       }()
-     }
- 
-     function AL(II, LI) {
-       return function(II) {
-         if (Array.isArray(II)) return II
-       }(II) || function(II, LI) {
-         var eI = null == II ? null : "undefined" !== typeof Symbol && II[Symbol.iterator] || II["@@iterator"];
-         if (null == eI) return;
-         var AI, XI, aI = [],
- ... (42 more removed lines; see GitHub link above)
+       let {
+         value: GV,
+         onChange: FV,
+         showAll: iV,
+         disabled: dV = !1
+       } = VV;
+       const {
+         t: XV
+       } = (0, yV.D)();
+       return (0, IV.jsxs)("div", {
+         className: lV()("BloxdForm GamemodeForm", {
+           BasicOptions: !iV
+         }),
+         children: [(0, IV.jsx)("div", {
+           className: "SectionTitle",
+           children: XV("classic:defaultGamemode")
+ ... (19 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L641-L653` → after: `L358-L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L358-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/151.js#L358-L359) · [Before (L641-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/151.js#L641-L653)

```diff
-       for (var LI = 1; LI < arguments.length; LI++) {
-         var eI = null != arguments[LI] ? arguments[LI] : {};
-         LI % 2 ? KL(Object(eI), !0).forEach((function(LI) {
-           fL(II, LI, eI[LI])
-         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(II, Object.getOwnPropertyDescriptors(eI)) : KL(Object(eI)).forEach((function(LI) {
-           Object.defineProperty(II, LI, Object.getOwnPropertyDescriptor(eI, LI))
-         }))
-       }
-       return II
-     }
- 
-     function fL(II, LI, eI) {
-       return LI in II ? Object.defineProperty(II, LI, {
+       let {
+         mapTypes: GV,
```

#### 16. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L655-L1075` → after: `L361-L393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L361-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/151.js#L361-L393) · [Before (L655-L1075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/151.js#L655-L1075)

```diff
-         enumerable: !0,
-         configurable: !0,
-         writable: !0
-       }) : II[LI] = eI, II
-     }
- 
-     function GL(II, LI) {
-       if (null == II) return {};
-       var eI, AI, XI = function(II, LI) {
-         if (null == II) return {};
-         var eI, AI, XI = {},
-           aI = Object.keys(II);
-         for (AI = 0; AI < aI.length; AI++) eI = aI[AI], LI.indexOf(eI) >= 0 || (XI[eI] = II[eI]);
-         return XI
-       }(II, LI);
-       if (Object.getOwnPropertySymbols) {
- ... (405 more removed lines; see GitHub link above)
+         onChange: iV,
+         showAll: dV,
+         disabled: XV = !1,
+         children: MV
+       } = VV;
+       const {
+         t: LV
+       } = (0, yV.D)();
+       return (0, IV.jsxs)("div", {
+         className: lV()("BloxdForm MapTypeForm", {
+           BasicOptions: !dV
+         }),
+         children: [(0, IV.jsx)("div", {
+           className: "SectionTitle",
+           children: LV("customLobby:mapType")
+         }), (0, IV.jsx)(kV.e, {
+ ... (17 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L1078-L1116` → after: `L396-L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L396-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/151.js#L396-L398) · [Before (L1078-L1116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/151.js#L1078-L1116)

```diff
- 
-     function vL(II, LI) {
-       switch (LI.type) {
-         case "focus":
-           return SL(SL({}, II), {}, {
-             kF: !0
-           });
-         case "blur":
-           return SL(SL({}, II), {}, {
-             kF: !1
-           });
-         case "openDialog":
-           return SL(SL({}, TL), {}, {
-             isFileDialogActive: !0
-           });
-         case "closeDialog":
- ... (23 more removed lines; see GitHub link above)
+   },
+   8027: () => {},
+   38864: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/152.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/152.js` (69 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f)

#### 1. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L5-L18198` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L4-L6) · [Before (L5-L18198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/152.js#L5-L18198)

```diff
-   9047: function(II, LI, eI) {
-     var AI;
-     ! function() {
-       var XI, aI = 1e9,
-         KI = {
-           precision: 20,
-           rounding: 4,
-           toExpNeg: -7,
-           toExpPos: 21,
-           LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
-         },
-         SI = !0,
-         fI = "[DecimalError] ",
-         GI = fI + "Invalid argument: ",
-         uI = fI + "Exponent out of range: ",
-         yI = Math.floor,
- ... (18178 more removed lines; see GitHub link above)
+   9721: (VV, GV, FV) => {
+     FV.r(GV), FV.d(GV, {
+       default: () => UG
```

#### 2. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L18200-L18399` → after: `L8-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L8-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L8-L32) · [Before (L18200-L18399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/152.js#L18200-L18399)

```diff
-     var va = eI(9068),
-       ca = eI(8934);
- 
-     function Ja(II) {
-       for (var LI = II.length, eI = new Array(LI); --LI >= 0;) eI[LI] = LI;
-       return eI
-     }
- 
-     function Ba(II, LI) {
-       return II[LI]
-     }
- 
-     function ha(II) {
-       const LI = [];
-       return LI.key = II, LI
-     }
- ... (184 more removed lines; see GitHub link above)
+     FV(7981);
+     var kV = FV(76),
+       iV = FV(2054),
+       lV = FV(7972),
+       fV = FV(1565),
+       KV = FV(1897),
+       yV = FV(1988),
+       IV = FV(1979),
+       dV = FV(1463),
+       XV = FV(1472),
+       MV = FV(1186),
+       LV = FV(9727),
+       jV = FV(9733),
+       RV = FV(7969),
+       eV = FV(9741),
+       gV = (FV(9736), FV(9755)),
+ ... (9 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L18402-L18448` → after: `L35-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L35-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L35-L55) · [Before (L18402-L18448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/152.js#L18402-L18448)

```diff
-       var LI = KK(II, 2),
-         eI = LI[0],
-         AI = LI[1],
-         XI = eI,
-         aI = AI;
-       return eI > AI && (XI = AI, aI = eI), [XI, aI]
-     }
- 
-     function uK(II, LI, eI) {
-       if (II.lte(0)) return new(Ya())(0);
-       var AI = XK.getDigitCount(II.toNumber()),
-         XI = new(Ya())(10).pow(AI),
-         aI = II.div(XI),
-         KI = 1 !== AI ? .05 : .1,
-         SI = new(Ya())(Math.ceil(aI.div(KI).toNumber())).add(eI).mul(KI).mul(XI);
-       return LI ? SI : new(Ya())(Math.ceil(SI))
- ... (31 more removed lines; see GitHub link above)
+       let {
+         canEdit: GV
+       } = VV;
+       const {
+         t: FV
+       } = (0, fV.D)();
+       return (0, TV.jsxs)(wV.e, {
+         level: 2,
+         surface: "panel",
+         className: "StudioMonetiseSection StudioMonetiseNoGames",
+         children: [(0, TV.jsx)(KV.e, {
+           name: "gamepad"
+         }), (0, TV.jsx)("p", {
+           children: FV(GV ? "creatorMonetise:noGames" : "creatorMonetise:noGamesDev")
+         }), GV && (0, TV.jsxs)(YV.LinkPreserveSearch, {
+           className: "StudioMonetiseLink StudioMonetiseNoGamesLink",
+ ... (5 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L18517-L18521` → after: `L60-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L60-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L60-L98) · [Before (L18517-L18521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/152.js#L18517-L18521)

```diff
-       return pK = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(II) {
-         return typeof II
-       } : function(II) {
-         return II && "function" == typeof Symbol && II.constructor === Symbol && II !== Symbol.prototype ? "symbol" : typeof II
-       }, pK(II)
+       let {
+         game: GV
+       } = VV;
+       const {
+         t: FV
+       } = (0, fV.D)(), kV = GV.products.filter((VV => "membership" === VV.kind)).length, iV = GV.products.filter(gV.f).length, lV = GV.products.filter(qV.v).length;
+       return (0, TV.jsx)("li", {
+         children: (0, TV.jsxs)(YV.LinkPreserveSearch, {
+           className: "StudioMonetiseGame",
+           to: (0, AV.d)(GV.schematicId),
+           children: [(0, TV.jsxs)("span", {
+             className: "StudioMonetiseGameText",
+             children: [(0, TV.jsx)("span", {
+               className: "StudioMonetiseGameTitle",
+               children: GV.published ? GV.name : FV("creatorMonetise:gameDraft", {
+                 name: GV.name
+ ... (23 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L18525-L18544` → after: `L102-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L102-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L102-L154) · [Before (L18525-L18544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/152.js#L18525-L18544)

```diff
-       return function(II) {
-         if (Array.isArray(II)) return dK(II)
-       }(II) || function(II) {
-         if ("undefined" !== typeof Symbol && null != II[Symbol.iterator] || null != II["@@iterator"]) return Array.from(II)
-       }(II) || function(II, LI) {
-         if (!II) return;
-         if ("string" === typeof II) return dK(II, LI);
-         var eI = Object.prototype.toString.call(II).slice(8, -1);
-         "Object" === eI && II.constructor && (eI = II.constructor.name);
-         if ("Map" === eI || "Set" === eI) return Array.from(II);
-         if ("Arguments" === eI || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(eI)) return dK(II, LI)
-       }(II) || function() {
-         throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
-       }()
-     }
- 
- ... (4 more removed lines; see GitHub link above)
+       let {
+         owner: GV,
+         justAccepted: FV,
+         state: kV
+       } = VV;
+       const {
+         t: iV
+       } = (0, fV.D)(), lV = null === GV, IV = "loaded" === kV.status ? kV.data : null, dV = null === IV ? 0 : (0, tV.c)(IV);
+       return (0, TV.jsxs)(TV.Fragment, {
+         children: [FV && (0, TV.jsxs)("div", {
+           className: "StudioMonetiseNotice StudioMonetiseNoticeSuccess",
+           children: [(0, TV.jsx)(KV.e, {
+             name: "circle-check"
+           }), iV("creatorMonetise:accepted")]
+         }), "monetiseRevoked" === (null === GV || void 0 === GV ? void 0 : GV.tab) && (0, TV.jsxs)("div", {
+           className: "StudioMonetiseNotice",
+ ... (37 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L18547-L18555` → after: `L178-L192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L178-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L178-L192) · [Before (L18547-L18555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/152.js#L18547-L18555)

```diff
-     function CK(II, LI) {
-       var eI = Object.keys(II);
-       if (Object.getOwnPropertySymbols) {
-         var AI = Object.getOwnPropertySymbols(II);
-         LI && (AI = AI.filter((function(LI) {
-           return Object.getOwnPropertyDescriptor(II, LI).enumerable
-         }))), eI.push.apply(eI, AI)
-       }
-       return eI
+     function rV() {
+       const {
+         t: VV
+       } = (0, fV.D)(), {
+         userContext: GV
+       } = (0, XV.e)(), FV = GV.isLoggedIn();
+       return (0, TV.jsx)(IV.W, {
+         className: "StudioMonetiseFix",
+         onClick: () => {
+           FV ? CV.f.openAccountSettings() : (0, UV.d)({
+             titleKey: "creatorMonetise:logInTitle"
+           })
+         },
+         children: VV(FV ? "creatorMonetise:accountLoginLink" : "creatorMonetise:accountLoginLogIn")
+       })
```

#### 7. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L18559-L18564` → after: `L196-L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L196-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L196-L229) · [Before (L18559-L18564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/152.js#L18559-L18564)

```diff
-       for (var LI = 1; LI < arguments.length; LI++) {
-         var eI = null != arguments[LI] ? arguments[LI] : {};
-         LI % 2 ? CK(Object(eI), !0).forEach((function(LI) {
-           mK(II, LI, eI[LI])
-         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(II, Object.getOwnPropertyDescriptors(eI)) : CK(Object(eI)).forEach((function(LI) {
-           Object.defineProperty(II, LI, Object.getOwnPropertyDescriptor(eI, LI))
+       let {
+         status: GV,
+         isOwn: FV
+       } = VV;
+       const {
+         t: kV
+       } = (0, fV.D)();
+       return (0, TV.jsx)("ul", {
+         className: "StudioMonetiseRequirementList",
+         children: RV.f.map((VV => {
+           const iV = GV.requirements[VV];
+           return (0, TV.jsxs)(wV.e, {
+             level: 2,
+             surface: "card",
+             as: "li",
+             className: DV()("StudioMonetiseRequirement", {
+ ... (18 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L18566-L18592` → after: `L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L231) · [Before (L18566-L18592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/152.js#L18566-L18592)

```diff
-       }
-       return II
-     }
- 
-     function mK(II, LI, eI) {
-       return (LI = function(II) {
-         var LI = function(II, LI) {
-           if ("object" != pK(II) || !II) return II;
-           var eI = II[Symbol.toPrimitive];
-           if (void 0 !== eI) {
-             var AI = eI.call(II, LI || "default");
-             if ("object" != pK(AI)) return AI;
-             throw new TypeError("@@toPrimitive must return a primitive value.")
-           }
-           return ("string" === LI ? String : Number)(II)
-         }(II, "string");
- ... (11 more removed lines; see GitHub link above)
+       })
```

#### 9. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L18595-L18697` → after: `L234-L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L234-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L234-L261) · [Before (L18595-L18697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/152.js#L18595-L18697)

```diff
-     function sK(II, LI, eI, AI) {
-       var XI = Oa()(II, (function(II) {
-         return UK(II, LI)
-       }));
-       if ("number" === eI) {
-         var aI = XI.filter((function(II) {
-           return (0, JK.y)(II) || parseFloat(II)
-         }));
-         return aI.length ? [Ca()(aI), za()(aI)] : [1 / 0, -1 / 0]
-       }
-       return (AI ? XI.filter((function(II) {
-         return !ma()(II)
-       })) : XI).map((function(II) {
-         return (0, JK.w)(II) || II instanceof Date ? II : ""
-       }))
-     }
- ... (87 more removed lines; see GitHub link above)
+     function WV(VV) {
+       let {
+         status: GV,
+         isOwn: FV,
+         onAccepted: iV
+       } = VV;
+       const {
+         t: yV
+       } = (0, fV.D)(), [dV, MV] = (0, kV.useState)(!1), [jV, eV] = (0, kV.useState)(!1), [gV, YV] = (0, kV.useState)(!1), oV = null !== GV.agreement, {
+         unmetCount: OV,
+         canAccept: tV
+       } = (0, RV.r)(GV, FV), qV = function(VV) {
+         return 0 === VV ? null : 1 === VV ? "creatorMonetise:acceptNeedsOne" : "creatorMonetise:acceptNeedsBoth"
+       }(OV), {
+         userContext: AV
+       } = (0, XV.e)();
+ ... (12 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L18699-L18731` → after: `L263-L310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L263-L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L263-L310) · [Before (L18699-L18731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/152.js#L18699-L18731)

```diff
-             }
-           }
-         return aI
-       },
-       nK = function(II) {
-         var LI = II.barGap,
-           eI = II.barCategoryGap,
-           AI = II.bandSize,
-           XI = II.sizeList,
-           aI = void 0 === XI ? [] : XI,
-           KI = II.maxBarSize,
-           SI = aI.length;
-         if (SI < 1) return null;
-         var fI, GI = (0, JK.k)(LI, AI, 0, !0),
-           uI = [];
-         if (aI[0].barSize === +aI[0].barSize) {
- ... (17 more removed lines; see GitHub link above)
+             }), (0, TV.jsx)("h1", {
+               className: "StudioMonetiseHeroTitle",
+               children: FV ? yV("creatorMonetise:onboardingTitle") : (0, RV.l)(yV, GV)
+             })]
+           }), (0, TV.jsx)("ul", {
+             className: "StudioMonetisePerks",
+             children: uV.map((VV => {
+               let {
+                 id: GV,
+                 icon: FV,
+                 titleKey: kV,
+                 bodyKey: iV
+               } = VV;
+               return (0, TV.jsxs)(wV.e, {
+                 level: 2,
+                 surface: "card",
+ ... (32 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L18733-L19001` → after: `L312-L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L312-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L312-L326) · [Before (L18733-L19001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/152.js#L18733-L19001)

```diff
-               AI = [].concat(zK(II), [eI]);
-             return vI = AI[AI.length - 1].position, LI.stackList && LI.stackList.length && LI.stackList.forEach((function(II) {
-               AI.push({
-                 item: II,
-                 position: vI
-               })
-             })), AI
-           }), uI)
-         } else {
-           var cI = (0, JK.k)(eI, AI, 0, !0);
-           AI - 2 * cI - (SI - 1) * GI <= 0 && (GI = 0);
-           var JI = (AI - 2 * cI - (SI - 1) * GI) / SI;
-           JI > 1 && (JI >>= 0);
-           var BI = KI === +KI ? Math.min(JI, KI) : JI;
-           fI = aI.reduce((function(II, LI, eI) {
-             var AI = [].concat(zK(II), [{
- ... (253 more removed lines; see GitHub link above)
+               children: [(0, TV.jsx)(KV.e, {
+                 name: tV ? RV.o.icon : "lock"
+               }), yV(null !== qV && void 0 !== qV ? qV : RV.o.labelKey)]
+             }), gV && (0, TV.jsx)("div", {
+               className: "StudioMonetiseAcceptError",
+               children: yV("creatorMonetise:enableFailed")
+             })]
+           })]
+         }), dV && (0, TV.jsx)(LV.b, {
+           close: () => {
+             MV(!1)
+           },
+           mode: {
+             kind: "accept",
+             onAccepted: iV
```

#### 12. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L19003-L19023` → after: `L328-L345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L328-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L328-L345) · [Before (L19003-L19023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/152.js#L19003-L19023)

```diff
-         },
-         positive: function(II) {
-           var LI = II.length;
-           if (!(LI <= 0))
-             for (var eI = 0, AI = II[0].length; eI < AI; ++eI)
-               for (var XI = 0, aI = 0; aI < LI; ++aI) {
-                 var KI = Na()(II[aI][eI][1]) ? II[aI][eI][0] : II[aI][eI][1];
-                 KI >= 0 ? (II[aI][eI][0] = XI, II[aI][eI][1] = XI + KI, XI = II[aI][eI][1]) : (II[aI][eI][0] = 0, II[aI][eI][1] = 0)
-               }
-         }
-       },
-       tK = function(II, LI, eI) {
-         var AI = LI.map((function(II) {
-             return II.props.dataKey
-           })),
-           XI = qK[eI],
- ... (5 more removed lines; see GitHub link above)
+         })]
+       })
+     }
+     var vV = FV(1870),
+       SV = FV(8051);
+     const PV = [{
+       icon: "store",
+       key: "creatorPayout:helpStores"
+     }, {
+       icon: "globe",
+       key: "creatorPayout:helpServers"
+     }, {
+       icon: "rocket-launch",
+       key: "creatorPayout:helpMarketing"
+     }, {
+       icon: "house",
+ ... (2 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L19025-L19111` → after: `L347-L351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L347-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L347-L351) · [Before (L19025-L19111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/152.js#L19025-L19111)

```diff
-             function XI(XI) {
-               var aI, KI, SI = Array.from(II.apply(this, arguments), ha),
-                 fI = SI.length,
-                 GI = -1;
-               for (const II of XI)
-                 for (aI = 0, ++GI; aI < fI; ++aI)(SI[aI][GI] = [0, +AI(II, SI[aI].key, GI, XI)]).data = II;
-               for (aI = 0, KI = (0, va.c)(LI(SI)); aI < fI; ++aI) SI[KI[aI]].index = aI;
-               return eI(SI, KI), SI
-             }
-             return XI.keys = function(LI) {
-               return arguments.length ? (II = "function" === typeof LI ? LI : (0, ca.c)(Array.from(LI)), XI) : II
-             }, XI.value = function(II) {
-               return arguments.length ? (AI = "function" === typeof II ? II : (0, ca.c)(+II), XI) : AI
-             }, XI.order = function(II) {
-               return arguments.length ? (LI = null == II ? Ja : "function" === typeof II ? II : (0, ca.c)(Array.from(II)), XI) : LI
-             }, XI.offset = function(II) {
- ... (71 more removed lines; see GitHub link above)
+     function HV() {
+       const {
+         t: VV
+       } = (0, fV.D)(), [GV, FV] = (0, kV.useState)(!1), iV = () => {
+         FV(!1)
```

#### 14. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L19113-L19129` → after: `L353-L399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L353-L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L353-L399) · [Before (L19113-L19129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/152.js#L19113-L19129)

```diff
- 
-     function bK(II) {
-       var LI = II.axis,
-         eI = II.ticks,
-         AI = II.bandSize,
-         XI = II.entry,
-         aI = II.index,
-         KI = II.dataKey;
-       if ("category" === LI.type) {
-         if (!LI.allowDuplicatedCategory && LI.dataKey && !ma()(XI[LI.dataKey])) {
-           var SI = (0, JK.d)(eI, "value", XI[LI.dataKey]);
-           if (SI) return SI.coordinate + AI / 2
-         }
-         return eI[aI] ? eI[aI].coordinate + AI / 2 : null
-       }
-       var fI = UK(XI, ma()(KI) ? LI.dataKey : KI);
- ... (1 more removed lines; see GitHub link above)
+       return (0, TV.jsxs)(TV.Fragment, {
+         children: [(0, TV.jsx)("button", {
+           type: "button",
+           className: "CreatorPayoutHelpButton",
+           "aria-label": VV("creatorPayout:help"),
+           onClick: () => {
+             FV(!0)
+           },
+           children: (0, TV.jsx)(KV.e, {
+             name: "circle-question"
+           })
+         }), GV && (0, TV.jsx)(vV.i, {
+           close: iV,
+           exitButton: !0,
+           tone: "neutral",
+           title: "creatorPayout:helpTitle",
+ ... (31 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L19131-L19242` → after: `L401-L412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L401-L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L401-L412) · [Before (L19131-L19242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/152.js#L19131-L19242)

```diff
-     var kK = function(II) {
-         var LI = II.axis,
-           eI = II.ticks,
-           AI = II.offset,
-           XI = II.bandSize,
-           aI = II.entry,
-           KI = II.index;
-         if ("category" === LI.type) return eI[KI] ? eI[KI].coordinate + AI : null;
-         var SI = UK(aI, LI.dataKey, LI.domain[KI]);
-         return ma()(SI) ? null : LI.scale(SI) - XI / 2 + AI
-       },
-       oK = function(II) {
-         var LI = II.numericAxis,
-           eI = LI.scale.domain();
-         if ("number" === LI.type) {
-           var AI = Math.min(eI[0], eI[1]),
- ... (96 more removed lines; see GitHub link above)
+     var nV = FV(7231);
+     const xV = 110.01100110011001,
+       sV = xV / .23,
+       NV = 5.99;
+     const zV = [50, 100, 150, 250, 500, 750, 1e3],
+       bV = [{
+         fromUsd: 1e3,
+         stepUsd: 250
+       }, {
+         fromUsd: 1e4,
+         stepUsd: 1e3
+       }];
```

#### 16. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L19245-L19249` → after: `L415-L421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L415-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L415-L421) · [Before (L19245-L19249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/152.js#L19245-L19249)

```diff
-       return XI = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(II) {
-         return typeof II
-       } : function(II) {
-         return II && "function" == typeof Symbol && II.constructor === Symbol && II !== Symbol.prototype ? "symbol" : typeof II
-       }, XI(II)
+       const GV = zV.find((GV => GV > VV));
+       if (void 0 !== GV) return GV;
+       const {
+         fromUsd: FV,
+         stepUsd: kV
+       } = bV.reduce(((GV, FV) => FV.fromUsd <= VV ? FV : GV));
+       return FV + (Math.floor((VV - FV) / kV) + 1) * kV
```

#### 17. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L19252-L19260` → after: `L424-L425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L424-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L424-L425) · [Before (L19252-L19260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/152.js#L19252-L19260)

```diff
-     function aI(II, LI) {
-       var eI = Object.keys(II);
-       if (Object.getOwnPropertySymbols) {
-         var AI = Object.getOwnPropertySymbols(II);
-         LI && (AI = AI.filter((function(LI) {
-           return Object.getOwnPropertyDescriptor(II, LI).enumerable
-         }))), eI.push.apply(eI, AI)
-       }
-       return eI
+     function QV(VV) {
+       return Math.round(VV * sV)
```

#### 18. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L19264-L19270` → after: `L429-L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L429-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L429-L437) · [Before (L19264-L19270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/152.js#L19264-L19270)

```diff
-       for (var LI = 1; LI < arguments.length; LI++) {
-         var eI = null != arguments[LI] ? arguments[LI] : {};
-         LI % 2 ? aI(Object(eI), !0).forEach((function(LI) {
-           SI(II, LI, eI[LI])
-         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(II, Object.getOwnPropertyDescriptors(eI)) : aI(Object(eI)).forEach((function(LI) {
-           Object.defineProperty(II, LI, Object.getOwnPropertyDescriptor(eI, LI))
-         }))
+       const GV = [];
+       for (let FV = hV(0);; FV = hV(FV)) {
+         const kV = QV(FV),
+           iV = VV >= kV;
+         if (GV.push({
+             payoutUsd: FV,
+             barSuperGems: kV,
+             reached: iV
+           }), !iV) return GV
```

#### 19. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L19295-L19426` → after: `L440-L450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L440-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L440-L450) · [Before (L19295-L19426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/152.js#L19295-L19426)

```diff
-     var fI = {
-         widthCache: {},
-         cacheCount: 0
-       },
-       GI = {
-         position: "absolute",
-         top: "-20000px",
-         left: 0,
-         padding: 0,
-         margin: 0,
-         border: "none",
-         whiteSpace: "pre"
-       },
-       uI = "recharts_measurement_span";
-     var yI = function(II) {
-         var LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
- ... (116 more removed lines; see GitHub link above)
+     var GG = FV(2603),
+       FG = FV(9974);
+     const kG = {
+       superGems: 0,
+       memberCoreDays: 0,
+       barPosition: 0,
+       rolledOver: 0,
+       periodStart: null,
+       milestones: VG(0),
+       transactions: []
+     };
```

#### 20. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L19428-L19445` → after: `L452-L473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L452-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L452-L473) · [Before (L19428-L19445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/152.js#L19428-L19445)

```diff
-     function mI(II, LI, eI) {
-       return II && II.length ? II.find((function(II) {
-         return II && ("function" === typeof LI ? LI(II) : fI()(II, LI)) === eI
-       })) : null
-     }
-     var UI = function(II) {
-         if (!II || !II.length) return null;
-         for (var LI = II.length, eI = 0, AI = 0, XI = 0, aI = 0, KI = 1 / 0, SI = -1 / 0, fI = 0, GI = 0, uI = 0; uI < LI; uI++) eI += fI = II[uI].cx || 0, AI += GI = II[uI].cy || 0, XI += fI * GI, aI += fI * fI, KI = Math.min(KI, fI), SI = Math.max(SI, fI);
-         var yI = LI * aI !== eI * eI ? (LI * XI - eI * AI) / (LI * aI - eI * eI) : 0;
-         return {
-           xmin: KI,
-           xmax: SI,
-           a: yI,
-           b: (AI - yI * eI) / LI
-         }
-       },
- ... (2 more removed lines; see GitHub link above)
+     function iG(VV, GV) {
+       let {
+         visible: FV,
+         fading: kV
+       } = GV;
+       const {
+         milestones: iV,
+         rolledOver: lV,
+         barPosition: fV
+       } = VV, KV = iV.length - 1, yV = Math.max(0, KV - (FV - 1)), IV = 0 === yV ? 0 : iV[yV - 1].payoutUsd, dV = 0 === yV ? 0 : iV[yV - 1].barSuperGems, XV = FV + kV, MV = [];
+       for (let qV = yV, AV = IV; MV.length < XV; qV++) {
+         var LV, jV;
+         const VV = qV < iV.length ? iV[qV] : null;
+         AV = null !== (LV = null === VV || void 0 === VV ? void 0 : VV.payoutUsd) && void 0 !== LV ? LV : hV(AV);
+         const GV = qV < KV ? "reached" : qV === KV ? "next" : "ahead",
+           kV = Math.max(0, MV.length + 1 - FV);
+ ... (6 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L19447-L19464` → after: `L475-L501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L475-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L475-L501) · [Before (L19447-L19464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/152.js#L19447-L19464)

```diff
-   },
-   8818: (II, LI, eI) => {
-     eI.d(LI, {
-       b: () => AI
-     });
-     var AI = {
-       isSsr: !("undefined" !== typeof window && window.document && window.document.createElement && window.setTimeout),
-       get: function(II) {
-         return AI[II]
-       },
-       set: function(II, LI) {
-         if ("string" === typeof II) AI[II] = LI;
-         else {
-           var eI = Object.keys(II);
-           eI && eI.length && eI.forEach((function(LI) {
-             AI[LI] = II[LI]
- ... (2 more removed lines; see GitHub link above)
+       const RV = VV => {
+           let GV = dV;
+           for (const [FV, kV] of MV.entries()) {
+             if (VV < kV.barSuperGems) return (0, GG.d)((FV + (VV - GV) / (kV.barSuperGems - GV)) / XV, 0, 1);
+             GV = kV.barSuperGems
+           }
+           return 1
+         },
+         eV = RV(fV),
+         gV = Math.min(eV, RV(lV)),
+         YV = Math.max(0, VV.superGems),
+         wV = (oV = VV.memberCoreDays, Math.round(oV * NV * xV / 7));
+       var oV;
+       const OV = YV + wV === 0 ? 0 : wV / (YV + wV),
+         tV = eV - gV;
+       return {
+ ... (11 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L19467-L19483` → after: `L504-L506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L504-L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L504-L506) · [Before (L19467-L19483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/152.js#L19467-L19483)

```diff
-   },
-   9086: (II, LI, eI) => {
-     eI.d(LI, {
-       d: () => AI
-     });
-     var AI = function(II, LI) {
-       var eI = II.alwaysShow,
-         AI = II.ifOverflow;
-       return eI && (AI = "extendDomain"), AI === LI
-     }
-   },
-   8296: (II, LI, eI) => {
-     eI.d(LI, {
-       e: () => AI
-     });
-     var AI = function(II, LI) {
- ... (1 more removed lines; see GitHub link above)
+ 
+     function lG(VV) {
+       return VV < 1e4 ? VV.toLocaleString() : (0, FG.b)(VV)
```

#### 23. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L19485-L19492` → after: `L508-L509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L508-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L508-L509) · [Before (L19485-L19492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/152.js#L19485-L19492)

```diff
-   },
-   9077: (II, LI, eI) => {
-     eI.d(LI, {
-       e: () => SI,
-       i: () => TI,
-       j: () => GI
-     });
-     eI(8293), eI(73), eI(8156);
+     var fG = FV(9981),
+       KG = FV(9986);
```

#### 24. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L19495-L19499` → after: `L512-L531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L512-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L512-L531) · [Before (L19495-L19499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/152.js#L19495-L19499)

```diff
-       return AI = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(II) {
-         return typeof II
-       } : function(II) {
-         return II && "function" == typeof Symbol && II.constructor === Symbol && II !== Symbol.prototype ? "symbol" : typeof II
-       }, AI(II)
+       let {
+         line: GV
+       } = VV;
+       const {
+         t: FV
+       } = (0, fV.D)(), kV = function(VV) {
+         return null !== VV.priceSuperGems && VV.barSuperGems < VV.priceSuperGems ? VV.priceSuperGems : null
+       }(GV);
+       return (0, TV.jsxs)("span", {
+         className: DV()("CreatorPayoutLineCount", {
+           CreatorPayoutLineCountLost: null !== kV && GV.barSuperGems <= 0
+         }),
+         children: [(0, TV.jsx)(JV.l, {}), null !== kV && (0, TV.jsx)("s", {
+           className: "CreatorPayoutLineStruck",
+           children: kV.toLocaleString()
+         }), GV.barSuperGems.toLocaleString(), null !== GV.reason && (0, TV.jsx)("span", {
+ ... (4 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L19503-L19508` → after: `L535-L540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L535-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L535-L540) · [Before (L19503-L19508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/152.js#L19503-L19508)

```diff
-       var eI = Object.keys(II);
-       if (Object.getOwnPropertySymbols) {
-         var AI = Object.getOwnPropertySymbols(II);
-         LI && (AI = AI.filter((function(LI) {
-           return Object.getOwnPropertyDescriptor(II, LI).enumerable
-         }))), eI.push.apply(eI, AI)
+       var FV, kV;
+       switch (GV.kind) {
+         case "adjustment":
+           return null !== (FV = GV.note) && void 0 !== FV ? FV : VV("creatorPayout:lineAdjustment");
+         case "superGemSale":
+           return null !== (kV = GV.productName) && void 0 !== kV ? kV : GV.sku
```

#### 26. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L19514-L19522` → after: `L588-L593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L588-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L588-L593) · [Before (L19514-L19522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/152.js#L19514-L19522)

```diff
-       for (var LI = 1; LI < arguments.length; LI++) {
-         var eI = null != arguments[LI] ? arguments[LI] : {};
-         LI % 2 ? XI(Object(eI), !0).forEach((function(LI) {
-           KI(II, LI, eI[LI])
-         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(II, Object.getOwnPropertyDescriptors(eI)) : XI(Object(eI)).forEach((function(LI) {
-           Object.defineProperty(II, LI, Object.getOwnPropertyDescriptor(eI, LI))
-         }))
-       }
-       return II
+       let {
+         children: GV
+       } = VV;
+       return (0, TV.jsx)(TV.Fragment, {
+         children: (0, nV.b)() && GV
+       })
```

#### 27. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L19526-L19543` → after: `L597-L600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L597-L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L597-L600) · [Before (L19526-L19543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/152.js#L19526-L19543)

```diff
-       return (LI = function(II) {
-         var LI = function(II, LI) {
-           if ("object" != AI(II) || !II) return II;
-           var eI = II[Symbol.toPrimitive];
-           if (void 0 !== eI) {
-             var XI = eI.call(II, LI || "default");
-             if ("object" != AI(XI)) return XI;
-             throw new TypeError("@@toPrimitive must return a primitive value.")
-           }
-           return ("string" === LI ? String : Number)(II)
-         }(II, "string");
-         return "symbol" == AI(LI) ? LI : LI + ""
-       }(LI)) in II ? Object.defineProperty(II, LI, {
-         value: eI,
-         enumerable: !0,
-         configurable: !0,
- ... (2 more removed lines; see GitHub link above)
+       return (0, TV.jsx)(dG, {
+         line: VV,
+         isOwn: FV
+       }, GV)
```

#### 28. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L19664-L19679` → after: `L603-L643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L603-L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L603-L643) · [Before (L19664-L19679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/152.js#L19664-L19679)

```diff
-     function zI(II, LI) {
-       if (null == II) return {};
-       var eI, AI, XI = function(II, LI) {
-         if (null == II) return {};
-         var eI = {};
-         for (var AI in II)
-           if (Object.prototype.hasOwnProperty.call(II, AI)) {
-             if (LI.indexOf(AI) >= 0) continue;
-             eI[AI] = II[AI]
-           } return eI
-       }(II, LI);
-       if (Object.getOwnPropertySymbols) {
-         var aI = Object.getOwnPropertySymbols(II);
-         for (AI = 0; AI < aI.length; AI++) eI = aI[AI], LI.indexOf(eI) >= 0 || Object.prototype.propertyIsEnumerable.call(II, eI) && (XI[eI] = II[eI])
-       }
-       return XI
+     function RG(VV) {
+       let {
+         progress: GV,
+         isOwn: FV
+       } = VV;
+       const {
+         t: iV
+       } = (0, fV.D)(), [lV, yV] = (0, kV.useState)(!1), {
+         transactions: IV
+       } = GV, dV = IV.slice(0, lV ? MG : XG);
+       return (0, TV.jsxs)("div", {
+         className: "CreatorPayoutSales",
+         children: [(0, TV.jsx)("h3", {
+           className: "CreatorPayoutSubTitle",
+           children: iV(null === GV.periodStart ? "creatorPayout:salesTitle" : "creatorPayout:salesTitleMonth")
+         }), 0 === IV.length && (0, TV.jsx)("p", {
+ ... (25 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L19683-L19687` → after: `L652-L657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L652-L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L652-L657) · [Before (L19683-L19687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/152.js#L19683-L19687)

```diff
-       return dI = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(II) {
-         return typeof II
-       } : function(II) {
-         return II && "function" == typeof Symbol && II.constructor === Symbol && II !== Symbol.prototype ? "symbol" : typeof II
-       }, dI(II)
+       let {
+         part: GV
+       } = VV;
+       return (0, TV.jsx)("span", {
+         className: eG[GV]
+       })
```

#### 30. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L19689-L19706` → after: `L659-L663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L659-L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L659-L663) · [Before (L19689-L19706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/152.js#L19689-L19706)

```diff
-     var CI = {
-         click: "onClick",
-         mousedown: "onMouseDown",
-         mouseup: "onMouseUp",
-         mouseover: "onMouseOver",
-         mousemove: "onMouseMove",
-         mouseout: "onMouseOut",
-         mouseenter: "onMouseEnter",
-         mouseleave: "onMouseLeave",
-         touchcancel: "onTouchCancel",
-         touchend: "onTouchEnd",
-         touchmove: "onTouchMove",
-         touchstart: "onTouchStart",
-         contextmenu: "onContextMenu",
-         dblclick: "onDoubleClick"
-       },
- ... (2 more removed lines; see GitHub link above)
+     var YG = FV(1990);
+     const wG = 4,
+       oG = {
+         visible: 7,
+         fading: 2
```

#### 31. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L19708-L19715` → after: `L665-L667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L665-L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L665-L667) · [Before (L19708-L19715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/152.js#L19708-L19715)

```diff
-       mI = null,
-       UI = null,
-       sI = function II(LI) {
-         if (LI === mI && Array.isArray(UI)) return UI;
-         var eI = [];
-         return HI.Children.forEach(LI, (function(LI) {
-           KI()(LI) || ((0, vI.isFragment)(LI) ? eI = eI.concat(II(LI.props.children)) : eI.push(LI))
-         })), UI = eI, mI = LI, eI
+       OG = {
+         visible: 3,
+         fading: 1
```

#### 32. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L19718-L19725` → after: `L705-L803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L705-L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L705-L803) · [Before (L19718-L19725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/152.js#L19718-L19725)

```diff
-     function WI(II, LI) {
-       var eI = [],
-         AI = [];
-       return AI = Array.isArray(LI) ? LI.map((function(II) {
-         return wI(II)
-       })) : [wI(LI)], sI(II).forEach((function(II) {
-         var LI = XI()(II, "type.displayName") || XI()(II, "type.name"); - 1 !== AI.indexOf(LI) && eI.push(II)
-       })), eI
+     function qG(VV) {
+       let {
+         track: GV
+       } = VV;
+       const {
+         t: FV
+       } = (0, fV.D)(), {
+         milestones: kV,
+         fill: iV,
+         filled: lV,
+         startUsd: yV,
+         fadeFrom: IV,
+         nextUsd: dV
+       } = GV, XV = kV.length, MV = {
+         transform: `translateX(${0===lV?"-100%":`max(${100*(lV-1)}%, -100% + ${wG}px)`})`
+       };
+ ... (83 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L19728-L19818` → after: `L806-L862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L806-L862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L806-L862) · [Before (L19728-L19818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/152.js#L19728-L19818)

```diff
-     function FI(II, LI) {
-       var eI = WI(II, LI);
-       return eI && eI[0]
-     }
-     var lI = function(II) {
-         if (!II || !II.props) return !1;
-         var LI = II.props,
-           eI = LI.width,
-           AI = LI.height;
-         return !(!(0, cI.y)(eI) || eI <= 0 || !(0, cI.y)(AI) || AI <= 0)
-       },
-       nI = ["a", "altGlyph", "altGlyphDef", "altGlyphItem", "animate", "animateColor", "animateMotion", "animateTransform", "circle", "clipPath", "color-profile", "cursor", "defs", "desc", "ellipse", "feBlend", "feColormatrix", "feComponentTransfer", "feComposite", "feConvolveMat … [truncated]
-       DI = function(II) {
-         return II && II.type && fI()(II.type) && nI.indexOf(II.type) >= 0
-       },
-       OI = function(II) {
- ... (75 more removed lines; see GitHub link above)
+     function AG(VV) {
+       let {
+         progress: GV,
+         joined: FV
+       } = VV;
+       const {
+         t: kV
+       } = (0, fV.D)(), iV = iG(GV, (0, MV.g)(dV.s) ? OG : oG), {
+         fill: lV,
+         unlockedUsd: yV
+       } = iV;
+       return (0, TV.jsxs)(TV.Fragment, {
+         children: [(0, TV.jsx)(qG, {
+           track: iV
+         }), FV && (0, TV.jsxs)("div", {
+           className: "CreatorPayoutFoot",
+ ... (41 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L19833-L19837` → after: `L866-L906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L866-L906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L866-L906) · [Before (L19833-L19837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/152.js#L19833-L19837)

```diff
-       return KI = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(II) {
-         return typeof II
-       } : function(II) {
-         return II && "function" == typeof Symbol && II.constructor === Symbol && II !== Symbol.prototype ? "symbol" : typeof II
-       }, KI(II)
+       let {
+         isOwn: GV,
+         joined: FV,
+         state: kV
+       } = VV;
+       const {
+         t: iV
+       } = (0, fV.D)();
+       let lV = kG;
+       return FV && (lV = "loaded" === kV.status ? kV.data : null), (0, TV.jsxs)(wV.e, {
+         level: 2,
+         surface: "panel",
+         as: "section",
+         className: "StudioMonetiseSection StudioMonetisePayout",
+         children: [(0, TV.jsxs)("div", {
+           className: "CreatorPayoutTitleRow",
+ ... (25 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L19841-L19848` → after: `L914-L916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L914-L916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L914-L916) · [Before (L19841-L19848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/152.js#L19841-L19848)

```diff
-       var eI = Object.keys(II);
-       if (Object.getOwnPropertySymbols) {
-         var AI = Object.getOwnPropertySymbols(II);
-         LI && (AI = AI.filter((function(LI) {
-           return Object.getOwnPropertyDescriptor(II, LI).enumerable
-         }))), eI.push.apply(eI, AI)
-       }
-       return eI
+       const FV = new Set(VV);
+       for (const kV of GV) FV.add(kV.product.schematicId);
+       return [...FV]
```

#### 36. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L19852-L19860` → after: `L920-L959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L920-L959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L920-L959) · [Before (L19852-L19860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/152.js#L19852-L19860)

```diff
-       for (var LI = 1; LI < arguments.length; LI++) {
-         var eI = null != arguments[LI] ? arguments[LI] : {};
-         LI % 2 ? SI(Object(eI), !0).forEach((function(LI) {
-           GI(II, LI, eI[LI])
-         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(II, Object.getOwnPropertyDescriptors(eI)) : SI(Object(eI)).forEach((function(LI) {
-           Object.defineProperty(II, LI, Object.getOwnPropertyDescriptor(eI, LI))
-         }))
-       }
-       return II
+       let {
+         game: {
+           schematicId: GV,
+           items: FV
+         },
+         assets: kV,
+         onProduct: iV,
+         onDeleted: lV
+       } = VV;
+       const {
+         t: yV
+       } = (0, fV.D)(), [{
+         product: IV,
+         gameName: dV,
+         ownerName: XV
+       }] = FV;
+ ... (24 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L19863-L19881` → after: `L962-L1021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L962-L1021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L962-L1021) · [Before (L19863-L19881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/152.js#L19863-L19881)

```diff
-     function GI(II, LI, eI) {
-       return (LI = function(II) {
-         var LI = function(II, LI) {
-           if ("object" != KI(II) || !II) return II;
-           var eI = II[Symbol.toPrimitive];
-           if (void 0 !== eI) {
-             var AI = eI.call(II, LI || "default");
-             if ("object" != KI(AI)) return AI;
-             throw new TypeError("@@toPrimitive must return a primitive value.")
-           }
-           return ("string" === LI ? String : Number)(II)
-         }(II, "string");
-         return "symbol" == KI(LI) ? LI : LI + ""
-       }(LI)) in II ? Object.defineProperty(II, LI, {
-         value: eI,
-         enumerable: !0,
- ... (3 more removed lines; see GitHub link above)
+     function CG(VV) {
+       let {
+         load: {
+           state: GV,
+           loadingMore: FV,
+           loadMore: iV,
+           onProduct: lV,
+           onDeleted: dV
+         }
+       } = VV;
+       const {
+         t: XV
+       } = (0, fV.D)(), MV = (0, pG.c)(), LV = "loaded" === GV.status ? GV.data : null, jV = (0, kV.useMemo)((() => null === LV ? [] : function(VV) {
+         let {
+           items: GV,
+           games: FV
+ ... (44 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L19883-L19896` → after: `L1023-L1065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR1023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L1023-L1065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L1023-L1065) · [Before (L19883-L19896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/152.js#L19883-L19896)

```diff
-     var uI = function(II) {
-       var LI = II.children,
-         eI = II.formattedGraphicalItems,
-         KI = II.legendWidth,
-         SI = II.legendContent,
-         GI = (0, aI.l)(LI, AI.e);
-       if (!GI) return null;
-       var uI, yI = AI.e.defaultProps,
-         TI = void 0 !== yI ? fI(fI({}, yI), GI.props) : {};
-       return uI = GI.props && GI.props.payload ? GI.props && GI.props.payload : "children" === SI ? (eI || []).reduce((function(II, LI) {
-         var eI = LI.item,
-           AI = LI.props,
-           XI = AI.sectors || AI.data || [];
-         return II.concat(XI.map((function(II) {
+ 
+     function UG() {
+       const {
+         t: VV
+       } = (0, fV.D)(), {
+         dbId: GV
+       } = (0, iV.r)(), {
+         userContext: FV
+       } = (0, XV.e)(), YV = (0, RV.v)(GV, {
+         refresh: !0
+       }), [wV, oV] = (0, kV.useState)(!1), [OV, tV] = (0, kV.useState)(!1), qV = (0, kV.useRef)(null), AV = () => {
+         qV.current ??= RV.d.prefetch(FV)
+       };
+       (0, kV.useEffect)((() => () => {
+         var VV;
+         null === (VV = qV.current) || void 0 === VV || VV.call(qV)
+ ... (27 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L19898-L19901` → after: `L1067-L1169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR1067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L1067-L1169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L1067-L1169) · [Before (L19898-L19901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/152.js#L19898-L19901)

```diff
-             type: GI.props.iconType || eI.props.legendType,
-             value: II.name,
-             color: II.fill,
-             payload: II
+             state: lV,
+             loadingMore: KV,
+             loadMore: VV => {
+               yV(!0), (0, eV.j)(FV, VV).then((VV => {
+                 fV((GV => ({
+                   items: [...GV.items, ...VV.items],
+                   cursor: VV.cursor,
+                   games: mG(GV.games, VV.items)
+                 })))
+               })).catch((VV => {
+                 console.error("Failed to load more of the creator product review queue", VV), cG.NotificationProvider.showAlertPopup({
+                   title: "creatorMonetise:queueFailed"
+                 })
+               })).finally((() => {
+                 yV(!1)
+               }))
+ ... (87 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L19903-L19921` → after: `L1171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR1171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L1171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L1171) · [Before (L19903-L19921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/152.js#L19903-L19921)

```diff
-         })))
-       }), []) : (eI || []).map((function(II) {
-         var LI = II.item,
-           eI = LI.type.defaultProps,
-           AI = void 0 !== eI ? fI(fI({}, eI), LI.props) : {},
-           aI = AI.dataKey,
-           KI = AI.name,
-           SI = AI.legendType;
-         return {
-           inactive: AI.hide,
-           dataKey: aI,
-           type: TI.iconType || SI || "square",
-           color: (0, XI.L)(LI),
-           value: KI || aI,
-           payload: AI
-         }
- ... (3 more removed lines; see GitHub link above)
+         })]
```

#### 41. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L19925` → after: `L1175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR1175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L1175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L1175) · [Before (L19925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/152.js#L19925)

```diff
-   8827: (II, LI, eI) => {
+   8051: (VV, GV, FV) => {
```

#### 42. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L19929` → after: `L1179-L1180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR1179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L1179-L1180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L1179-L1180) · [Before (L19929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/152.js#L19929)

```diff
-     var AI = eI(8833),
+     var kV = FV(76),
+       iV = FV(1414),
```

#### 43. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L19931-L19932` → after: `L1182-L1183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR1182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L1182-L1183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L1182-L1183) · [Before (L19931-L19932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/152.js#L19931-L19932)

```diff
-       aI = eI(8156),
-       KI = eI.n(aI);
+       fV = FV(7080),
+       KV = FV(1444);
```

#### 44. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L19934-L19935` → after: `L1185-L1207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR1185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L1185-L1207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L1185-L1207) · [Before (L19934-L19935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/152.js#L19934-L19935)

```diff
-     function SI(II, LI, eI) {
-       return !0 === LI ? XI()(II, eI) : KI()(LI) ? XI()(II, LI) : II
+     function yV(VV) {
+       let {
+         children: GV,
+         className: FV,
+         padDefaultFocus: iV = !1,
+         onScrolledToEnd: yV
+       } = VV;
+       const IV = (0, kV.useRef)(null),
+         {
+           after: dV
+         } = (0, fV.g)(IV, "y");
+       return (0, kV.useEffect)((() => {
+         dV || null === yV || void 0 === yV || yV()
+       }), [dV, yV]), (0, KV.jsx)("div", {
+         ref: IV,
+         className: lV()("ScrollToEndText", FV, {
+ ... (7 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L19938` → after: `L1210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR1210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L1210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L1210) · [Before (L19938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/152.js#L19938)

```diff
-   8326: (II, LI, eI) => {
+   9974: (VV, GV, FV) => {
```

#### 46. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L19940-L19944` → after: `L1212-L1213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR1212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L1212-L1213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L1212-L1213) · [Before (L19940-L19944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/152.js#L19940-L19944)

```diff
-       c: () => uI,
-       f: () => GI,
-       i: () => SI,
-       m: () => yI,
-       q: () => TI
+       b: () => iV,
+       f: () => fV
```

#### 47. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L19946-L19955` → after: `L1215-L1424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR1215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L1215-L1424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L1215-L1424) · [Before (L19946-L19955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/152.js#L19946-L19955)

```diff
-     var AI = eI(73),
-       XI = eI(7987),
-       aI = eI.n(XI);
- 
-     function KI(II) {
-       return KI = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(II) {
-         return typeof II
-       } : function(II) {
-         return II && "function" == typeof Symbol && II.constructor === Symbol && II !== Symbol.prototype ? "symbol" : typeof II
-       }, KI(II)
+     const kV = [{
+       threshold: 10n ** 180n,
+       suffix: "NoQig"
+     }, {
+       threshold: 10n ** 177n,
+       suffix: "OcQig"
+     }, {
+       threshold: 10n ** 174n,
+       suffix: "SpQig"
+     }, {
+       threshold: 10n ** 171n,
+       suffix: "SQig"
+     }, {
+       threshold: 10n ** 168n,
+       suffix: "QiQig"
+     }, {
+ ... (194 more added lines; see GitHub link above)
```

#### 48. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L19957-L19986` → after: `L1426-L1433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR1426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L1426-L1433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L1426-L1433) · [Before (L19957-L19986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/152.js#L19957-L19986)

```diff
-     var SI = ["aria-activedescendant", "aria-atomic", "aria-autocomplete", "aria-busy", "aria-checked", "aria-colcount", "aria-colindex", "aria-colspan", "aria-controls", "aria-current", "aria-describedby", "aria-details", "aria-disabled", "aria-errormessage", "aria-expanded", "a … [truncated]
-       fI = ["points", "pathLength"],
-       GI = {
-         svg: ["viewBox", "children"],
-         polygon: fI,
-         polyline: fI
-       },
-       uI = ["dangerouslySetInnerHTML", "onCopy", "onCopyCapture", "onCut", "onCutCapture", "onPaste", "onPasteCapture", "onCompositionEnd", "onCompositionEndCapture", "onCompositionStart", "onCompositionStartCapture", "onCompositionUpdate", "onCompositionUpdateCapture", "onFocus" … [truncated]
-       yI = function(II, LI) {
-         if (!II || "function" === typeof II || "boolean" === typeof II) return null;
-         var eI = II;
-         if ((0, AI.isValidElement)(II) && (eI = II.props), !aI()(eI)) return null;
-         var XI = {};
-         return Object.keys(eI).forEach((function(II) {
-           uI.includes(II) && (XI[II] = LI || function(LI) {
-             return eI[II](eI, LI)
- ... (14 more removed lines; see GitHub link above)
+     const lV = kV.map((VV => {
+       let {
+         threshold: GV,
+         suffix: FV
+       } = VV;
+       return {
+         threshold: Number(GV),
+         suffix: FV
```

#### 49. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L19988-L20003` → after: `L1435-L1440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR1435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L1435-L1440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L1435-L1440) · [Before (L19988-L20003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/152.js#L19988-L20003)

```diff
-   },
-   8314: (II, LI) => {
-     var eI, AI = Symbol.for("react.element"),
-       XI = Symbol.for("react.portal"),
-       aI = Symbol.for("react.fragment"),
-       KI = Symbol.for("react.strict_mode"),
-       SI = Symbol.for("react.profiler"),
-       fI = Symbol.for("react.provider"),
-       GI = Symbol.for("react.context"),
-       uI = Symbol.for("react.server_context"),
-       yI = Symbol.for("react.forward_ref"),
-       TI = Symbol.for("react.suspense"),
-       HI = Symbol.for("react.suspense_list"),
-       vI = Symbol.for("react.memo"),
-       cI = Symbol.for("react.lazy"),
-       JI = Symbol.for("react.offscreen");
+     })).filter((VV => {
+       let {
+         threshold: GV
+       } = VV;
+       return Number.isFinite(GV)
+     }));
```

#### 50. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L20006-L20031` → after: `L1443-L1447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR1443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L1443-L1447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L1443-L1447) · [Before (L20006-L20031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/152.js#L20006-L20031)

```diff
-       if ("object" === typeof II && null !== II) {
-         var LI = II.$$typeof;
-         switch (LI) {
-           case AI:
-             switch (II = II.type) {
-               case aI:
-               case SI:
-               case KI:
-               case TI:
-               case HI:
-                 return II;
-               default:
-                 switch (II = II && II.$$typeof) {
-                   case uI:
-                   case GI:
-                   case yI:
- ... (10 more removed lines; see GitHub link above)
+       const GV = Math.abs(VV),
+         FV = VV < 0 ? "-" : "";
+       for (const {
+           threshold: kV,
+           suffix: iV
```

#### 51. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L20033-L20059` → after: `L1449-L1455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR1449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L1449-L1455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L1449-L1455) · [Before (L20033-L20059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/152.js#L20033-L20059)

```diff
-       }
-     }
-     eI = Symbol.for("react.module.reference"), LI.isFragment = function(II) {
-       return BI(II) === aI
-     }
-   },
-   8305: (II, LI, eI) => {
-     II.exports = eI(8314)
-   },
-   7970: (II, LI, eI) => {
-     function AI(II) {
-       var LI, eI, XI = "";
-       if ("string" == typeof II || "number" == typeof II) XI += II;
-       else if ("object" == typeof II)
-         if (Array.isArray(II)) {
-           var aI = II.length;
- ... (11 more removed lines; see GitHub link above)
+         of lV)
+         if (GV >= kV) {
+           const VV = GV / kV;
+           if (VV >= 1e3) return `${FV}${GV.toExponential(2).replace("e+","e")}`;
+           let lV;
+           return lV = VV >= 100 ? Math.floor(VV).toString() : VV >= 10 ? VV.toFixed(1).replace(/\.0$/, "") : VV.toFixed(2).replace(/\.?0+$/, ""), `${FV}${lV}${iV}`
+         } return `${FV}${GV}`
```

#### 52. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L20062` → after: `L1458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR1458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L1458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L1458) · [Before (L20062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/152.js#L20062)

```diff
-   8975: (II, LI, eI) => {
+   9577: (VV, GV, FV) => {
```

#### 53. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L20064-L20065` → after: `L1460-L1476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR1460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L1460-L1476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L1460-L1476) · [Before (L20064-L20065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/152.js#L20064-L20065)

```diff
-       e: () => aI,
-       f: () => SI
+       C: () => wV,
+       F: () => OV,
+       J: () => YV,
+       K: () => XV,
+       O: () => IV,
+       S: () => LV,
+       b: () => jV,
+       d: () => KV,
+       f: () => fV,
+       h: () => RV,
+       k: () => MV,
+       o: () => dV,
+       p: () => lV,
+       r: () => iV,
+       u: () => oV,
+       y: () => tV,
+ ... (1 more added lines; see GitHub link above)
```

#### 54. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L20067-L20079` → after: `L1478-L1480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR1478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L1478-L1480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L1478-L1480) · [Before (L20067-L20079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/152.js#L20067-L20079)

```diff
-     var AI = eI(8981),
-       XI = eI(8987);
- 
-     function aI() {
-       var II, LI, eI = (0, XI.b)().unknown(void 0),
-         KI = eI.domain,
-         SI = eI.range,
-         fI = 0,
-         GI = 1,
-         uI = !1,
-         yI = 0,
-         TI = 0,
-         HI = .5;
+     var kV = FV(7954);
+     const iV = 2e3,
+       lV = 2e4;
```

#### 55. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L20081-L20118` → after: `L1482-L1483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR1482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L1482-L1483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L1482-L1483) · [Before (L20081-L20118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/152.js#L20081-L20118)

```diff
-       function vI() {
-         var eI = KI().length,
-           AI = GI < fI,
-           XI = AI ? GI : fI,
-           aI = AI ? fI : GI;
-         II = (aI - XI) / Math.max(1, eI - yI + 2 * TI), uI && (II = Math.floor(II)), XI += (aI - XI - II * (eI - yI)) * HI, LI = II * (1 - yI), uI && (XI = Math.round(XI), LI = Math.round(LI));
-         var vI = function(II, LI, eI) {
-           II = +II, LI = +LI, eI = (XI = arguments.length) < 2 ? (LI = II, II = 0, 1) : XI < 3 ? 1 : +eI;
-           for (var AI = -1, XI = 0 | Math.max(0, Math.ceil((LI - II) / eI)), aI = new Array(XI); ++AI < XI;) aI[AI] = II + AI * eI;
-           return aI
-         }(eI).map((function(LI) {
-           return XI + II * LI
-         }));
-         return SI(AI ? vI.reverse() : vI)
-       }
-       return delete eI.unknown, eI.domain = function(II) {
- ... (22 more removed lines; see GitHub link above)
+     function fV(VV) {
+       return VV.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
```

#### 56. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L20122-L20125` → after: `L1487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR1487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L1487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L1487) · [Before (L20122-L20125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/152.js#L20122-L20125)

```diff
-       var LI = II.copy;
-       return II.padding = II.paddingOuter, delete II.paddingInner, delete II.paddingOuter, II.copy = function() {
-         return KI(LI())
-       }, II
+       return VV.replace(/\$/g, "\\$")
```

#### 57. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L20134-L20143` → after: `L1492-L1494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR1492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L1492-L1494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L1492-L1494) · [Before (L20134-L20143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/152.js#L20134-L20143)

```diff
-       switch (arguments.length) {
-         case 0:
-           break;
-         case 1:
-           this.range(II);
-           break;
-         default:
-           this.range(LI).domain(II)
-       }
-       return this
+       yV.lastIndex = GV;
+       const FV = yV.exec(VV);
+       return FV.index + FV[0].length
```

#### 58. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L20146-L20192` → after: `L1497-L1498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR1497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L1497-L1498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L1497-L1498) · [Before (L20146-L20192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/152.js#L20146-L20192)

```diff
-     function XI(II, LI) {
-       switch (arguments.length) {
-         case 0:
-           break;
-         case 1:
-           "function" === typeof II ? this.interpolator(II) : this.range(II);
-           break;
-         default:
-           this.domain(II), "function" === typeof LI ? this.interpolator(LI) : this.range(LI)
-       }
-       return this
-     }
-     eI.d(LI, {
-       b: () => XI,
-       f: () => AI
-     })
- ... (31 more removed lines; see GitHub link above)
+     function dV(VV) {
+       return (0, kV.s)(VV, /\s+/g, (0, kV.q)(".!?")).flatMap((VV => VV.split("\n")))
```

#### 59. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L20197-L20202` → after: `L1502-L1506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR1502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L1502-L1506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L1502-L1506) · [Before (L20197-L20202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/152.js#L20197-L20202)

```diff
-       let {
-         _intern: eI,
-         _key: AI
-       } = II;
-       const XI = AI(LI);
-       return eI.has(XI) ? eI.get(XI) : LI
+       let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : GV;
+       const kV = [...VV.matchAll(/[.!?](?!\d)(?=\s|$)/g)].map((VV => VV.index)),
+         iV = kV.filter((VV => VV < GV)),
+         lV = kV.find((VV => VV >= FV));
+       return [0 === iV.length ? 0 : iV.at(-1) + 1, void 0 === lV ? VV.length : lV + 1]
```

#### 60. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L20206-L20211` → after: `L1510-L1511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR1510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L1510-L1511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L1510-L1511) · [Before (L20206-L20211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/152.js#L20206-L20211)

```diff
-       let {
-         _intern: eI,
-         _key: AI
-       } = II;
-       const XI = AI(LI);
-       return eI.has(XI) ? eI.get(XI) : (eI.set(XI, LI), LI)
+       const FV = VV.charCodeAt(GV - 1);
+       return VV.slice(0, GV > 0 && GV < VV.length && FV >= 55296 && FV <= 56319 ? GV - 1 : GV)
```

#### 61. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L20215-L20220` → after: `L1515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR1515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L1515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L1515) · [Before (L20215-L20220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/152.js#L20215-L20220)

```diff
-       let {
-         _intern: eI,
-         _key: AI
-       } = II;
-       const XI = AI(LI);
-       return eI.has(XI) && (LI = eI.get(XI), eI.delete(XI)), LI
+       return `${GV}${VV.replace(/\\/g,"\\\\").split(GV).join(`\\${GV}`)}${GV}`
```

#### 62. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L20224` → after: `L1519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR1519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L1519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L1519) · [Before (L20224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/152.js#L20224)

```diff
-       return null !== II && "object" === typeof II ? II.valueOf() : II
+       return VV.charAt(0).toUpperCase() + VV.slice(1)
```

#### 63. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L20235-L20254` → after: `L1522-L1523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR1522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L1522-L1523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L1522-L1523) · [Before (L20235-L20254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/152.js#L20235-L20254)

```diff
-       function aI(AI) {
-         let aI = II.get(AI);
-         if (void 0 === aI) {
-           if (XI !== GI) return XI;
-           II.set(AI, aI = LI.push(AI) - 1)
-         }
-         return eI[aI % eI.length]
-       }
-       return aI.domain = function(eI) {
-         if (!arguments.length) return LI.slice();
-         LI = [], II = new AI;
-         for (const AI of eI) II.has(AI) || II.set(AI, LI.push(AI) - 1);
-         return aI
-       }, aI.range = function(II) {
-         return arguments.length ? (eI = Array.from(II), aI) : eI.slice()
-       }, aI.unknown = function(II) {
- ... (4 more removed lines; see GitHub link above)
+     function RV(VV) {
+       return Math.round(VV).toLocaleString("en-US")
```

#### 64. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L20264` → after: `L1527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR1527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L1527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L1527) · [Before (L20264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/152.js#L20264)

```diff
-       return "object" === typeof II && "length" in II ? II : Array.from(II)
+       return VV.replace(/([a-z\d])([A-Z])/g, "$1 $2").toLowerCase().split(/[^a-z\d]+/).filter((VV => "" !== VV))
```

#### 65. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L20266-L20271` → after: `L1529-L1532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR1529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L1529-L1532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L1529-L1532) · [Before (L20266-L20271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/152.js#L20266-L20271)

```diff
-   },
-   8934: (II, LI, eI) => {
-     function AI(II) {
-       return function() {
-         return II
-       }
+     const gV = 3;
+ 
+     function YV(VV, GV) {
+       return eV(VV).filter((VV => VV.length >= gV && !/\d/.test(VV))).map((VV => `${VV} ${GV}`))
```

#### 66. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L20287-L20288` → after: `L1536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR1536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L1536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L1536) · [Before (L20287-L20288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/152.js#L20287-L20288)

```diff
-       this._ += II[0];
-       for (let LI = 1, eI = II.length; LI < eI; ++LI) this._ += arguments[LI] + II[LI]
+       return VV.split(/[\s:_]+/).filter((VV => "" !== VV)).map(fV).join("[`:_\\s]+")
```

#### 67. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L20290-L20358` → after: `L1538-L1540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR1538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L1538-L1540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L1538-L1540) · [Before (L20290-L20358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/152.js#L20290-L20358)

```diff
-     class fI {
-       constructor(II) {
-         this._x0 = this._y0 = this._x1 = this._y1 = null, this._ = "", this._append = null == II ? SI : function(II) {
-           let LI = Math.floor(II);
-           if (!(LI >= 0)) throw new Error(`invalid digits: ${II}`);
-           if (LI > 15) return SI;
-           const eI = 10 ** LI;
-           return function(II) {
-             this._ += II[0];
-             for (let LI = 1, AI = II.length; LI < AI; ++LI) this._ += Math.round(arguments[LI] * eI) / eI + II[LI]
-           }
-         }(II)
-       }
-       moveTo(II, LI) {
-         this._append`M${this._x0=this._x1=+II},${this._y0=this._y1=+LI}`
-       }
- ... (53 more removed lines; see GitHub link above)
+ 
+     function oV(VV) {
+       return eV(VV.split(".").pop())
```

#### 68. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L20362-L20372` → after: `L1544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR1544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L1544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L1544) · [Before (L20362-L20372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/152.js#L20362-L20372)

```diff
-       let LI = 3;
-       return II.digits = function(eI) {
-         if (!arguments.length) return LI;
-         if (null == eI) LI = null;
-         else {
-           const II = Math.floor(eI);
-           if (!(II >= 0)) throw new RangeError(`invalid digits: ${eI}`);
-           LI = II
-         }
-         return II
-       }, () => new fI(LI)
+       return VV.replace(/([a-z0-9])([A-Z])/g, "$1 $2").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim()
```

#### 69. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L20383-L20388` → after: `L1547-L1553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR1547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L1547-L1553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L1547-L1553) · [Before (L20383-L20388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/152.js#L20383-L20388)

```diff
-     function aI(II, LI) {
-       if (!II) {
-         if (AI) throw new Error(XI);
-         var eI = "function" === typeof LI ? LI() : LI,
-           aI = eI ? "".concat(XI, ": ").concat(eI) : XI;
-         throw new Error(aI)
+     function tV(VV) {
+       let GV = null;
+       return () => {
+         const FV = GV ??= VV();
+         return FV.catch((() => {
+           GV === FV && (GV = null)
+         })), FV
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/153.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/153.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3)

#### 1. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/153.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/153.js#L2)

```diff
- export const ids = [153, 709];
+ export const ids = [153];
```

#### 2. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L4-L6` → after: `L4-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L4-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/153.js#L4-L21) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/153.js#L4-L6)

```diff
-   10074: (II, LI, eI) => {
-     eI.r(LI), eI.d(LI, {
-       default: () => uI
+   8093: (VV, GV) => {
+     GV.d = function(VV, GV) {
+       if (VV && GV) {
+         var FV = Array.isArray(GV) ? GV : GV.split(","),
+           kV = VV.name || "",
+           iV = (VV.type || "").toLowerCase(),
+           lV = iV.replace(/\/.*$/, "");
+         return FV.some((function(VV) {
+           var GV = VV.trim().toLowerCase();
+           return "." === GV.charAt(0) ? kV.toLowerCase().endsWith(GV) : GV.endsWith("/*") ? lV === GV.replace(/\/.*$/, "") : iV === GV
+         }))
+       }
+       return !0
+     }
+   },
+   8070: (VV, GV, FV) => {
+ ... (2 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L8-L14` → after: `L23-L555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L23-L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/153.js#L23-L555) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/153.js#L8-L14)

```diff
-     var AI = eI(1921),
-       XI = eI(1853),
-       aI = eI(1438),
-       KI = eI(10083),
-       SI = eI(10056),
-       fI = eI(7748),
-       GI = eI(1336);
+     var kV = FV(76),
+       iV = FV(8078),
+       lV = FV.n(iV);
+ 
+     function fV(VV, GV, FV, kV) {
+       return new(FV || (FV = Promise))((function(iV, lV) {
+         function fV(VV) {
+           try {
+             yV(kV.next(VV))
+           } catch (GV) {
+             lV(GV)
+           }
+         }
+ 
+         function KV(VV) {
+           try {
+ ... (517 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L17-L28` → after: `L558-L950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L558-L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/153.js#L558-L950) · [Before (L17-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/153.js#L17-L28)

```diff
-       const {
-         t: II
-       } = (0, aI.C)(), LI = (0, AI.useNavigatePreserveSearch)();
-       return (0, SI.b)(), (0, GI.jsxs)("div", {
-         className: "ShaderPackPublishPage AnimFadeIn",
-         children: [(0, GI.jsx)("div", {
-           className: "ShaderPackPublishBack",
-           children: (0, GI.jsx)(XI.e, {
-             onClick: () => {
-               LI(fI.V)
-             },
-             children: II("shaderPackListing:backToPacks")
+       for (var VV = arguments.length, GV = new Array(VV), FV = 0; FV < VV; FV++) GV[FV] = arguments[FV];
+       return function(VV) {
+         for (var FV = arguments.length, kV = new Array(FV > 1 ? FV - 1 : 0), iV = 1; iV < FV; iV++) kV[iV - 1] = arguments[iV];
+         return GV.some((function(GV) {
+           return !nV(VV) && GV && GV.apply(void 0, [VV].concat(kV)), nV(VV)
+         }))
+       }
+     }
+ 
+     function zV(VV) {
+       return "audio/*" === VV || "video/*" === VV || "image/*" === VV || "text/*" === VV || /\w+\/[-+.\w]+/g.test(VV)
+     }
+ 
+     function bV(VV) {
+       return /^.*\.[\w]+$/.test(VV)
+     }
+ ... (377 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L30-L38` → after: `L952-L1042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L952-L1042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/153.js#L952-L1042) · [Before (L30-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/153.js#L30-L38)

```diff
-         }), (0, GI.jsx)("h1", {
-           className: "ShaderPackPublishTitle",
-           children: II("shaderPackListing:publishTitle")
-         }), (0, GI.jsx)(KI.ShaderPackPublishForm, {
-           existing: null,
-           onPublished: II => {
-             LI((0, fI._)(II.packId), {
-               replace: !0
-             })
+         }), [lV, wG, LG, AV]),
+         OG = (0, kV.useCallback)((function() {
+           if (iG.current) {
+             WV({
+               type: "openDialog"
+             }), UV();
+             var VV = {
+               multiple: yV,
+               types: CV
+             };
+             window.showOpenFilePicker(VV).then((function(VV) {
+               return lV(VV)
+             })).then((function(VV) {
+               wG(VV, null), WV({
+                 type: "closeDialog"
+               })
+ ... (75 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L40` → after: `L1044-L1075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R1044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L1044-L1075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/153.js#L1044-L1075) · [Before (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/153.js#L40)

```diff
-         })]
+         }), [EV, tG, qG, AG, TG, eG, gG, YG, oG, tV, qV, iV]),
+         DG = (0, kV.useCallback)((function(VV) {
+           VV.stopPropagation()
+         }), []),
+         CG = (0, kV.useMemo)((function() {
+           return function() {
+             var VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
+               GV = VV.refKey,
+               FV = void 0 === GV ? "ref" : GV,
+               kV = VV.onChange,
+               iV = VV.onClick,
+               lV = IG(VV, GG);
+             return KG(KG({}, yG({
+               accept: DV,
+               multiple: yV,
+               type: "file",
+ ... (16 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L43-L58` → after: `L1078-L1113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R1078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L1078-L1113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/153.js#L1078-L1113) · [Before (L43-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/153.js#L43-L58)

```diff
-   },
-   10150: (II, LI, eI) => {
-     eI.d(LI, {
-       d: () => XI,
-       g: () => aI
-     });
-     var AI = eI(42);
-     const XI = "shaderPack";
-     async function aI() {
-       var II;
-       let LI = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-       return null !== (II = await AI.d.getItem(XI, LI)) && void 0 !== II ? II : null
-     }
-   },
-   7876: (II, LI, eI) => {
-     var AI = eI(7884);
+ 
+     function jG(VV, GV) {
+       switch (GV.type) {
+         case "focus":
+           return KG(KG({}, VV), {}, {
+             pC: !0
+           });
+         case "blur":
+           return KG(KG({}, VV), {}, {
+             pC: !1
+           });
+         case "openDialog":
+           return KG(KG({}, MG), {}, {
+             isFileDialogActive: !0
+           });
+         case "closeDialog":
+ ... (20 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/154.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/154.js` (33 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df)

#### 1. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L4` → after: `L5-L19493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L5-L19493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/154.js#L5-L19493) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/154.js#L4)

```diff
-   10191: (II, LI, eI) => {
+   9329: function(VV, GV, FV) {
+     var kV;
+     ! function() {
+       var iV, lV = 1e9,
+         fV = {
+           precision: 20,
+           rounding: 4,
+           toExpNeg: -7,
+           toExpPos: 21,
+           LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
+         },
+         KV = !0,
+         yV = "[DecimalError] ",
+         IV = yV + "Invalid argument: ",
+         dV = yV + "Exponent out of range: ",
+         XV = Math.floor,
+ ... (19473 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L12-L15` → after: `L19501-L19554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR19501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L19501-L19554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/154.js#L19501-L19554) · [Before (L12-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/154.js#L12-L15)

```diff
-     Object.defineProperty(LI, "__esModule", {
-       value: !0
-     }), LI.default = void 0;
-     var XI = yI(eI(1309)),
+ 
+     function iV(VV, GV) {
+       var FV = Object.keys(VV);
+       if (Object.getOwnPropertySymbols) {
+         var kV = Object.getOwnPropertySymbols(VV);
+         GV && (kV = kV.filter((function(GV) {
+           return Object.getOwnPropertyDescriptor(VV, GV).enumerable
+         }))), FV.push.apply(FV, kV)
+       }
+       return FV
+     }
+ 
+     function lV(VV) {
+       for (var GV = 1; GV < arguments.length; GV++) {
+         var FV = null != arguments[GV] ? arguments[GV] : {};
+         GV % 2 ? iV(Object(FV), !0).forEach((function(GV) {
+ ... (38 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L17-L19` → after: `L19556-L19574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR19556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L19556-L19574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/154.js#L19556-L19574) · [Before (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/154.js#L17-L19)

```diff
-         if (!LI && II && II.__esModule) return II;
-         if (null === II || "object" !== AI(II) && "function" !== typeof II) return {
-           default: II
+         var FV = VV.x,
+           kV = VV.y,
+           iV = GV.cx,
+           lV = GV.cy,
+           fV = function(VV, GV) {
+             var FV = VV.x,
+               kV = VV.y,
+               iV = GV.x,
+               lV = GV.y;
+             return Math.sqrt(Math.pow(FV - iV, 2) + Math.pow(kV - lV, 2))
+           }({
+             x: FV,
+             y: kV
+           }, {
+             x: iV,
+             y: lV
+ ... (3 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L21-L24` → after: `L19576-L19668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR19576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L19576-L19668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/154.js#L19576-L19668) · [Before (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/154.js#L21-L24)

```diff
-         var eI = uI(LI);
-         if (eI && eI.has(II)) return eI.get(II);
-         var XI = {},
-           aI = Object.defineProperty && Object.getOwnPropertyDescriptor;
+         var KV = (FV - iV) / fV,
+           IV = Math.acos(KV);
+         return kV > lV && (IV = 2 * Math.PI - IV), {
+           radius: fV,
+           angle: yV(IV),
+           angleInRadian: IV
+         }
+       },
+       XV = function(VV, GV) {
+         var FV = GV.startAngle,
+           kV = GV.endAngle,
+           iV = Math.floor(FV / 360),
+           lV = Math.floor(kV / 360);
+         return VV + 360 * Math.min(iV, lV)
+       },
+       MV = function(VV, GV) {
+ ... (77 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L26-L35` → after: `L19670-L19680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR19670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L19670-L19680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/154.js#L19670-L19680) · [Before (L26-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/154.js#L26-L35)

```diff
-           if ("default" !== KI && Object.prototype.hasOwnProperty.call(II, KI)) {
-             var SI = aI ? Object.getOwnPropertyDescriptor(II, KI) : null;
-             SI && (SI.get || SI.set) ? Object.defineProperty(XI, KI, SI) : XI[KI] = II[KI]
-           } XI.default = II, eI && eI.set(II, XI);
-         return XI
-       }(eI(73)),
-       KI = yI(eI(7870)),
-       SI = yI(eI(10196)),
-       fI = eI(10199),
-       GI = eI(1336);
+           if (Object.prototype.hasOwnProperty.call(VV, kV)) {
+             if (GV.indexOf(kV) >= 0) continue;
+             FV[kV] = VV[kV]
+           } return FV
+       }(VV, GV);
+       if (Object.getOwnPropertySymbols) {
+         var lV = Object.getOwnPropertySymbols(VV);
+         for (kV = 0; kV < lV.length; kV++) FV = lV[kV], GV.indexOf(FV) >= 0 || Object.prototype.propertyIsEnumerable.call(VV, FV) && (iV[FV] = VV[FV])
+       }
+       return iV
+     }
```

#### 6. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L38-L43` → after: `L19683-L19725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR19683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L19683-L19725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/154.js#L19683-L19725) · [Before (L38-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/154.js#L38-L43)

```diff
-       if ("function" !== typeof WeakMap) return null;
-       var LI = new WeakMap,
-         eI = new WeakMap;
-       return (uI = function(II) {
-         return II ? eI : LI
-       })(II)
+       return OV = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(VV) {
+         return typeof VV
+       } : function(VV) {
+         return VV && "function" == typeof Symbol && VV.constructor === Symbol && VV !== Symbol.prototype ? "symbol" : typeof VV
+       }, OV(VV)
+     }
+     var tV = {
+         click: "onClick",
+         mousedown: "onMouseDown",
+         mouseup: "onMouseUp",
+         mouseover: "onMouseOver",
+         mousemove: "onMouseMove",
+         mouseout: "onMouseOut",
+         mouseenter: "onMouseEnter",
+         mouseleave: "onMouseLeave",
+         touchcancel: "onTouchCancel",
+ ... (27 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L46-L48` → after: `L19728-L19809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR19728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L19728-L19809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/154.js#L19728-L19809) · [Before (L46-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/154.js#L46-L48)

```diff
-     function yI(II) {
-       return II && II.__esModule ? II : {
-         default: II
+     function aV(VV, GV) {
+       var FV = pV(VV, GV);
+       return FV && FV[0]
+     }
+     var BV = function(VV) {
+         if (!VV || !VV.props) return !1;
+         var GV = VV.props,
+           FV = GV.width,
+           kV = GV.height;
+         return !(!(0, RV.s)(FV) || FV <= 0 || !(0, RV.s)(kV) || kV <= 0)
+       },
+       mV = ["a", "altGlyph", "altGlyphDef", "altGlyphItem", "animate", "animateColor", "animateMotion", "animateTransform", "circle", "clipPath", "color-profile", "cursor", "defs", "desc", "ellipse", "feBlend", "feColormatrix", "feComponentTransfer", "feComposite", "feConvolveMat … [truncated]
+       DV = function(VV) {
+         return VV && VV.type && yV()(VV.type) && mV.indexOf(VV.type) >= 0
+       },
+       CV = function(VV) {
+ ... (66 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L53-L65` → after: `L19841-L19896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR19841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L19841-L19896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/154.js#L19841-L19896) · [Before (L53-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/154.js#L53-L65)

```diff
-       var eI = "undefined" !== typeof Symbol && II[Symbol.iterator] || II["@@iterator"];
-       if (!eI) {
-         if (Array.isArray(II) || (eI = function(II, LI) {
-             if (!II) return;
-             if ("string" === typeof II) return HI(II, LI);
-             var eI = Object.prototype.toString.call(II).slice(8, -1);
-             "Object" === eI && II.constructor && (eI = II.constructor.name);
-             if ("Map" === eI || "Set" === eI) return Array.from(II);
-             if ("Arguments" === eI || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(eI)) return HI(II, LI)
-           }(II)) || LI && II && "number" === typeof II.length) {
-           eI && (II = eI);
-           var AI = 0,
-             XI = function() {};
+       var FV = Object.keys(VV);
+       if (Object.getOwnPropertySymbols) {
+         var kV = Object.getOwnPropertySymbols(VV);
+         GV && (kV = kV.filter((function(GV) {
+           return Object.getOwnPropertyDescriptor(VV, GV).enumerable
+         }))), FV.push.apply(FV, kV)
+       }
+       return FV
+     }
+ 
+     function yV(VV) {
+       for (var GV = 1; GV < arguments.length; GV++) {
+         var FV = null != arguments[GV] ? arguments[GV] : {};
+         GV % 2 ? KV(Object(FV), !0).forEach((function(GV) {
+           IV(VV, GV, FV[GV])
+         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(VV, Object.getOwnPropertyDescriptors(FV)) : KV(Object(FV)).forEach((function(GV) {
+ ... (40 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L67-L79` → after: `L19898-L19901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR19898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L19898-L19901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/154.js#L19898-L19901) · [Before (L67-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/154.js#L67-L79)

```diff
-             s: XI,
-             n: function() {
-               return AI >= II.length ? {
-                 done: !0
-               } : {
-                 done: !1,
-                 value: II[AI++]
-               }
-             },
-             e: function(II) {
-               throw II
-             },
-             f: XI
+             type: IV.props.iconType || FV.props.legendType,
+             value: VV.name,
+             color: VV.fill,
+             payload: VV
```

#### 10. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L82` → after: `L19919-L19986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR19919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L19919-L19986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/154.js#L19919-L19986) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/154.js#L82)

```diff
-         throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
+       })), yV(yV(yV({}, MV), kV.e.getWithHeight(IV, fV)), {}, {
+         payload: dV,
+         item: IV
+       })
+     }
+   },
+   9104: (VV, GV, FV) => {
+     FV.d(GV, {
+       c: () => KV
+     });
+     var kV = FV(9108),
+       iV = FV.n(kV),
+       lV = FV(8353),
+       fV = FV.n(lV);
+ 
+     function KV(VV, GV, FV) {
+ ... (52 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L84-L102` → after: `L19988-L20031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR19988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L19988-L20031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/154.js#L19988-L20031) · [Before (L84-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/154.js#L84-L102)

```diff
-       var aI, KI = !0,
-         SI = !1;
-       return {
-         s: function() {
-           eI = eI.call(II)
-         },
-         n: function() {
-           var II = eI.next();
-           return KI = II.done, II
-         },
-         e: function(II) {
-           SI = !0, aI = II
-         },
-         f: function() {
-           try {
-             KI || null == eI.return || eI.return()
- ... (3 more removed lines; see GitHub link above)
+   },
+   8542: (VV, GV) => {
+     var FV, kV = Symbol.for("react.element"),
+       iV = Symbol.for("react.portal"),
+       lV = Symbol.for("react.fragment"),
+       fV = Symbol.for("react.strict_mode"),
+       KV = Symbol.for("react.profiler"),
+       yV = Symbol.for("react.provider"),
+       IV = Symbol.for("react.context"),
+       dV = Symbol.for("react.server_context"),
+       XV = Symbol.for("react.forward_ref"),
+       MV = Symbol.for("react.suspense"),
+       LV = Symbol.for("react.suspense_list"),
+       jV = Symbol.for("react.memo"),
+       RV = Symbol.for("react.lazy"),
+       eV = Symbol.for("react.offscreen");
+ ... (28 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L107-L110` → after: `L20121-L20125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR20121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L20121-L20125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/154.js#L20121-L20125) · [Before (L107-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/154.js#L107-L110)

```diff
-     function HI(II, LI) {
-       (null == LI || LI > II.length) && (LI = II.length);
-       for (var eI = 0, AI = new Array(LI); eI < LI; eI++) AI[eI] = II[eI];
-       return AI
+     function fV(VV) {
+       var GV = VV.copy;
+       return VV.padding = VV.paddingOuter, delete VV.paddingInner, delete VV.paddingOuter, VV.copy = function() {
+         return fV(GV())
+       }, VV
```

#### 13. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L114-L116` → after: `L20134-L20141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR20134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L20134-L20141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/154.js#L20134-L20141) · [Before (L114-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/154.js#L114-L116)

```diff
-       for (var eI = 0; eI < LI.length; eI++) {
-         var AI = LI[eI];
-         AI.enumerable = AI.enumerable || !1, AI.configurable = !0, "value" in AI && (AI.writable = !0), Object.defineProperty(II, AI.key, AI)
+       switch (arguments.length) {
+         case 0:
+           break;
+         case 1:
+           this.range(VV);
+           break;
+         default:
+           this.range(GV).domain(VV)
```

#### 14. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L121-L123` → after: `L20147-L20156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR20147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L20147-L20156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/154.js#L20147-L20156) · [Before (L121-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/154.js#L121-L123)

```diff
-       return cI = Object.setPrototypeOf || function(II, LI) {
-         return II.__proto__ = LI, II
-       }, cI(II, LI)
+       switch (arguments.length) {
+         case 0:
+           break;
+         case 1:
+           "function" === typeof VV ? this.interpolator(VV) : this.range(VV);
+           break;
+         default:
+           this.domain(VV), "function" === typeof GV ? this.interpolator(GV) : this.range(GV)
+       }
+       return this
```

#### 15. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L125-L147` → after: `L20158-L20191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR20158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L20158-L20191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/154.js#L20158-L20191) · [Before (L125-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/154.js#L125-L147)

```diff
- 
-     function JI(II) {
-       var LI = function() {
-         if ("undefined" === typeof Reflect || !Reflect.construct) return !1;
-         if (Reflect.construct.sham) return !1;
-         if ("function" === typeof Proxy) return !0;
-         try {
-           return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {}))), !0
-         } catch (II) {
-           return !1
-         }
-       }();
-       return function() {
-         var eI, XI = hI(II);
-         if (LI) {
-           var aI = hI(this).constructor;
- ... (7 more removed lines; see GitHub link above)
+     FV.d(GV, {
+       e: () => iV,
+       f: () => kV
+     })
+   },
+   9279: (VV, GV, FV) => {
+     FV.d(GV, {
+       d: () => dV,
+       f: () => IV
+     });
+     class kV extends Map {
+       constructor(VV) {
+         let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : KV;
+         if (super(), Object.defineProperties(this, {
+             _intern: {
+               value: new Map
+ ... (18 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L151-L153` → after: `L20196-L20202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR20196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L20196-L20202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/154.js#L20196-L20202) · [Before (L151-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/154.js#L151-L153)

```diff
-     function BI(II) {
-       if (void 0 === II) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
-       return II
+     function iV(VV, GV) {
+       let {
+         _intern: FV,
+         _key: kV
+       } = VV;
+       const iV = kV(GV);
+       return FV.has(iV) ? FV.get(iV) : GV
```

#### 17. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L156-L159` → after: `L20205-L20211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR20205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L20205-L20211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/154.js#L20205-L20211) · [Before (L156-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/154.js#L156-L159)

```diff
-     function hI(II) {
-       return hI = Object.setPrototypeOf ? Object.getPrototypeOf : function(II) {
-         return II.__proto__ || Object.getPrototypeOf(II)
-       }, hI(II)
+     function lV(VV, GV) {
+       let {
+         _intern: FV,
+         _key: kV
+       } = VV;
+       const iV = kV(GV);
+       return FV.has(iV) ? FV.get(iV) : (FV.set(iV, GV), GV)
```

#### 18. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L162-L168` → after: `L20214-L20220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR20214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L20214-L20220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/154.js#L20214-L20220) · [Before (L162-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/154.js#L162-L168)

```diff
-     function pI(II, LI, eI) {
-       return LI in II ? Object.defineProperty(II, LI, {
-         value: eI,
-         enumerable: !0,
-         configurable: !0,
-         writable: !0
-       }) : II[LI] = eI, II
+     function fV(VV, GV) {
+       let {
+         _intern: FV,
+         _key: kV
+       } = VV;
+       const iV = kV(GV);
+       return FV.has(iV) && (GV = FV.get(iV), FV.delete(iV)), GV
```

#### 19. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L202-L465` → after: `L20223-L20224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR20223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L20223-L20224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/154.js#L20223-L20224) · [Before (L202-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/154.js#L202-L465)

```diff
-         function KI(II, LI) {
-           var eI;
-           return function(II, LI) {
-             if (!(II instanceof LI)) throw new TypeError("Cannot call a class as a function")
-           }(this, KI), pI(BI(eI = aI.call(this, II, LI)), "handleFormat", (function(II) {
-             var LI = eI.props.format;
-             return LI ? LI(II) : II
-           })), pI(BI(eI), "handleUpdate", (function() {
-             if (eI.slider) {
-               var II = eI.props.orientation,
-                 LI = (0, fI.capitalize)(zI.orientation[II].dimension),
-                 AI = eI.slider["offset".concat(LI)],
-                 XI = eI.handle["offset".concat(LI)];
-               eI.setState({
-                 limit: AI - XI,
-                 grab: XI / 2
- ... (248 more removed lines; see GitHub link above)
+     function KV(VV) {
+       return null !== VV && "object" === typeof VV ? VV.valueOf() : VV
```

#### 20. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L467-L469` → after: `L20226-L20227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR20226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L20226-L20227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/154.js#L20226-L20227) · [Before (L467-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/154.js#L467-L469)

```diff
-   },
-   7876: (II, LI, eI) => {
-     var AI = eI(7884);
+     var yV = FV(9272);
+     const IV = Symbol("implicit");
```

#### 21. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L471` → after: `L20229-L20233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR20229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L20229-L20233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/154.js#L20229-L20233) · [Before (L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/154.js#L471)

```diff
-     function XI() {}
+     function dV() {
+       var VV = new kV,
+         GV = [],
+         FV = [],
+         iV = IV;
```

#### 22. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L473-L478` → after: `L20235-L20239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR20235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L20235-L20239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/154.js#L20235-L20239) · [Before (L473-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/154.js#L473-L478)

```diff
-     function aI() {}
-     aI.resetWarningCache = XI, II.exports = function() {
-       function II(II, LI, eI, XI, aI, KI) {
-         if (KI !== AI) {
-           var SI = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
-           throw SI.name = "Invariant Violation", SI
+       function lV(kV) {
+         let lV = VV.get(kV);
+         if (void 0 === lV) {
+           if (iV !== IV) return iV;
+           VV.set(kV, lV = GV.push(kV) - 1)
```

#### 23. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L481-L482` → after: `L20243-L20246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR20243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L20243-L20246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/154.js#L20243-L20246) · [Before (L481-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/154.js#L481-L482)

```diff
- 
-       function LI() {
+       return lV.domain = function(FV) {
+         if (!arguments.length) return GV.slice();
+         GV = [], VV = new kV;
+         for (const kV of FV) VV.has(kV) || VV.set(kV, GV.push(kV) - 1);
```

#### 24. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L484-L509` → after: `L20248-L20254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR20248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L20248-L20254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/154.js#L20248-L20254) · [Before (L484-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/154.js#L484-L509)

```diff
-       }
-       II.isRequired = II;
-       var eI = {
-         array: II,
-         bigint: II,
-         bool: II,
-         func: II,
-         number: II,
-         object: II,
-         string: II,
-         symbol: II,
-         any: II,
-         arrayOf: LI,
-         element: II,
-         elementType: II,
-         instanceOf: LI,
- ... (10 more removed lines; see GitHub link above)
+       }, lV.range = function(VV) {
+         return arguments.length ? (FV = Array.from(VV), lV) : FV.slice()
+       }, lV.unknown = function(VV) {
+         return arguments.length ? (iV = VV, lV) : iV
+       }, lV.copy = function() {
+         return dV(GV, FV).unknown(iV)
+       }, yV.f.apply(lV, arguments), lV
```

#### 25. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L512-L520` → after: `L20257-L20259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR20257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L20257-L20259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/154.js#L20257-L20259) · [Before (L512-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/154.js#L512-L520)

```diff
-   7870: (II, LI, eI) => {
-     II.exports = eI(7876)()
-   },
-   7884: II => {
-     II.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
-   },
-   10196: (II, LI, eI) => {
-     eI.r(LI), eI.d(LI, {
-       default: () => mI
+   9347: (VV, GV, FV) => {
+     FV.d(GV, {
+       e: () => kV
```

#### 26. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L522-L649` → after: `L20261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR20261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L20261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/154.js#L20261) · [Before (L522-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/154.js#L522-L649)

```diff
-     var AI = function() {
-         if ("undefined" !== typeof Map) return Map;
- 
-         function II(II, LI) {
-           var eI = -1;
-           return II.some((function(II, AI) {
-             return II[0] === LI && (eI = AI, !0)
-           })), eI
-         }
-         return function() {
-           function LI() {
-             this.__entries__ = []
-           }
-           return Object.defineProperty(LI.prototype, "size", {
-             get: function() {
-               return this.__entries__.length
- ... (112 more removed lines; see GitHub link above)
+     Array.prototype.slice;
```

#### 27. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L652` → after: `L20264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR20264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L20264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/154.js#L20264) · [Before (L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/154.js#L652)

```diff
-       return parseFloat(II) || 0
+       return "object" === typeof VV && "length" in VV ? VV : Array.from(VV)
```

#### 28. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L654` → after: `L20266-L20267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR20266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L20266-L20267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/154.js#L20266-L20267) · [Before (L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/154.js#L654)

```diff
- 
+   },
+   9227: (VV, GV, FV) => {
```

#### 29. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L656-L659` → after: `L20269-L20271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR20269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L20269-L20271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/154.js#L20269-L20271) · [Before (L656-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/154.js#L656-L659)

```diff
-       for (var LI = [], eI = 1; eI < arguments.length; eI++) LI[eI - 1] = arguments[eI];
-       return LI.reduce((function(LI, eI) {
-         return LI + HI(II["border-" + eI + "-width"])
-       }), 0)
+       return function() {
+         return VV
+       }
```

#### 30. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L663-L671` → after: `L20287-L20299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR20287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L20287-L20299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/154.js#L20287-L20299) · [Before (L663-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/154.js#L663-L671)

```diff
-       var LI = II.clientWidth,
-         eI = II.clientHeight;
-       if (!LI && !eI) return TI;
-       var AI = yI(II).getComputedStyle(II),
-         XI = function(II) {
-           for (var LI = {}, eI = 0, AI = ["top", "right", "bottom", "left"]; eI < AI.length; eI++) {
-             var XI = AI[eI],
-               aI = II["padding-" + XI];
-             LI[XI] = HI(aI)
+       this._ += VV[0];
+       for (let GV = 1, FV = VV.length; GV < FV; ++GV) this._ += arguments[GV] + VV[GV]
+     }
+     class yV {
+       constructor(VV) {
+         this._x0 = this._y0 = this._x1 = this._y1 = null, this._ = "", this._append = null == VV ? KV : function(VV) {
+           let GV = Math.floor(VV);
+           if (!(GV >= 0)) throw new Error(`invalid digits: ${VV}`);
+           if (GV > 15) return KV;
+           const FV = 10 ** GV;
+           return function(VV) {
+             this._ += VV[0];
+             for (let GV = 1, kV = VV.length; GV < kV; ++GV) this._ += Math.round(arguments[GV] * FV) / FV + VV[GV]
```

#### 31. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L673-L692` → after: `L20301-L20359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR20301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L20301-L20359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/154.js#L20301-L20359) · [Before (L673-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/154.js#L673-L692)

```diff
-           return LI
-         }(AI),
-         aI = XI.left + XI.right,
-         KI = XI.top + XI.bottom,
-         SI = HI(AI.width),
-         fI = HI(AI.height);
-       if ("border-box" === AI.boxSizing && (Math.round(SI + aI) !== LI && (SI -= vI(AI, "left", "right") + aI), Math.round(fI + KI) !== eI && (fI -= vI(AI, "top", "bottom") + KI)), ! function(II) {
-           return II === yI(II).document.documentElement
-         }(II)) {
-         var GI = Math.round(SI + aI) - LI,
-           uI = Math.round(fI + KI) - eI;
-         1 !== Math.abs(GI) && (SI -= GI), 1 !== Math.abs(uI) && (fI -= uI)
-       }
-       return hI(XI.left, XI.top, SI, fI)
-     }
-     var JI = "undefined" !== typeof SVGGraphicsElement ? function(II) {
- ... (4 more removed lines; see GitHub link above)
+         }(VV)
+       }
+       moveTo(VV, GV) {
+         this._append`M${this._x0=this._x1=+VV},${this._y0=this._y1=+GV}`
+       }
+       closePath() {
+         null !== this._x1 && (this._x1 = this._x0, this._y1 = this._y0, this._append`Z`)
+       }
+       lineTo(VV, GV) {
+         this._append`L${this._x1=+VV},${this._y1=+GV}`
+       }
+       quadraticCurveTo(VV, GV, FV, kV) {
+         this._append`Q${+VV},${+GV},${this._x1=+FV},${this._y1=+kV}`
+       }
+       bezierCurveTo(VV, GV, FV, kV, iV, lV) {
+         this._append`C${+VV},${+GV},${+FV},${+kV},${this._x1=+iV},${this._y1=+lV}`
+ ... (43 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L695-L698` → after: `L20362-L20372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR20362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L20362-L20372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/154.js#L20362-L20372) · [Before (L695-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/154.js#L695-L698)

```diff
-       return XI ? JI(II) ? function(II) {
-         var LI = II.getBBox();
-         return hI(0, 0, LI.width, LI.height)
-       }(II) : cI(II) : TI
+       let GV = 3;
+       return VV.digits = function(FV) {
+         if (!arguments.length) return GV;
+         if (null == FV) GV = null;
+         else {
+           const VV = Math.floor(FV);
+           if (!(VV >= 0)) throw new RangeError(`invalid digits: ${FV}`);
+           GV = VV
+         }
+         return VV
+       }, () => new yV(GV)
```

#### 33. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L701-L706` → after: `L20383-L20388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR20383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L20383-L20388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/154.js#L20383-L20388) · [Before (L701-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/154.js#L701-L706)

```diff
-     function hI(II, LI, eI, AI) {
-       return {
-         x: II,
-         y: LI,
-         width: eI,
-         height: AI
+     function lV(VV, GV) {
+       if (!VV) {
+         if (kV) throw new Error(iV);
+         var FV = "function" === typeof GV ? GV() : GV,
+           lV = FV ? "".concat(iV, ": ").concat(FV) : iV;
+         throw new Error(lV)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/155.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/155.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe)

#### 1. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L3` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/155.js#L2) · [Before (L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/155.js#L3)

```diff
- export const ids = [155];
+ export const ids = [155, 708];
```

#### 2. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L5-L14` → after: `L4-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L4-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/155.js#L4-L42) · [Before (L5-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/155.js#L5-L14)

```diff
-   41545: (II, LI) => {
-     var eI = "anchor",
-       AI = [9875],
-       XI = "f13d",
-       aI = "M288 64a32 32 0 1 0 0 64 32 32 0 1 0 0-64zM192 96c0-53 43-96 96-96s96 43 96 96c0 41.8-26.7 77.4-64 90.5l0 257.9c62.9-14.3 110.2-69.7 111.9-136.5l-16.1 14.1c-10 8.7-25.1 7.7-33.9-2.3s-7.7-25.1 2.3-33.9l64-56c9-7.9 22.6-7.9 31.6 0l64 56c10 8.7 11 23.9 2.3 33.9s-23.9 11- … [truncated]
-     LI.b = {
-       prefix: "fas",
-       iconName: eI,
-       icon: [576, 512, AI, XI, aI]
-     }, LI.e = LI.b
+   10349: (VV, GV, FV) => {
+     FV.r(GV), FV.d(GV, {
+       default: () => dV
+     });
+     var kV = FV(2043),
+       iV = FV(1979),
+       lV = FV(1565),
+       fV = FV(10354),
+       KV = FV(10331),
+       yV = FV(7957),
+       IV = FV(1444);
+ 
+     function dV() {
+       const {
+         t: VV
+       } = (0, lV.D)(), GV = (0, kV.useNavigatePreserveSearch)();
+ ... (23 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L16-L18` → after: `L44-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L44-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/155.js#L44-L47) · [Before (L16-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/155.js#L16-L18)

```diff
-   10503: (II, LI) => {
-     Object.defineProperty(LI, "__esModule", {
-       value: !0
+   10419: (VV, GV, FV) => {
+     FV.d(GV, {
+       e: () => iV,
+       i: () => lV
```

#### 4. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L20-L28` → after: `L49-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L49-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/155.js#L49-L55) · [Before (L20-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/155.js#L20-L28)

```diff
-     var eI = "bolt",
-       AI = [9889, "zap"],
-       XI = "f0e7",
-       aI = "M338.8-9.9c11.9 8.6 16.3 24.2 10.9 37.8L271.3 224 416 224c13.5 0 25.5 8.4 30.1 21.1s.7 26.9-9.6 35.5l-288 240c-11.3 9.4-27.4 9.9-39.3 1.3s-16.3-24.2-10.9-37.8L176.7 288 32 288c-13.5 0-25.5-8.4-30.1-21.1s-.7-26.9 9.6-35.5l288-240c11.3-9.4 27.4-9.9 39.3-1.3z";
-     LI.definition = {
-       prefix: "fas",
-       iconName: eI,
-       icon: [448, 512, AI, XI, aI]
-     }, LI.faBolt = LI.definition, LI.prefix = "fas", LI.iconName = eI, LI.width = 448, LI.height = 512, LI.ligatures = AI, LI.unicode = XI, LI.svgPathData = aI, LI.aliases = AI
+     var kV = FV(36);
+     const iV = "shaderPack";
+     async function lV() {
+       var VV;
+       let GV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+       return null !== (VV = await kV.g.getItem(iV, GV)) && void 0 !== VV ? VV : null
+     }
```

#### 5. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L30-L294` → after: `L57-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L57-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/155.js#L57-L58) · [Before (L30-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/155.js#L30-L294)

```diff
-   10599: (II, LI) => {
-     var eI = "circle",
-       AI = [128308, 128309, 128992, 128993, 128994, 128995, 128996, 9679, 9898, 9899, 11044, 61708, 61915],
-       XI = "f111",
-       aI = "M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z";
-     LI.d = {
-       prefix: "fas",
-       iconName: eI,
-       icon: [512, 512, AI, XI, aI]
-     }, LI.f = LI.d
-   },
-   41549: (II, LI) => {
-     var eI = "cloud",
-       AI = [9729],
-       XI = "f0c2",
-       aI = "M0 336c0 79.5 64.5 144 144 144l304 0c70.7 0 128-57.3 128-128 0-51.6-30.5-96.1-74.5-116.3 6.7-13.1 10.5-28 10.5-43.7 0-53-43-96-96-96-17.7 0-34.2 4.8-48.4 13.1-24.1-45.8-72.2-77.1-127.6-77.1-79.5 0-144 64.5-144 144 0 8 .7 15.9 1.9 23.5-56.9 19.2-97.9 73.1-97.9 136.5z";
- ... (249 more removed lines; see GitHub link above)
+   8082: (VV, GV, FV) => {
+     var kV = FV(8090);
```

#### 6. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L337-L338` → after: `L101-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L101-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/155.js#L101-L102) · [Before (L337-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/155.js#L337-L338)

```diff
-   7870: (II, LI, eI) => {
-     II.exports = eI(7876)()
+   8078: (VV, GV, FV) => {
+     VV.exports = FV(8082)()
```

#### 7. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L340` → after: `L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/155.js#L104) · [Before (L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/155.js#L340)

```diff
-   7884: II => {
+   8090: VV => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/156.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/156.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4)

#### 1. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/156.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/156.js#L2)

```diff
- export const ids = [156, 157];
+ export const ids = [156];
```

#### 2. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L4-L7` → after: `L4-L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L4-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/156.js#L4-L446) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/156.js#L4-L7)

```diff
-   7897: (II, LI, eI) => {
-     eI.d(LI, {
-       e: () => KI,
-       h: () => aI
+   10448: (VV, GV, FV) => {
+     function kV(VV) {
+       return kV = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(VV) {
+         return typeof VV
+       } : function(VV) {
+         return VV && "function" == typeof Symbol && VV.constructor === Symbol && VV !== Symbol.prototype ? "symbol" : typeof VV
+       }, kV(VV)
+     }
+     Object.defineProperty(GV, "__esModule", {
+       value: !0
+     }), GV.default = void 0;
+     var iV = XV(FV(1414)),
+       lV = function(VV, GV) {
+         if (!GV && VV && VV.__esModule) return VV;
+         if (null === VV || "object" !== kV(VV) && "function" !== typeof VV) return {
+           default: VV
+ ... (427 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L9-L28` → after: `L448-L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L448-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/156.js#L448-L449) · [Before (L9-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/156.js#L9-L28)

```diff
-     var AI = eI(1451),
-       XI = eI(1905);
-     async function aI(II, LI) {
-       try {
-         return await XI.b.getGame(II, LI, !0)
-       } catch (eI) {
-         if ((0, XI.c)(eI)) throw eI;
-         return console.error("Failed to get game, asking again", eI), await XI.b.getGame(II, LI, !0)
-       }
-     }
-     async function KI(II) {
-       const LI = await fetch(`${AI.clientSideServerUrls.s3Url}/${II}`, {
-         headers: {
-           Accept: "application/json"
-         }
-       });
- ... (4 more removed lines; see GitHub link above)
+     var tV = OV;
+     GV.default = tV
```

#### 4. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L30-L36` → after: `L451-L520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L451-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/156.js#L451-L520) · [Before (L30-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/156.js#L30-L36)

```diff
-   12943: (II, LI, eI) => {
-     eI.d(LI, {
-       b: () => TI,
-       d: () => fI,
-       g: () => GI,
-       j: () => yI,
-       m: () => HI
+   10446: (VV, GV, FV) => {
+     var kV;
+     GV.c = void 0;
+     var iV = ((kV = FV(10448)) && kV.__esModule ? kV : {
+       default: kV
+     }).default;
+     GV.c = iV
+   },
+   10456: (VV, GV) => {
+     Object.defineProperty(GV, "__esModule", {
+       value: !0
+     }), GV.capitalize = function(VV) {
+       return VV.charAt(0).toUpperCase() + VV.substr(1)
+     }, GV.clamp = function(VV, GV, FV) {
+       return Math.min(Math.max(VV, GV), FV)
+     }
+ ... (54 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L38-L104` → after: `L522-L794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L522-L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/156.js#L522-L794) · [Before (L38-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/156.js#L38-L104)

```diff
-     var AI = eI(707),
-       XI = eI(1490),
-       aI = eI(2331);
-     const KI = 5e3;
- 
-     function SI(II) {
-       return II.code !== AI.o.REQUEST_TO_MATCHMAKING || !0 === II.debugResult.VL ? null : void 0 !== II.debugResult.error ? (0, aI.b)(II.debugResult.error) ? "unreachable" : null : II.message === AI.r || II.message === AI.k ? "noServer" : null
-     }
- 
-     function fI(II, LI) {
-       return XI.c.errorWithCode(II, AI.o.REQUEST_TO_MATCHMAKING, {
-         severity: "low",
-         ...void 0 !== LI && Number.isFinite(LI) ? {
-           retryAfterMs: LI
-         } : {}
-       })
- ... (51 more removed lines; see GitHub link above)
+     var kV = function() {
+         if ("undefined" !== typeof Map) return Map;
+ 
+         function VV(VV, GV) {
+           var FV = -1;
+           return VV.some((function(VV, kV) {
+             return VV[0] === GV && (FV = kV, !0)
+           })), FV
+         }
+         return function() {
+           function GV() {
+             this.__entries__ = []
+           }
+           return Object.defineProperty(GV.prototype, "size", {
+             get: function() {
+               return this.__entries__.length
+ ... (257 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L106-L248` → after: `L796-L799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L796-L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/156.js#L796-L799) · [Before (L106-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/156.js#L106-L248)

```diff
-         if (!AI.result.isError()) return eI.placed(), AI;
-         const II = AI.result.asError(),
-           {
-             retryAfterMs: GI,
-             ...uI
-           } = II.debugResult,
-           yI = void 0 === GI ? SI(II) : null;
-         if (void 0 === GI && null === yI) return AI;
-         const TI = await eI.waitToAskAgain(null !== GI && void 0 !== GI ? GI : KI, null === yI ? null : null !== (fI = AI.askedAt) && void 0 !== fI ? fI : AI.at);
-         if ("left" === TI) return null;
-         if ("over" === TI) {
-           if (null !== yI && !aI) return AI;
-           return {
-             result: XI.c.errorWithCode(II.message, II.code, {
-               ...uI,
-               serverWaitEnded: !0
- ... (127 more removed lines; see GitHub link above)
+         return (GV = tV.get(this))[VV].apply(GV, arguments)
+       }
+     }));
+     const AV = "undefined" !== typeof lV.ResizeObserver ? lV.ResizeObserver : qV
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/157.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/157.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076)

#### 1. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L4` → after: `L5-L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L5-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/157.js#L5-L343) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/157.js#L4)

```diff
-   7897: (II, LI, eI) => {
+   41553: (VV, GV) => {
+     var FV = "anchor",
+       kV = [9875],
+       iV = "f13d",
+       lV = "M288 64a32 32 0 1 0 0 64 32 32 0 1 0 0-64zM192 96c0-53 43-96 96-96s96 43 96 96c0 41.8-26.7 77.4-64 90.5l0 257.9c62.9-14.3 110.2-69.7 111.9-136.5l-16.1 14.1c-10 8.7-25.1 7.7-33.9-2.3s-7.7-25.1 2.3-33.9l64-56c9-7.9 22.6-7.9 31.6 0l64 56c10 8.7 11 23.9 2.3 33.9s-23.9 11- … [truncated]
+     GV.e = {
+       prefix: "fas",
+       iconName: FV,
+       icon: [576, 512, kV, iV, lV]
+     }, GV.g = GV.e
+   },
+   10735: (VV, GV) => {
+     Object.defineProperty(GV, "__esModule", {
+       value: !0
+     });
+     var FV = "bolt",
+ ... (323 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L6-L7` → after: `L345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/157.js#L345) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/157.js#L6-L7)

```diff
-       e: () => KI,
-       h: () => aI
+       e: () => fV
```

#### 3. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L9-L17` → after: `L347-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L347-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/157.js#L347-L366) · [Before (L9-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/157.js#L9-L17)

```diff
-     var AI = eI(1451),
-       XI = eI(1905);
-     async function aI(II, LI) {
-       try {
-         return await XI.b.getGame(II, LI, !0)
-       } catch (eI) {
-         if ((0, XI.c)(eI)) throw eI;
-         return console.error("Failed to get game, asking again", eI), await XI.b.getGame(II, LI, !0)
-       }
+     var kV = FV(76);
+     const iV = kV.useLayoutEffect;
+     const lV = function(VV) {
+       var GV = (0, kV.useRef)(VV);
+       return iV((function() {
+         GV.current = VV
+       })), GV
+     };
+     var fV = function(VV) {
+       var GV = lV(VV);
+       (0, kV.useEffect)((function() {
+         var VV = function(VV) {
+           var FV;
+           if (null != GV.current && (FV = GV.current(VV)), VV.defaultPrevented && (VV.returnValue = ""), "string" === typeof FV) return VV.returnValue = FV, FV
+         };
+         return window.addEventListener("beforeunload", VV),
+ ... (4 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L19-L41` → after: `L368-L482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L368-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/157.js#L368-L482) · [Before (L19-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/157.js#L19-L41)

```diff
-     async function KI(II) {
-       const LI = await fetch(`${AI.clientSideServerUrls.s3Url}/${II}`, {
-         headers: {
-           Accept: "application/json"
-         }
-       });
-       if (404 === LI.status || 403 === LI.status) return null;
-       if (!LI.ok) throw new Error(`Failed to download the texture pack (${LI.status})`);
-       return await LI.json()
-     }
-   },
-   44331: (II, LI, eI) => {
-     eI.r(LI), eI.d(LI, {
-       gamePackSource: () => XI
-     });
-     var AI = eI(7897);
- ... (7 more removed lines; see GitHub link above)
+   },
+   42340: VV => {
+     var GV, FV = "undefined" !== typeof window ? window.navigator.userAgent : "",
+       kV = /OS X/.test(FV),
+       iV = /Opera/.test(FV),
+       lV = !/like Gecko/.test(FV) && !iV,
+       fV = VV.exports = {
+         0: kV ? "<menu>" : "<UNK>",
+         1: "<mouse 1>",
+         2: "<mouse 2>",
+         3: "<break>",
+         4: "<mouse 3>",
+         5: "<mouse 4>",
+         6: "<mouse 5>",
+         8: "<backspace>",
+         9: "<tab>",
+ ... (99 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/158.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/158.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056)

#### 1. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/158.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/158.js#L2)

```diff
- export const ids = [158, 163, 201];
+ export const ids = [158, 159];
```

#### 2. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L4` → after: `L4-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L4-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/158.js#L4-L30) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/158.js#L4)

```diff
-   7936: (II, LI, eI) => {
+   8101: (VV, GV, FV) => {
+     FV.d(GV, {
+       b: () => fV,
+       c: () => lV
+     });
+     var kV = FV(1572),
+       iV = FV(2019);
+     async function lV(VV, GV) {
+       try {
+         return await iV.e.getGame(VV, GV, !0)
+       } catch (FV) {
+         if ((0, iV.f)(FV)) throw FV;
+         return console.error("Failed to get game, asking again", FV), await iV.e.getGame(VV, GV, !0)
+       }
+     }
+     async function fV(VV) {
+ ... (11 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L7-L51` → after: `L33-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L33-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/158.js#L33-L52) · [Before (L7-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/158.js#L7-L51)

```diff
-       h: () => GI
-     });
-     var AI = eI(73),
-       XI = eI(1853),
-       aI = eI(1438),
-       KI = eI(121),
-       SI = eI(5923),
-       fI = eI(1336);
- 
-     function GI() {
-       return !(0, KI.isMobile)()
-     }
- 
-     function uI(II) {
-       let {
-         disabled: LI,
- ... (29 more removed lines; see GitHub link above)
+       h: () => yV,
+       l: () => IV,
+       n: () => XV,
+       q: () => LV
+     });
+     var kV = FV(453),
+       iV = FV(1614),
+       lV = FV(2459);
+     const fV = 5e3;
+ 
+     function KV(VV) {
+       return VV.code !== kV.o.REQUEST_TO_MATCHMAKING || !0 === VV.debugResult.uG ? null : void 0 !== VV.debugResult.error ? (0, lV.c)(VV.debugResult.error) ? "unreachable" : null : VV.message === kV.p || VV.message === kV.m ? "noServer" : null
+     }
+ 
+     function yV(VV, GV) {
+       return iV.c.errorWithCode(VV, kV.o.REQUEST_TO_MATCHMAKING, {
+ ... (4 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L54-L94` → after: `L55-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L55-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/158.js#L55-L92) · [Before (L54-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/158.js#L54-L94)

```diff
-   },
-   10086: (II, LI, eI) => {
-     eI.d(LI, {
-       d: () => SI,
-       e: () => fI
-     });
-     var AI = eI(1771),
-       XI = eI(7917),
-       aI = eI(1336);
-     const KI = {
-       strict: "shaderPack:variantStrict",
-       nonStrict: "shaderPack:variantNonStrict",
-       terrain: "shaderPack:variantTerrain",
-       liquid: "shaderPack:variantLiquid",
-       model: "shaderPack:variantModel",
-       sky: "shaderPack:variantSky"
- ... (25 more removed lines; see GitHub link above)
+ 
+     function IV(VV) {
+       return iV.c.errorWithCode(String(VV), kV.o.REQUEST_TO_MATCHMAKING, {
+         error: VV,
+         severity: "medium"
+       })
+     }
+     const dV = new WeakSet;
+ 
+     function XV(VV) {
+       dV.add(VV)
+     }
+     class MV {
+       constructor(VV, GV) {
+         this.joinSignal = VV, this.onWaiting = GV, this.deadline = null, this.transientDeadline = null, this.restartWaits = 0, this.transientWaits = 0, this.shownWaiting = !1, dV.has(VV) && (this.deadline = performance.now(), this.transientDeadline = this.deadline)
+       }
+ ... (22 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L96-L220` → after: `L94-L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L94-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/158.js#L94-L124) · [Before (L96-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/158.js#L96-L220)

```diff
-             })]
-           }, LI)
-         })), eI > 0 && (0, aI.jsx)("li", {
-           children: AI("shaderPack:moreErrors", {
-             count: String(eI)
-           })
-         })]
-       })
-     }
- 
-     function fI(II) {
-       let {
-         className: LI,
-         label: eI,
-         diagnostics: XI,
-         t: KI
- ... (109 more removed lines; see GitHub link above)
+             }))
+           }(FV, this.joinSignal) ? "again" : "left")
+       }
+       placed() {
+         this.shownWaiting && this.onWaiting(!1)
+       }
+     }
+     async function LV(VV, GV, FV) {
+       let kV = VV,
+         lV = !1;
+       for (;;) {
+         var yV;
+         if (!kV.result.isError()) return FV.placed(), kV;
+         const VV = kV.result.asError(),
+           {
+             retryAfterMs: IV,
+ ... (15 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L226-L279` → after: `L131-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L131-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/158.js#L131-L141) · [Before (L226-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/158.js#L226-L279)

```diff
-   7917: (II, LI, eI) => {
-     eI.d(LI, {
-       d: () => SI,
-       e: () => KI,
-       h: () => aI
-     });
-     var AI = eI(7926);
-     const XI = [II => II.strict ? "strict" : "nonStrict", II => II.program];
- 
-     function aI(II, LI) {
-       let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-       const AI = {};
-       for (const XI in eI) AI[XI] = `\0${XI}\0`;
-       return II(LI, AI).replace(/\0(\w+)\0/g, ((II, LI) => eI[LI]))
-     }
- 
- ... (38 more removed lines; see GitHub link above)
+   44358: (VV, GV, FV) => {
+     FV.r(GV), FV.d(GV, {
+       gamePackSource: () => iV
+     });
+     var kV = FV(8101);
+ 
+     function iV(VV) {
+       return {
+         packKey: async GV => (await (0, kV.c)(VV, GV)).customTexturePackKey,
+         fetchPack: kV.b
+       }
```

#### 7. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L282-L333` → after: `L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/158.js#L144) · [Before (L282-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/158.js#L282-L333)

```diff
-   10158: (II, LI, eI) => {
-     eI.d(LI, {
-       b: () => TI
-     });
-     var AI = eI(73),
-       XI = eI(7750),
-       aI = eI(1438),
-       KI = eI(7748),
-       SI = eI(1336);
-     const fI = "\ue000",
-       GI = "\ue001",
-       uI = new RegExp(`([${fI}${GI}])`);
- 
-     function yI(II) {
-       let {
-         href: LI,
- ... (36 more removed lines; see GitHub link above)
+   55208: (VV, GV, FV) => {
```

#### 8. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L335-L572` → after: `L146-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L146-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/158.js#L146-L185) · [Before (L335-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/158.js#L335-L572)

```diff
-       ShaderPackPublishForm: () => zI
-     });
-     var AI = eI(73),
-       XI = eI(7750),
-       aI = eI(410),
-       KI = eI(7931),
-       SI = eI(1771),
-       fI = eI(1853),
-       GI = eI(2203),
-       uI = eI(1367),
-       yI = eI(10086),
-       TI = eI(10090),
-       HI = eI(1905),
-       vI = eI(1438),
-       cI = eI(10102),
-       JI = eI(10136),
- ... (222 more removed lines; see GitHub link above)
+       fetchGuestContext: () => jV,
+       guestJoinTarget: () => OV,
+       guestJoinWithPack: () => eV,
+       guestPackForGame: () => RV,
+       invalidateGuestTrafficCode: () => oV
+     });
+     var kV = FV(1614),
+       iV = FV(1572),
+       lV = FV(2019),
+       fV = FV(116),
+       KV = FV(42102),
+       yV = FV(13157),
+       IV = FV(1475),
+       dV = FV(41744),
+       XV = FV(44358),
+       MV = FV(44127);
+ ... (24 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L575-L606` → after: `L188-L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L188-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/158.js#L188-L198) · [Before (L575-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/158.js#L575-L606)

```diff
- 
-     function KI() {
-       return aI ??= Promise.all([eI.e(100), eI.e(175)]).then((() => eI(43825))).then((II => {
-         let {
-           FORMER_BLOCK_IMAGE_NAMES: LI,
-           textureNameToIndex: eI,
-           textureAnimationData: aI
-         } = II;
-         return XI ??= (0, AI.h)(eI, aI, LI), XI
-       })), aI
-     }
- 
-     function SI() {
-       if (null === XI) throw new Error("Shader pack textures read before loadShaderPackTextures");
-       return XI
-     }
- ... (16 more removed lines; see GitHub link above)
+     async function wV() {
+       if ((null === gV || gV.hasExpired()) && (YV ??= (0, IV.fetchAnonymousUserContext)(!0, {
+           canPrompt: !1
+         }).then((VV => {
+           gV = VV
+         })).finally((() => {
+           YV = null
+         })), await YV), null === gV) throw new Error("no guest context to post as");
+       return gV.getMetricsCookies()
+     }
+     async function oV() {
```

#### 10. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L608-L683` → after: `L200-L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L200-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/158.js#L200-L217) · [Before (L608-L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/158.js#L608-L683)

```diff
-       const eI = null !== (LI = II.warnings) && void 0 !== LI ? LI : [],
-         AI = II.errors.length > 0 && 0 === II.moreErrors && II.errors.every((II => null !== II.file && GI.some((LI => II.message.includes(LI))) && eI.some((LI => LI.file === II.file && LI.line === II.line))));
-       return AI ? {
-         forWarnings: AI,
-         errors: eI,
-         warnings: []
-       } : {
-         forWarnings: AI,
-         errors: II.errors,
-         warnings: eI
-       }
-     }
- 
-     function yI(II, LI, eI) {
-       let AI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, SI.u)();
-       return TI(II, II.Bx(LI, (0, KI.shaderPackTextures)()), eI, AI)
- ... (60 more removed lines; see GitHub link above)
+       await (null === (VV = gV) || void 0 === VV ? void 0 : VV.invalidateTrafficCode())
+     }
+     async function OV(VV, GV, FV) {
+       let fV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
+       LV();
+       const dV = null !== fV && void 0 !== fV ? fV : await (0, IV.fetchAnonymousUserContext)(!0, {
+         canPrompt: !1
+       });
+       if (gV = dV, dV.isLoggedIn()) throw new Error("the shell's page joins as a guest only");
+       const XV = await async function(VV, GV, FV) {
+         const iV = async iV => {
+           const fV = performance.now();
+           let IV;
+           try {
+             const fV = await lV.e.matchmakePlayer(VV, GV, FV, (0, KV.d)(), iV);
+             IV = "gameServerHost" in fV ? kV.c.value(fV) : (0, yV.h)(fV.failReason)
+ ... (2 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L685-L689` → after: `L219-L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L219-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/158.js#L219-L239) · [Before (L685-L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/158.js#L685-L689)

```diff
-         };
-       return await (0, aI.replaceShaderPack)(II, yI, LI) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), yI
-     }
- 
-     function vI(II, LI, eI) {
+           return {
+             result: IV,
+             at: performance.now(),
+             askedAt: fV
+           }
+         }, fV = new yV.e((new AbortController).signal, (() => {})), IV = await (0, yV.q)(await iV(!1), iV, fV);
+         if (!IV.result.isError()) return IV.result.getValue();
+         const dV = IV.result.asError(),
+           {
+             error: XV
+           } = dV.debugResult;
+         if (XV instanceof Error) throw XV;
+         if (void 0 !== XV) throw new Error(dV.message);
+         throw new Error(`matchmaking refused: ${dV.message}`)
+       }(dV, GV, VV), jV = performance.now(), RV = iV.clientSideServerUrls.getServerWebSocketUrlFromServerUrl(XV.gameServerHost);
+       if (RV.isError()) throw new Error(`no socket URL for ${XV.gameServerHost}: ${RV.asError().message}`);
+ ... (5 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L691-L803` → after: `L241-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L241-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/158.js#L241-L243) · [Before (L691-L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/158.js#L691-L803)

```diff
-         headerVersion: (0, aI.pageShaderPackValidationVersion)(II),
-         ok: 0 === LI.length,
-         errors: LI.slice(0, fI),
-         moreErrors: Math.max(0, LI.length - fI),
-         offInStrict: eI.offInStrict,
-         warnings: eI.warnings
-       }
-     }
-   },
-   7931: (II, LI, eI) => {
-     eI.d(LI, {
-       d: () => SI,
-       f: () => KI,
-       g: () => AI,
-       h: () => cI,
-       i: () => yI,
- ... (97 more removed lines; see GitHub link above)
+         target: {
+           ...await (0, MV.h)(dV, eV, FV, !1),
+           postCookies: wV
```

#### 13. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L805-L878` → after: `L245-L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L245-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/158.js#L245-L246) · [Before (L805-L878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/158.js#L805-L878)

```diff
-         SI = new Set(XI.map((II => {
-           let [LI] = II;
-           return KI(LI)?.root ?? LI
-         }))),
-         fI = (II, eI) => {
-           const AI = II.replace(/_?0$/, "");
-           return (LI[eI]?.numAnimStates ?? 0) > 1 && !SI.has(AI) ? AI : II
-         },
-         GI = new Map;
-       for (const [vI, cI] of XI) GI.set(cI, fI(KI(vI)?.root ?? vI, cI));
-       const uI = XI.reduce(((II, LI) => {
-           let [, eI] = LI;
-           return Math.max(II, eI + 1)
-         }), 0),
-         yI = Array.from({
-           length: uI
- ... (58 more removed lines; see GitHub link above)
+         matchedAt: jV,
+         freshMs: MV.d
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/159.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/159.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb)

#### 1. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/159.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/159.js#L2)

```diff
- export const ids = [159, 293];
+ export const ids = [159];
```

#### 2. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/159.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/159.js#L4)

```diff
-   39278: (II, LI, eI) => {
+   8101: (VV, GV, FV) => {
```

#### 3. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L16111-L16254` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/159.js#L7) · [Before (L16111-L16254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/159.js#L16111-L16254)

```diff
-       c: () => XI,
-       f: () => SI,
-       h: () => yI,
-       l: () => GI,
-       o: () => KI,
-       p: () => cI,
-       s: () => JI,
-       w: () => pI,
-       z: () => HI
-     });
-     var AI = eI(441);
-     const XI = "bedwarsHud:",
-       aI = ["Coal", "Iron Bar", "Diamond", "Moonstone"];
- 
-     function KI(II) {
-       if ("" !== II) return {
- ... (128 more removed lines; see GitHub link above)
+       c: () => lV
```

#### 4. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L16256-L16320` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/159.js#L9-L10) · [Before (L16256-L16320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/159.js#L16256-L16320)

```diff
-     var AI = eI(707),
-       XI = eI(1518),
-       aI = eI(1451),
-       KI = eI(1374),
-       SI = eI(2290);
-     const fI = {
-       offline: "homePage:onboardingNameNoAccount",
-       outdated: "general:updatedReloading",
-       busy: "homePage:changeNameTooFast",
-       server: "homePage:changeNameFailed"
-     };
- 
-     function GI(II) {
-       return fI[II]
-     }
- 
- ... (49 more removed lines; see GitHub link above)
+     var kV = FV(1572),
+       iV = FV(2019);
```

#### 5. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L16428-L16435` → after: `L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/159.js#L13) · [Before (L16428-L16435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/159.js#L16428-L16435)

```diff
-         const II = GI(),
-           LI = navigator.gpu;
-         if (void 0 === II || void 0 === LI) return !1;
-         const eI = await (0, KI.n)(LI, {
-           seed: !1,
-           compatibility: II
-         });
-         return "string" !== typeof eI && eI.compatibility && !(0, KI.i)(eI.adapter)
+         return await iV.e.getGame(VV, GV, !0)
```

#### 6. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L16437-L16869` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/159.js#L15-L16) · [Before (L16437-L16869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/159.js#L16437-L16869)

```diff
-         return console.error("WebGPU compatibility-mode adapter request failed.", II), !1
-       }
-     }
-   },
-   9533: (II, LI, eI) => {
-     function AI(II) {
-       let LI = aI[II];
-       const eI = II.split(" ");
-       if (eI.splice(eI.length - 2, 2), eI.length > 0) {
-         const II = eI.join(" "),
-           AI = XI[II];
-         AI && (LI = AI)
-       }
-       return LI
-     }
-     eI.d(LI, {
- ... (417 more removed lines; see GitHub link above)
+         if ((0, iV.f)(FV)) throw FV;
+         return console.error("Failed to get game, asking again", FV), await iV.e.getGame(VV, GV, !0)
```

#### 7. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L16928-L17028` → after: `L19-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L19-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/159.js#L19-L22) · [Before (L16928-L17028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/159.js#L16928-L17028)

```diff
- 
-     function TI(II) {
-       return uI(II) || yI(II)
-     }
-     const HI = ["SuperGem", "MemberCore"];
- 
-     function vI(II) {
-       return HI.includes(II)
-     }
-     let cI = null;
- 
-     function JI() {
-       return cI ??= Object.keys(XI.h).filter(uI).sort(((II, LI) => Number(void 0 === XI.h[II].type) - Number(void 0 === XI.h[LI].type))), cI
-     }
- 
-     function BI(II) {
- ... (85 more removed lines; see GitHub link above)
+     async function fV(VV) {
+       const GV = await fetch(`${kV.clientSideServerUrls.s3Url}/${VV}`, {
+         headers: {
+           Accept: "application/json"
```

#### 8. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L17030-L17199` → after: `L24-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L24-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/159.js#L24-L27) · [Before (L17030-L17199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/159.js#L17030-L17199)

```diff
-       };
- 
-     function KI(II) {
-       var LI;
-       return null !== (LI = aI[II]) && void 0 !== LI ? LI : {
-         translationKey: ""
-       }
-     }
-     const SI = {
-       "Wood Enchanting Table": [{
-         min: 1,
-         max: 2
-       }, {
-         min: 3,
-         max: 4
-       }, {
- ... (154 more removed lines; see GitHub link above)
+       });
+       if (404 === GV.status || 403 === GV.status) return null;
+       if (!GV.ok) throw new Error(`Failed to download the texture pack (${GV.status})`);
+       return await GV.json()
```

#### 9. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L17202-L17214` → after: `L30-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L30-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/159.js#L30-L32) · [Before (L17202-L17214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/159.js#L17202-L17214)

```diff
-   39333: () => {},
-   7931: (II, LI, eI) => {
-     eI.d(LI, {
-       d: () => SI,
-       f: () => KI,
-       g: () => AI,
-       h: () => cI,
-       i: () => yI,
-       k: () => XI,
-       l: () => aI,
-       m: () => GI,
-       p: () => uI,
-       r: () => TI
+   44358: (VV, GV, FV) => {
+     FV.r(GV), FV.d(GV, {
+       gamePackSource: () => iV
```

#### 10. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L17216-L17275` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/159.js#L34) · [Before (L17216-L17275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/159.js#L17216-L17275)

```diff
-     const AI = 5;
- 
-     function XI(II) {
-       return II === AI
-     }
- 
-     function aI(II) {
-       return [...II.features]
-     }
-     const KI = 262144,
-       SI = 256,
-       fI = 256;
- 
-     function GI(II) {
-       if ("object" !== typeof II || null === II || Array.isArray(II)) return "The pack has no files.";
-       const LI = [];
- ... (44 more removed lines; see GitHub link above)
+     var kV = FV(8101);
```

#### 11. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L17370-L17381` → after: `L38-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L38-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/159.js#L38-L39) · [Before (L17370-L17381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/159.js#L17370-L17381)

```diff
-         named: [...TI].sort(((II, LI) => {
-           let [eI] = II, [AI] = LI;
-           return eI < AI ? -1 : eI > AI ? 1 : 0
-         })).map((II => {
-           let [LI, eI] = II;
-           return {
-             name: LI,
-             id: eI
-           }
-         })),
-         aliases: [...HI.values()],
-         layers: yI
+         packKey: async GV => (await (0, kV.c)(VV, GV)).customTexturePackKey,
+         fetchPack: kV.b
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/160.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/160.js` (29 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786)

#### 1. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/160.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/160.js#L2)

```diff
- export const ids = [160, 163, 201];
+ export const ids = [160, 165, 202];
```

#### 2. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/160.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/160.js#L4)

```diff
-   7926: (II, LI, eI) => {
+   8133: (VV, GV, FV) => {
```

#### 3. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L6` → after: `L6-L557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L6-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/160.js#L6-L557) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/160.js#L6)

```diff
-       b: () => AI.g,
+       b: () => dV,
+       c: () => IV
+     });
+     var kV = FV(76),
+       iV = FV(1979),
+       lV = FV(1565),
+       fV = FV(116),
+       KV = FV(6088),
+       yV = FV(1444);
+ 
+     function IV() {
+       return !(0, fV.isMobile)()
+     }
+ 
+     function dV(VV) {
+       let {
+ ... (536 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L8-L10` → after: `L559-L561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L559-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/160.js#L559-L561) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/160.js#L8-L10)

```diff
-       i: () => AI.k
-     });
-     var AI = eI(7931);
+       h: () => kV.q
+     });
+     var kV = FV(8124);
```

#### 5. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L16` → after: `L567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/160.js#L567) · [Before (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/160.js#L16)

```diff
-   43836: (II, LI, eI) => {
+   10393: (VV, GV, FV) => {
```

#### 6. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L18-L101` → after: `L569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/160.js#L569) · [Before (L18-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/160.js#L18-L101)

```diff
-       d: () => HI,
-       installListedShaderPack: () => TI
-     });
-     var AI = eI(7750),
-       XI = eI(7931),
-       aI = eI(1451),
-       KI = eI(10102),
-       SI = eI(7926),
-       fI = eI(5704),
-       GI = eI(5715),
-       uI = eI(10144),
-       yI = eI(10136);
-     async function TI(II) {
-       const LI = await (0, KI.loadPageShaderPackCompiler)();
-       if (null === LI) return {
-         kind: "failed",
- ... (68 more removed lines; see GitHub link above)
+       e: () => fV,
```

#### 7. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L104` → after: `L572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/160.js#L572) · [Before (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/160.js#L104)

```diff
-     var AI = eI(7931);
+     var kV = FV(8124);
```

#### 8. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L109` → after: `L577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/160.js#L577) · [Before (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/160.js#L109)

```diff
-       return aI ??= Promise.all([eI.e(100), eI.e(175)]).then((() => eI(43825))).then((II => {
+       return lV ??= Promise.all([FV.e(100), FV.e(176)]).then((() => FV(43867))).then((VV => {
```

#### 9. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L115` → after: `L583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/160.js#L583) · [Before (L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/160.js#L115)

```diff
-         return XI ??= (0, AI.h)(eI, aI, LI), XI
+         return iV ??= (0, kV.o)(FV, lV, GV), iV
```

#### 10. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L124` → after: `L592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/160.js#L592) · [Before (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/160.js#L124)

```diff
-   10136: (II, LI, eI) => {
+   10405: (VV, GV, FV) => {
```

#### 11. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L126` → after: `L594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/160.js#L594) · [Before (L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/160.js#L126)

```diff
-       d: () => uI,
+       b: () => dV,
```

#### 12. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L128-L134` → after: `L596-L602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L596-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/160.js#L596-L602) · [Before (L128-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/160.js#L128-L134)

```diff
-       i: () => yI
-     });
-     var AI = eI(5717),
-       XI = eI(10140),
-       aI = eI(10144),
-       KI = eI(10120),
-       SI = eI(769);
+       h: () => XV
+     });
+     var kV = FV(5868),
+       iV = FV(10409),
+       lV = FV(10411),
+       fV = FV(10393),
+       KV = FV(817);
```

#### 13. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L140` → after: `L608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/160.js#L608) · [Before (L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/160.js#L140)

```diff
-       const eI = null !== (LI = II.warnings) && void 0 !== LI ? LI : [],
+       const FV = null !== (GV = VV.warnings) && void 0 !== GV ? GV : [],
```

#### 14. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L154-L155` → after: `L622-L623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L622-L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/160.js#L622-L623) · [Before (L154-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/160.js#L154-L155)

```diff
-       let AI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, SI.u)();
-       return TI(II, II.Bx(LI, (0, KI.shaderPackTextures)()), eI, AI)
+       let kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, KV.F)();
+       return MV(VV, VV.eW(GV, (0, fV.shaderPackTextures)()), FV, kV)
```

#### 15. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L164` → after: `L632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/160.js#L632) · [Before (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/160.js#L164)

```diff
-       if (void 0 !== eI && (0, AI.z)(eI)) return vI(II, [], LI);
+       if (void 0 !== FV && (0, kV.w)(FV)) return jV(VV, [], GV);
```

#### 16. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L197` → after: `L665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/160.js#L665) · [Before (L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/160.js#L197)

```diff
-         return fI ? null : vI(II, II.Cx(eI.flat()), LI)
+         return yV ? null : jV(VV, VV.wW(FV.flat()), GV)
```

#### 17. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L206` → after: `L674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/160.js#L674) · [Before (L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/160.js#L206)

```diff
-       let fI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => LI.Bx((0, aI.storedShaderPackFiles)(II), (0, KI.shaderPackTextures)());
+       let yV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => GV.eW((0, lV.storedShaderPackFiles)(VV), (0, fV.shaderPackTextures)());
```

#### 18. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L208` → after: `L676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/160.js#L676) · [Before (L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/160.js#L208)

```diff
-       const GI = await TI(LI, fI(), (0, XI.shippedPresetOf)(II), (0, SI.u)());
+       const IV = await MV(GV, yV(), (0, iV.shippedPresetOf)(VV), (0, KV.F)());
```

#### 19. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L213` → after: `L681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/160.js#L681) · [Before (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/160.js#L213)

```diff
-           validation: uI ? GI : {
+           validation: dV ? IV : {
```

#### 20. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L232` → after: `L700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/160.js#L700) · [Before (L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/160.js#L232)

```diff
-   7931: (II, LI, eI) => {
+   8124: (VV, GV, FV) => {
```

#### 21. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L234-L236` → after: `L702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/160.js#L702) · [Before (L234-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/160.js#L234-L236)

```diff
-       d: () => SI,
-       f: () => KI,
-       g: () => AI,
+       e: () => KV,
```

#### 22. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L241` → after: `L705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/160.js#L705) · [Before (L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/160.js#L241)

```diff
-       m: () => GI,
+       o: () => RV,
```

#### 23. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L243` → after: `L707-L711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L707-L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/160.js#L707-L711) · [Before (L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/160.js#L243)

```diff
-       r: () => TI
+       q: () => iV,
+       t: () => lV,
+       u: () => IV,
+       v: () => dV,
+       y: () => MV
```

#### 24. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L262` → after: `L730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/160.js#L730) · [Before (L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/160.js#L262)

```diff
-         if ("string" !== typeof AI) return `${eI} isn't text.`;
+         if ("string" !== typeof kV) return `${FV} isn't text.`;
```

#### 25. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L271` → after: `L739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/160.js#L739) · [Before (L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/160.js#L271)

```diff
-           if (II.length > SI) return `The pack has more than ${SI} .wgsl files.`;
+           if (VV.length > KV) return `The pack has more than ${KV} .wgsl files.`;
```

#### 26. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L279` → after: `L747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/160.js#L747) · [Before (L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/160.js#L279)

```diff
-             if (LI.has(eI)) return `The pack has two files at ${eI}.`;
+             if (GV.has(FV)) return `The pack has two files at ${FV}.`;
```

#### 27. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L282` → after: `L750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/160.js#L750) · [Before (L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/160.js#L282)

```diff
-           return TI(II) > KI ? `The pack's .wgsl files are over ${KI/1024} KB in total.` : null
+           return MV(VV) > fV ? `The pack's .wgsl files are over ${fV/1024} KB in total.` : null
```

#### 28. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L307-L310` → after: `L775-L778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L775-L778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/160.js#L775-L778) · [Before (L307-L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/160.js#L307-L310)

```diff
-       if (!II.toLowerCase().endsWith(".wgsl")) return `${II} isn't a .wgsl file.`;
-       if (II.length > fI) return `A file path is over ${fI} characters.`;
-       if (II.includes("\\") || /[\u0000-\u001f]/.test(II)) return `${II} isn't a valid file path.`;
-       return II.split("/").some((II => "" === II || "." === II || ".." === II)) ? `${II} isn't a valid file path.` : null
+       if (!VV.toLowerCase().endsWith(".wgsl")) return `${VV} isn't a .wgsl file.`;
+       if (VV.length > yV) return `A file path is over ${yV} characters.`;
+       if (VV.includes("\\") || /[\u0000-\u001f]/.test(VV)) return `${VV} isn't a valid file path.`;
+       return VV.split("/").some((VV => "" === VV || "." === VV || ".." === VV)) ? `${VV} isn't a valid file path.` : null
```

#### 29. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L343` → after: `L811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/160.js#L811) · [Before (L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/160.js#L343)

```diff
-           return (LI[eI]?.numAnimStates ?? 0) > 1 && !SI.has(AI) ? AI : II
+           return (GV[FV]?.numAnimStates ?? 0) > 1 && !KV.has(kV) ? kV : VV
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/161.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/161.js` (45 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907)

#### 1. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/161.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/161.js#L2)

```diff
- export const ids = [161, 163, 201, 202, 206];
+ export const ids = [161, 292];
```

#### 2. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/161.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/161.js#L4)

```diff
-   7926: (II, LI, eI) => {
+   39356: (VV, GV, FV) => {
```

#### 3. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L6` → after: `L6-L14998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L6-L14998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/161.js#L6-L14998) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/161.js#L6)

```diff
-       b: () => AI.g,
+       d: () => fV
+     });
+     var kV = FV(76);
+     const iV = 2e3,
+       lV = 10;
+ 
+     function fV(VV) {
+       let {
+         waiting: GV,
+         store: FV,
+         data: fV,
+         arrived: KV,
+         onArrived: yV,
+         onGaveUp: IV
+       } = VV;
+       const dV = (0, kV.useRef)({
+ ... (14977 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L8` → after: `L15000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R15000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L15000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/161.js#L15000) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/161.js#L8)

```diff
-       i: () => AI.k
+       g: () => cV
```

#### 5. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L10-L14` → after: `L15002-L16083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R15002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L15002-L16083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/161.js#L15002-L16083) · [Before (L10-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/161.js#L10-L14)

```diff
-     var AI = eI(7931);
-     const XI = [!1, !0].flatMap((II => ["terrain", "liquid", "model", "sky"].map((LI => ({
-       strict: II,
-       program: LI
-     })))))
+     FV(39415);
+     var kV = FV(4776),
+       iV = FV(1996),
+       lV = FV(4764),
+       fV = FV(4841),
+       KV = FV(4907),
+       yV = FV(4896),
+       IV = FV(4808),
+       dV = FV(1565),
+       XV = FV(1863),
+       MV = FV(1472),
+       LV = FV(1979),
+       jV = FV(1897),
+       RV = FV(4260),
+       eV = FV(4713),
+       gV = FV(4847),
+ ... (1066 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L16-L45` → after: `L16085-L16104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R16085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L16085-L16104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/161.js#L16085-L16104) · [Before (L16-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/161.js#L16-L45)

```diff
-   10144: (II, LI, eI) => {
-     eI.r(LI), eI.d(LI, {
-       forgetOwnShaderPack: () => dI,
-       forgetShaderPackActiveHint: () => MI,
-       isOtherApiVersion: () => lI,
-       isShaderPackActive: () => WI,
-       loadOwnShaderPack: () => zI,
-       pageShaderPackValidationVersion: () => nI,
-       reconcileStoredShaderPackHint: () => OI,
-       removeShaderPack: () => UI,
-       removeShaderPackIf: () => sI,
-       replaceShaderPack: () => CI,
-       restoreOwnShaderPack: () => pI,
-       saveShaderPack: () => BI,
-       shaderPackNeedsCheck: () => DI,
-       storedPackOutcome: () => FI,
- ... (14 more removed lines; see GitHub link above)
+   39306: (VV, GV, FV) => {
+     FV.d(GV, {
+       B: () => LV,
+       C: () => MV,
+       E: () => yV,
+       F: () => dV,
+       H: () => YV,
+       d: () => lV,
+       e: () => iV,
+       f: () => KV,
+       i: () => XV,
+       m: () => IV,
+       q: () => fV,
+       r: () => RV,
+       u: () => eV,
+       y: () => wV
+ ... (4 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L47-L54` → after: `L16106-L16109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R16106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8ab6e555f1aa00208bda3e27a205d91edc2d41ff...build/bloxd.io/teh2lt.de3f7299#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L16106-L16109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/161.js#L16106-L16109) · [Before (L47-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8ab6e555f1aa00208bda3e27a205d91edc2d41ff/bundles/bloxd.io/chunks/js/161.js#L47-L54)

```diff
-     function HI(II, LI, eI) {
-       return {
-         manifest: II.manifest,
-         files: (0, AI.p)(II.files),
-         validation: LI,
-         ...eI && {
-           listing: eI
-         }
+     function fV(VV) {
+       if ("" !== VV) return {
+         "--team": (0, kV.I)(VV),
+         "--teamText": (0, kV.M)(VV)
```
