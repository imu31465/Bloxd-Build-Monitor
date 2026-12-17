# Changed — Bundle Modifications Report (Part 027 / 106)

- **Updated at**: `2026-12-18T01:11 JST`
- **Part**: `27 / 106` (**301** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 026](part-026.md) · [Part 028 →](part-028.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/152.js` (kqlyxh.90a31328 → kq0h7.48001e13 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/152.js` (68 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27)

#### 55. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L1858-L1859` → after: `L529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/152.js#L529) · [Before (L1858-L1859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/152.js#L1858-L1859)

```diff
-       d: () => EI,
-       g: () => mI
+       b: () => HO
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L1861-L1879` → after: `L531-L543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L531-L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/152.js#L531-L543) · [Before (L1861-L1879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/152.js#L1861-L1879)

```diff
-     var pI = iI(1574),
-       rI = iI(2066);
-     async function mI(II, JI) {
-       try {
-         return await rI.e.getGame(II, JI, !0)
-       } catch (iI) {
-         if ((0, rI.i)(iI)) throw iI;
-         return console.error("Failed to get game, asking again", iI), await rI.e.getGame(II, JI, !0)
-       }
-     }
-     async function EI(II) {
-       const JI = await fetch(`${pI.clientSideServerUrls.s3Url}/${II}`, {
-         headers: {
-           Accept: "application/json"
-         }
-       });
- ... (3 more removed lines; see GitHub link above)
+     var TO = MO(6977),
+       SO = MO(6963);
+ 
+     function HO(OO) {
+       let {
+         children: DO,
+         showing: MO,
+         globallyUniqueKey: HO,
+         alwaysMountChildren: IO = !1,
+         doGameplayStartStopOnShow: uO = !0,
+         keepsMovement: kO = !1
+       } = OO;
+       return (0, SO.e)(!0, MO, HO, kO), (0, TO.d)(uO, MO), MO || IO ? DO : null
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L1882` → after: `L546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/152.js#L546) · [Before (L1882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/152.js#L1882)

```diff
-   8023: (II, JI, iI) => {
+   12892: (OO, DO, MO) => {
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L1885` → after: `L550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/152.js#L550) · [Before (L1885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/152.js#L1885)

```diff
-       g: () => wI,
+       f: () => zO,
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L1888-L1891` → after: `L553-L563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L553-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/152.js#L553-L563) · [Before (L1888-L1891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/152.js#L1888-L1891)

```diff
-     var pI = iI(66),
-       rI = iI(2066),
-       mI = iI(1566),
-       EI = iI(1481);
+     const TO = {
+       reason: "matchNotKept"
+     };
+     const SO = "replays/m/",
+       HO = "A-Za-z0-9_",
+       IO = new RegExp(`^${SO.replace(/\//g,"\\/")}\\d{8}\\/[${HO}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);
+     var uO = MO(662),
+       kO = MO(1989),
+       aO = MO(102),
+       QO = MO(1415),
+       LO = MO(12899);
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L1894-L1932` → after: `L566-L569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L566-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/152.js#L566-L569) · [Before (L1894-L1932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/152.js#L1894-L1932)

```diff
-       let II = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
-       const {
-         userContext: JI
-       } = (0, EI.b)(), [iI, mI] = (0, pI.useState)((() => ({
-         loading: II && JI.isLoggedIn(),
-         eligibility: null
-       })));
-       if ((0, pI.useEffect)((() => {
-           if (!II || !JI.isLoggedIn()) return void mI({
-             loading: !1,
-             eligibility: null
-           });
-           let iI = !1;
-           return rI.e.getCreatorEligibility(JI).then((II => {
-             iI || mI({
-               loading: !1,
- ... (23 more removed lines; see GitHub link above)
+       const OO = aO.currentUrl.getSearchParam(aO.MATCH_REPLAY_PARAM);
+       return null === OO ? null : (aO.currentUrl.removeSearchParam(aO.MATCH_REPLAY_PARAM), function(OO) {
+         return "string" === typeof OO && IO.test(OO)
+       }(OO) ? OO : null)
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L1936-L1945` → after: `L573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/152.js#L573) · [Before (L1936-L1945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/152.js#L1936-L1945)

```diff
-       const {
-         t: II,
-         selectedLanguage: JI
-       } = (0, mI.D)();
-       return (iI, pI) => II(iI, {
-         date: (0, mI.e)(JI.code, iI, pI, {
-           dateStyle: "medium",
-           timeStyle: "short"
-         })
-       })
+       return aO.currentUrl.getSearchParam(aO.MATCH_REPLAY_PARAM)
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L1948-L1960` → after: `L576-L594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L576-L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/152.js#L576-L594) · [Before (L1948-L1960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/152.js#L1948-L1960)

```diff
-     function MI() {
-       const {
-         t: II,
-         selectedLanguage: JI
-       } = (0, mI.D)();
-       return iI => {
-         const pI = "worldBuilder:publishSuspended";
-         return II(pI, {
-           date: (0, mI.e)(JI.code, pI, iI, {
-             dateStyle: "medium",
-             timeStyle: "short",
-             timeZone: "UTC"
-           })
+     function EO(OO) {
+       let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : zO();
+       if (null === DO) return OO;
+       const MO = new URL(OO, window.location.origin);
+       return MO.searchParams.set(aO.MATCH_REPLAY_PARAM, DO), MO.pathname + MO.search + MO.hash
+     }
+     async function PO(OO) {
+       (0, LO.l)(LO.e.matchDownloading);
+       try {
+         return {
+           bytes: await kO.d.getMatchReplay(await QO.userContextManager.getCurrentUserContext(), OO),
+           source: {
+             fileName: OO.slice(OO.lastIndexOf("/") + 1)
+           }
+         }
+       } catch (MO) {
+ ... (3 more added lines; see GitHub link above)
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L1965` → after: `L602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/152.js#L602) · [Before (L1965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/152.js#L1965)

```diff
-   8104: (II, JI, iI) => {
+   12731: (OO, DO, MO) => {
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L1967` → after: `L604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/152.js#L604) · [Before (L1967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/152.js#L1967)

```diff
-       e: () => qI
+       b: () => kO
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L1969-L2007` → after: `L606-L618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L606-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/152.js#L606-L618) · [Before (L1969-L2007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/152.js#L1969-L2007)

```diff
-     var pI = iI(66),
-       rI = iI(128),
-       mI = iI(792),
-       EI = iI(765),
-       gI = iI(4046),
-       wI = iI(2114),
-       MI = iI(12),
-       uI = iI(2679),
-       xI = iI(2066),
-       kI = iI(3132),
-       eI = iI(1857),
-       PI = iI(2253),
-       DI = iI(1481),
-       LI = iI(2083),
-       XI = iI(8023);
- 
- ... (23 more removed lines; see GitHub link above)
+     var TO = MO(13),
+       SO = MO(2969),
+       HO = MO(1804),
+       IO = MO(1856),
+       uO = MO(6666);
+     const kO = async () => {
+       if ((0, IO.m)()) {
+         if (!0 !== await HO.NotificationProvider.showPromptPopup({
+             title: "controller:menusLeaveGameTitle",
+             confirmText: "controller:menusLeaveGameLeave",
+             cancelText: "controller:menusLeaveGameStay",
+             tone: "destructive"
+           }).getResult() || "inGame" !== TO.e.get("gameState")) return
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L2012-L2038` → after: `L633-L634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L633-L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/152.js#L633-L634) · [Before (L2012-L2038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/152.js#L2012-L2038)

```diff
-       var JI, iI;
-       let {
-         onNavigateAway: qI,
-         inSourceWorld: hI = !1,
-         canManage: ZI = !0,
-         presetGameCategory: KI = null
-       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-       const {
-         userContext: yI
-       } = (0, DI.b)(), cI = (0, LI.useNavigatePreserveSearch)(), [nI, CI] = (0, pI.useState)({
-         ...II,
-         gameCategory: null !== KI && void 0 !== KI ? KI : II.gameCategory
-       }), [FI, NI] = (0, pI.useState)("Enter"), [AI, VI] = (0, pI.useState)(void 0), [bI, WI] = (0, pI.useState)(!1), GI = (0, pI.useRef)(HI(II, II.gamePublished)), jI = (0, pI.useRef)(void 0), oI = "Enter" === FI, fI = null !== (JI = null === (iI = (0, XI.c)(ZI).eligibility) ||  … [truncated]
- 
-       function SI(II, JI) {
-         CI((iI => ({
- ... (11 more removed lines; see GitHub link above)
+       TO = OO
+     }
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L2040-L2110` → after: `L636-L658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L636-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/152.js#L636-L658) · [Before (L2040-L2110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/152.js#L2040-L2110)

```diff
-       function aI(II, JI) {
-         NI("Loading");
-         const iI = HI(nI, II),
-           pI = AI !== jI.current ? AI : void 0;
-         xI.e.updateSchematic(yI, iI, pI, JI).then((JI => {
-           let {
-             customTexturePackKey: pI
-           } = JI;
-           NI("Success"), SI("customTexturePackKey", pI), GI.current = iI, jI.current = void 0, VI(void 0), !II || nI.gamePublished || qI || PI.k.showGamePublished(nI.name, dI()), setTimeout((() => {
-             SI("gamePublished", II), NI("Enter")
-           }), 1e3)
-         })).catch((II => {
-           if (II instanceof EI.b && II.errorMessageForUser === gI.F && void 0 === JI) return NI("Enter"), void WI(!0);
-           var iI;
-           (console.error("Failed to save schematic:", II), NI("Error"), II instanceof EI.b && II.errorMessageForUser) && eI.NotificationProvider.showAlertPopup({
-             title: "worldBuilder:changesNotSaved",
- ... (55 more removed lines; see GitHub link above)
+     function HO() {
+       return TO
+     }
+     let IO = !1;
+     async function uO(OO, DO) {
+       if (!IO) {
+         IO = !0;
+         try {
+           const [{
+             reloadBloxd: TO
+           }, {
+             NotificationProvider: SO
+           }] = await Promise.all([Promise.resolve().then((() => MO(2341))), Promise.resolve().then((() => MO(1804)))]);
+           if (!OO || !0 === await SO.showPromptPopup({
+               title: "Unsaved changes",
+               subtitle: "Exit and lose your unsaved changes?",
+ ... (7 more added lines; see GitHub link above)
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L2115` → after: `L664-L681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L664-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/152.js#L664-L681) · [Before (L2115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/152.js#L2115)

```diff
-   7998: () => {}
+   39190: (OO, DO, MO) => {
+     MO.d(DO, {
+       d: () => HO,
+       e: () => IO
+     });
+     var TO = MO(2601),
+       SO = MO(1804);
+     async function HO(OO) {
+       return !0 === await SO.NotificationProvider.showPromptPopup({
+         title: OO,
+         confirmText: "general:yes",
+         cancelText: "general:no"
+       }).getResult()
+     }
+     async function IO(OO) {
+       return null === TO.gameBridge.latest("connectedGame").websocketUrl || HO(OO)
+ ... (2 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/153.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/153.js` (75 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6)

#### 1. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L4` → after: `L4-L18825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L4-L18825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/153.js#L4-L18825) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/153.js#L4)

```diff
-   7995: (II, JI, iI) => {
+   42376: (OO, DO, MO) => {
+     MO.d(DO, {
+       d: () => pO,
+       g: () => UO,
+       j: () => KO,
+       l: () => XO,
+       m: () => ZO
+     });
+     var TO = MO(63),
+       SO = MO(80),
+       HO = MO(3994),
+       IO = MO(41934),
+       uO = MO(12684),
+       kO = MO(2601),
+       aO = MO(4882),
+       QO = MO(1687),
+ ... (18806 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L7-L8` → after: `L18828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R18828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L18828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/153.js#L18828) · [Before (L7-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/153.js#L7-L8)

```diff
-       g: () => xI,
-       i: () => eI
+       g: () => CO
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L10-L12` → after: `L18830-L18841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R18830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L18830-L18841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/153.js#L18830-L18841) · [Before (L10-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/153.js#L10-L12)

```diff
-     var pI = iI(1639),
-       rI = (iI(7998), iI(1566)),
-       mI = iI(1427),
+     var TO = MO(3944),
+       SO = MO(1926),
+       HO = MO(63),
+       IO = MO(9426),
+       uO = MO(3913),
+       kO = MO(1609),
+       aO = MO(2601),
+       QO = MO(2558),
+       LO = MO(1940),
+       gO = MO(1489),
+       zO = MO(42365),
+       EO = MO(1348),
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L14-L17` → after: `L18843-L18847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R18843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L18843-L18847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/153.js#L18843-L18847) · [Before (L14-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/153.js#L14-L17)

```diff
-       gI = iI(1868),
-       wI = (iI(66), iI(6857)),
-       MI = iI(1908),
-       uI = iI(1453);
+       xO = MO(1770),
+       XO = MO(1844),
+       pO = MO(1579),
+       wO = MO(1386);
+     const CO = "SleepingOverlay";
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L19-L27` → after: `L18849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R18849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L18849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/153.js#L18849) · [Before (L19-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/153.js#L19-L27)

```diff
-     function xI(II) {
-       let {
-         children: JI,
-         label: iI,
-         className: mI,
-         circleInfoText: wI,
-         disabled: xI,
-         onLabelClick: kI
-       } = II;
+     function ZO() {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L30-L54` → after: `L18852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R18852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L18852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/153.js#L18852) · [Before (L30-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/153.js#L30-L54)

```diff
-       } = (0, rI.D)(), PI = (0, uI.jsxs)(pI.d, {
-         level: 2,
-         surface: "panel",
-         className: EI()("Label", {
-           ClickableLabel: void 0 !== kI
-         }),
-         onClick: kI,
-         children: [eI(iI), wI && (0, uI.jsx)(MI.d, {
-           name: "circle-info"
-         })]
-       });
-       return (0, uI.jsxs)("div", {
-         className: EI()("LabeledInput", {
-           [mI]: mI,
-           DisabledLabelInput: xI
-         }),
- ... (9 more removed lines; see GitHub link above)
+       } = (0, gO.E)(), [DO, MO] = (0, HO.useState)(!1), [EO, ZO] = (0, HO.useState)(null), [UO, sO] = (0, HO.useState)(1), [AO, RO] = (0, HO.useState)(!1), [jO, eO] = (0, HO.useState)(!1), yO = (0, HO.useRef)(0), iO = (0, HO.useRef)(!1), YO = (0, HO.useRef)(!1), WO = (0, HO.useRe … [truncated]
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L56-L75` → after: `L18854-L18885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R18854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L18854-L18885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/153.js#L18854-L18885) · [Before (L56-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/153.js#L56-L75)

```diff
-     function kI(II) {
-       let {
-         checked: JI,
-         setChecked: iI,
-         disabled: rI = !1,
-         ariaLabel: mI
-       } = II;
-       return (0, uI.jsx)(pI.d, {
-         level: 2,
-         surface: "panel",
-         className: "OtherInput ClickableOtherInput",
-         "data-pad-focusable": !0,
-         "aria-disabled": rI || void 0,
-         onClick: II => {
-           rI || iI(!JI)
-         },
- ... (4 more removed lines; see GitHub link above)
+       function NO() {
+         const OO = null !== EO && void 0 !== EO ? EO : "Rested Speed";
+         aO.gameBridge.send("wakeUp", jO ? OO : null), fO.current = null, MO(!1), ZO(null), sO(1), RO(!1), eO(!1)
+       }
+ 
+       function lO() {
+         return !AO && (NO(), !0)
+       }
+       return (0, SO.f)("PlayerPhysicsTypeUpdate", (OO => {
+         OO !== fO.current && (fO.current = OO, OO === IO.q.SLEEPING ? (YO.current || (yO.current = aO.gameBridge.lookup("cameraZoom", null), YO.current = !0), iO.current = !0, aO.gameBridge.send("setCameraZoom", 3), MO(!0), sO(function() {
+           for (const OO of aO.gameBridge.lookup("blocksStandingOn", null)) {
+             if (zO.c.leafBeds.includes(OO)) return console.log(`Found leaf bed: ${OO}`), 1;
+             if (zO.c.woolBeds.includes(OO)) return console.log(`Found woold bed: ${OO}`), 2;
+             if (zO.c.strongBeds.includes(OO)) return console.log(`Found strong bed ${OO}`), 3
+           }
+           return 1
+ ... (16 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L77-L78` → after: `L18887-L18958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R18887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L18887-L18958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/153.js#L18887-L18958) · [Before (L77-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/153.js#L77-L78)

```diff
-           disabled: rI,
-           ariaLabel: mI
+           children: (0, wO.jsxs)("div", {
+             className: "SleepingOverlayBody",
+             children: [(0, wO.jsx)("div", {
+               className: "SleepingOverlayPerkList",
+               children: uO.h.map((DO => (0, wO.jsxs)(KO, {
+                 restedEffect: DO,
+                 ha: EO,
+                 setChosenRestedEffect: ZO,
+                 children: [(0, wO.jsxs)("div", {
+                   className: "SleepingOverlayPerkTitle",
+                   children: [(0, wO.jsx)(QO.d, {
+                     text: [{
+                       icon: DO
+                     }]
+                   }), uO.g[DO].shortName]
+                 }), (0, wO.jsx)("div", {
+ ... (56 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L82-L83` → after: `L18962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R18962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L18962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/153.js#L18962) · [Before (L82-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/153.js#L82-L83)

```diff
- 
-     function eI(II) {
+     const KO = (0, HO.memo)((function(OO) {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L85-L87` → after: `L18964-L18967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R18964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L18964-L18967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/153.js#L18964-L18967) · [Before (L85-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/153.js#L85-L87)

```diff
-         checked: JI,
-         setChecked: iI,
-         disabled: pI
+         children: DO,
+         restedEffect: MO,
+         ha: TO,
+         setChosenRestedEffect: SO
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L89-L94` → after: `L18969-L18971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R18969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L18969-L18971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/153.js#L18969-L18971) · [Before (L89-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/153.js#L89-L94)

```diff
-       return (0, uI.jsx)("div", {
-         className: EI()("SwitchContainer", {
-           SwitchContainerDisabled: pI
-         }),
-         onClick: () => {
-           pI || iI(!JI)
+       return MO === TO ? (0, wO.jsx)(LO.m, {
+         onClick: OO => {
+           OO.stopPropagation()
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L96-L102` → after: `L18973-L18978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R18973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L18973-L18978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/153.js#L18973-L18978) · [Before (L96-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/153.js#L96-L102)

```diff
-         children: (0, uI.jsx)(wI.b, {
-           checked: JI,
-           onChange: II => {
-             iI(II.target.checked)
-           },
-           disabled: !!pI
-         })
+         children: DO
+       }) : (0, wO.jsx)(LO.i, {
+         onClick: OO => {
+           SO(MO), OO.stopPropagation()
+         },
+         children: DO
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L104` → after: `L18980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R18980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L18980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/153.js#L18980) · [Before (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/153.js#L104)

```diff
-     }
+     }))
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L106-L108` → after: `L18982-L18984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R18982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L18982-L18984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/153.js#L18982-L18984) · [Before (L106-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/153.js#L106-L108)

```diff
-   42807: (II, JI, iI) => {
-     iI.r(JI), iI.d(JI, {
-       default: () => XJ
+   7851: (OO, DO, MO) => {
+     MO.d(DO, {
+       b: () => uO
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L110-L119` → after: `L18986-L18987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R18986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L18986-L18987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/153.js#L18986-L18987) · [Before (L110-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/153.js#L110-L119)

```diff
-     iI(42815);
-     var pI = iI(2184),
-       rI = iI(1566),
-       mI = iI(7378),
-       EI = iI(6168),
-       gI = iI(2083),
-       wI = iI(39217),
-       MI = iI(1639),
-       uI = (iI(5115), iI(66)),
-       xI = iI(1427),
+     var TO = MO(63),
+       SO = MO(1348),
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L121-L134` → after: `L18989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R18989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L18989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/153.js#L18989) · [Before (L121-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/153.js#L121-L134)

```diff
-       eI = iI(7995),
-       PI = iI(5125),
-       DI = iI(5139),
-       LI = iI(2008),
-       XI = iI(38774),
-       HI = iI(38817),
-       qI = iI(88),
-       hI = iI(5349),
-       ZI = iI(2346),
-       KI = iI(39411),
-       yI = iI(1453);
-     const cI = 40,
-       nI = 200,
-       CI = "GiftCardPrinting";
+       IO = MO(1386);
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L138-L141` → after: `L18993-L18997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R18993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L18993-L18997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/153.js#L18993-L18997) · [Before (L138-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/153.js#L138-L141)

```diff
-         card: JI,
-         to: iI,
-         from: pI,
-         message: mI
+         columns: DO,
+         rows: MO,
+         getRowKey: SO,
+         renderRow: uO,
+         className: kO
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L143-L165` → after: `L18999-L19005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R18999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L18999-L19005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/153.js#L18999-L19005) · [Before (L143-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/153.js#L143-L165)

```diff
-       const {
-         t: EI
-       } = (0, rI.D)();
-       return (0, yI.jsxs)("div", {
-         className: "GiftCardPrintCard",
-         children: [(0, yI.jsx)("div", {
-           className: "GiftCardPrintCardBrand",
-           children: "bloxd.io"
-         }), "" !== iI && (0, yI.jsx)("div", {
-           children: EI("giftCard:printCardTo", {
-             name: iI
-           })
-         }), (0, yI.jsx)("div", {
-           className: "GiftCardPrintCardGems",
-           children: EI("giftCard:codeGems", {
-             gems: JI.gems.toLocaleString()
- ... (7 more removed lines; see GitHub link above)
+       return (0, IO.jsxs)("table", {
+         className: HO()("Table", kO),
+         children: [(0, IO.jsx)("thead", {
+           children: (0, IO.jsx)("tr", {
+             children: DO.map((OO => (0, IO.jsx)("th", {
+               children: OO.header
+             }, OO.key)))
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L167-L172` → after: `L19007-L19010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R19007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L19007-L19010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/153.js#L19007-L19010) · [Before (L167-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/153.js#L167-L172)

```diff
-         }), (0, yI.jsx)("div", {
-           className: "GiftCardPrintCardCode",
-           children: (0, XI.h)(JI.code)
-         }), (0, yI.jsx)("div", {
-           className: "GiftCardPrintCardRedeem",
-           children: EI("giftCard:printCardRedeem")
+         }), (0, IO.jsx)("tbody", {
+           children: MO.map(((OO, DO) => (0, IO.jsx)(TO.Fragment, {
+             children: uO(OO, DO)
+           }, SO(OO))))
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L180` → after: `L19044-L19047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R19044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L19044-L19047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/153.js#L19044-L19047) · [Before (L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/153.js#L180)

```diff
-         cards: iI
+         label: DO,
+         icon: MO,
+         placeholder: SO,
+         onSubmit: LO
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L182-L192` → after: `L19049-L19067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R19049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L19049-L19067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/153.js#L19049-L19067) · [Before (L182-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/153.js#L182-L192)

```diff
-       const {
-         t: pI
-       } = (0, rI.D)(), [mI, EI] = (0, uI.useState)(iI[0].code), [gI, wI] = (0, uI.useState)(""), [MI, xI] = (0, uI.useState)(""), [kI, eI] = (0, uI.useState)(""), PI = null !== (JI = iI.find((II => II.code === mI))) && void 0 !== JI ? JI : iI[0];
-       (0, KI.c)(CI, !0);
-       const DI = II => `${pI("giftCard:codeGems",{gems:II.gems.toLocaleString()})} \xb7 ${(0,XI.h)(II.code)}`,
-         HI = {
-           card: PI,
-           to: gI,
-           from: MI,
-           message: kI
-         };
+       const gO = (0, TO.useRef)(null),
+         [zO, EO] = (0, TO.useState)(""),
+         [PO, xO] = (0, TO.useState)("Enter"),
+         [XO, pO] = (0, TO.useState)(null);
+       (0, TO.useEffect)((() => {
+         if ("Success" !== PO && "Error" !== PO) return;
+         const OO = setTimeout((() => {
+           "Success" === PO && gO.current && (gO.current.value = "", EO("")), xO("Enter")
+         }), "Success" === PO ? 1e3 : 4e3);
+         return () => {
+           clearTimeout(OO)
+         }
+       }), [PO]);
+       const wO = () => {
+         const OO = zO.trim();
+         "" !== OO && "Enter" === PO && (xO("Loading"), LO(OO).then((OO => {
+ ... (3 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L194-L196` → after: `L19069-L19077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R19069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L19069-L19077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/153.js#L19069-L19077) · [Before (L194-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/153.js#L194-L196)

```diff
-         className: "GiftCardPrint",
-         children: [(0, yI.jsx)("h2", {
-           children: pI("giftCard:printTitle")
+         className: "PlayerNameField",
+         onKeyDown: OO => {
+           OO.target === gO.current && "Escape" !== OO.key && OO.stopPropagation()
+         },
+         children: [(0, QO.jsxs)("div", {
+           className: HO()("AddFriendBodyOverlay", `AddFriendBodyOverlay${PO}`),
+           children: ["Loading" === PO && (0, QO.jsx)(kO.c, {}), "Success" === PO && (0, QO.jsx)(aO.b, {
+             name: "check"
+           }), "Error" === PO && XO]
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L198-L225` → after: `L19079-L19097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R19079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L19079-L19097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/153.js#L19079-L19097) · [Before (L198-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/153.js#L198-L225)

```diff
-           className: "GiftCardPrintFields",
-           children: [iI.length > 1 && (0, yI.jsx)(hI.e, {
-             options: iI.map((II => ({
-               value: II.code,
-               label: DI(II)
-             }))),
-             value: PI.code,
-             onChange: II => {
-               EI(II.value)
-             },
-             keyboard: !0,
-             ariaLabel: `${pI("giftCard:printPick")}: ${DI(PI)}`
-           }), (0, yI.jsx)(ZI.e, {
-             placeholderText: pI("giftCard:printTo"),
-             ariaLabel: pI("giftCard:printTo"),
-             maxLength: cI,
- ... (12 more removed lines; see GitHub link above)
+           className: "PlayerSearch",
+           children: [(0, QO.jsx)(IO.b, {
+             className: "PlayerSearchInput",
+             domRef: gO,
+             maxLength: 32,
+             placeholderText: SO,
+             ariaLabel: SO,
+             stopPropagation: !1,
+             onValueChange: OO => {
+               EO(OO)
+             },
+             onEnter: wO
+           }), (0, QO.jsxs)(uO.f, {
+             className: "PlayerSearchInputButton SmallTextLight",
+             disabled: "Enter" !== PO || "" === zO.trim(),
+             onClick: wO,
+ ... (3 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L242-L245` → after: `L19102-L19112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R19102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L19102-L19112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/153.js#L19102-L19112) · [Before (L242-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/153.js#L242-L245)

```diff
-     var AI = iI(38771),
-       VI = iI(38764),
-       bI = iI(1574),
-       WI = iI(1488);
+   },
+   42152: (OO, DO, MO) => {
+     MO.d(DO, {
+       e: () => LO
+     });
+     var TO = MO(63),
+       SO = MO(1348),
+       HO = MO.n(SO),
+       IO = MO(1489),
+       uO = MO(1844),
+       kO = MO(1386);
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L247-L248` → after: `L19114-L19117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R19114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L19114-L19117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/153.js#L19114-L19117) · [Before (L247-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/153.js#L247-L248)

```diff
-         redeemed: "giftCard:statusRedeemed",
-         voided: "giftCard:statusVoided"
+         unlisted: "link",
+         public: "globe",
+         whitelist: "user-check",
+         private: "lock"
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L250-L259` → after: `L19119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R19119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L19119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/153.js#L19119) · [Before (L250-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/153.js#L250-L259)

```diff
-       jI = [3e3, 6e3, 12e3, 24e3];
- 
-     function oI(II, JI) {
-       const iI = JI.filter((JI => void 0 !== JI.intentId && II.includes(JI.intentId))),
-         pI = new Set(iI.map((II => II.intentId)));
-       return {
-         bought: iI,
-         unlisted: II.filter((II => !pI.has(II)))
-       }
-     }
+       QO = ["unlisted", "public", "whitelist", "private"];
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L263` → after: `L19123-L19124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R19123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L19123-L19124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/153.js#L19123-L19124) · [Before (L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/153.js#L263)

```diff
-         card: JI
+         visibility: DO,
+         onPick: MO
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L267-L285` → after: `L19128-L19171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R19128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L19128-L19171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/153.js#L19128-L19171) · [Before (L267-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/153.js#L267-L285)

```diff
-       } = (0, rI.D)(), pI = JI.gems.toLocaleString();
-       return (0, yI.jsxs)("li", {
-         className: "GiftCardCode",
-         children: [(0, yI.jsx)("span", {
-           className: "SmallTextBold",
-           children: iI("giftCard:codeGems", {
-             gems: pI
-           })
-         }), "active" === JI.status ? (0, yI.jsx)(HI.d, {
-           text: (0, XI.h)(JI.code)
-         }) : (0, yI.jsx)("span", {
-           className: "GiftCardCodeStatus",
-           children: iI(GI[JI.status])
-         }), "active" === JI.status && JI.redeemableAt > Date.now() && (0, yI.jsx)("span", {
-           className: "GiftCardCodeWait",
-           children: iI("giftCard:redeemableFrom", {
- ... (3 more removed lines; see GitHub link above)
+       } = (0, IO.E)(), LO = (0, TO.useRef)([]);
+       return (0, kO.jsx)("div", {
+         className: "WorldSocialTiles",
+         role: "group",
+         "aria-label": SO("worldSocial:whoCanJoin"),
+         children: QO.map(((OO, TO) => {
+           const IO = OO === DO;
+           return (0, kO.jsxs)("button", {
+             ref: OO => {
+               LO.current[TO] = OO
+             },
+             type: "button",
+             className: HO()("WorldSocialTile", {
+               WorldSocialTileSelected: IO
+             }),
+             "aria-pressed": IO,
+ ... (28 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L291` → after: `L19186-L19188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R19186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L19186-L19188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/153.js#L19186-L19188) · [Before (L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/153.js#L291)

```diff
-         intentIds: JI
+         fL: DO,
+         children: MO,
+         ...uO
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L295-L347` → after: `L19192-L19204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R19192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L19192-L19204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/153.js#L19192-L19204) · [Before (L295-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/153.js#L295-L347)

```diff
-       } = (0, rI.D)(), [pI, mI] = (0, uI.useState)(null), [EI, gI] = (0, uI.useState)(!1), [wI, MI] = (0, uI.useState)(!0), [xI, kI] = (0, uI.useState)(0), [eI, PI] = (0, uI.useState)(JI);
-       eI !== JI && (PI(JI), kI(0)), (0, uI.useEffect)((() => {
-         let II, iI = !1;
-         MI(!0);
-         const pI = JI => {
-           MI(!1);
-           const iI = jI[xI];
-           JI || void 0 === iI || (II = setTimeout((() => {
-             kI(xI + 1)
-           }), iI))
-         };
-         return async function() {
-           return (await (0, WI.postJsonWithMetricsCookiesAndJsonResponse)(`${bI.clientSideServerUrls.indexUrl}${VI.b}`, {}, {
-             retries: 1
-           })).cards
-         }().then((II => {
- ... (37 more removed lines; see GitHub link above)
+       } = (0, TO.E)();
+       return (0, IO.jsx)("div", {
+         className: "WhitelistTickRow",
+         onClick: () => {
+           DO.onChange(!DO.on)
+         },
+         children: (0, IO.jsx)(SO.i, {
+           ...uO,
+           opensProfileCard: !1,
+           children: (0, IO.jsxs)("div", {
+             className: "WhitelistTickRowActions",
+             onClick: OO => {
+               OO.stopPropagation()
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L349-L408` → after: `L19206-L19221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R19206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L19206-L19221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/153.js#L19206-L19221) · [Before (L349-L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/153.js#L349-L408)

```diff
-             children: iI("giftCard:checkAgain")
-           })]
-         }), XI.length > 0 && (0, yI.jsx)("ul", {
-           className: "GiftCardCodeList",
-           children: XI.map((II => (0, yI.jsx)(fI, {
-             card: II
-           }, II.code)))
-         }), hI.length > 0 && (0, yI.jsx)(NI, {
-           cards: hI
-         })]
-       })
-     }
-     var tI = iI(39225),
-       SI = iI(2178),
-       TI = iI(3299),
-       dI = iI(4836),
- ... (44 more removed lines; see GitHub link above)
+             children: [MO, (0, IO.jsx)("label", {
+               className: "WhitelistTickRowTick",
+               children: (0, IO.jsx)(HO.c, {
+                 checked: DO.on,
+                 disabled: !1,
+                 ariaLabel: kO("worldSocial:letJoin", {
+                   playerName: uO.playerSocialPreview.name
+                 }),
+                 onChange: OO => {
+                   DO.onChange(OO.target.checked)
+                 }
+               })
+             })]
+           })
+         })
+       })
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L410-L428` → after: `L19223-L19240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R19223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L19223-L19240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/153.js#L19223-L19240) · [Before (L410-L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/153.js#L410-L428)

```diff
-     var zI = iI(4824),
-       BI = iI(468);
-     const IJ = {
-       day: BI.i,
-       week: 7 * BI.i
-     };
-     BI.l;
- 
-     function JJ(II, JI) {
-       const iI = IJ[II];
-       return (Math.floor(JI / iI) + 1) * iI
-     }
-     var iJ = iI(4897),
-       pJ = iI(4861),
-       rJ = iI(4922),
-       mJ = iI(19),
- ... (3 more removed lines; see GitHub link above)
+   },
+   42147: (OO, DO, MO) => {
+     MO.d(DO, {
+       e: () => xO
+     });
+     var TO = MO(63),
+       SO = MO(1489),
+       HO = MO(2160),
+       IO = MO(96),
+       uO = MO(13),
+       kO = MO(1960),
+       aO = MO(5342),
+       QO = MO(6701),
+       LO = MO(38822),
+       gO = MO(1940),
+       zO = MO(1844),
+ ... (2 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L431-L551` → after: `L19243-L19278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R19243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L19243-L19278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/153.js#L19243-L19278) · [Before (L431-L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/153.js#L431-L551)

```diff
-       return {
-         kind: "info",
-         key: "giftCard:paymentUnconfirmed",
-         values: {
-           reference: II
-         }
-       }
-     }
- 
-     function uJ() {
-       const II = (0, rJ.b)(),
-         [JI, iI] = (0, uI.useState)(null),
-         [pI, rI] = (0, uI.useState)([]),
-         [mI, EI] = (0, uI.useState)((() => wJ)),
-         [gI] = (0, uI.useState)((() => new iJ.e(aI.getBillingClient, aI.addPurchaseRecordOrTimerListener))),
-         wI = (0, uI.useRef)(new Set),
- ... (105 more removed lines; see GitHub link above)
+       let {
+         worldCode: DO,
+         message: MO,
+         discordInvite: xO
+       } = OO;
+       const {
+         t: XO
+       } = (0, SO.E)(), {
+         isTouchScreen: pO
+       } = (0, uO.n)(["isTouchScreen"]), wO = IO.featureFlags.canUseInviteLinks, CO = (0, LO.i)(wO && null === MO), [ZO, KO] = (0, aO.k)(), UO = (0, TO.useRef)(null);
+       if (null !== MO) return (0, PO.jsxs)("div", {
+         className: "WorldSocialLinkRow WorldSocialLinkRowMessage",
+         children: [(0, PO.jsx)(zO.b, {
+           name: "lock"
+         }), (0, PO.jsx)("span", {
+           children: MO
+ ... (20 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L553-L554` → after: `L19280-L19310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R19280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L19280-L19310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/153.js#L19280-L19310) · [Before (L553-L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/153.js#L553-L554)

```diff
-         }
-       }
+         }), (0, PO.jsxs)(gO.f, {
+           className: "WorldSocialCopy",
+           disabled: null === sO,
+           onClick: () => {
+             null !== sO && (0, aO.i)(sO, {
+               useShareSheet: AO,
+               onOutcome: OO => {
+                 if ((0, kO.reportAnalyticsClick)({
+                     id: "world_social.copy_link",
+                     value: "copied" !== OO || wO ? OO : "code"
+                   }), "copied" === OO) KO();
+                 else if ("failed" === OO) {
+                   var DO;
+                   null === (DO = UO.current) || void 0 === DO || DO.focus(), HO.g.showMessage({
+                     translationKey: "partyBar:copyFailed"
+                   })
+ ... (15 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L557-L558` → after: `L19328-L19329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R19328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L19328-L19329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/153.js#L19328-L19329) · [Before (L557-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/153.js#L557-L558)

```diff
-     function xJ(II) {
-       const JI = Math.max(1, II);
+     function LO(OO, DO) {
+       var MO;
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L560-L561` → after: `L19331-L19338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R19331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L19331-L19338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/153.js#L19331-L19338) · [Before (L560-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/153.js#L560-L561)

```diff
-         "--gift-card-columns": JI,
-         "--gift-card-phone-columns": 4 === JI ? 2 : JI
+         isError: !1,
+         name: OO,
+         ranks: [...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : []],
+         cosmetics: null !== DO && void 0 !== DO ? DO : {},
+         nameColour: null !== (MO = null === DO || void 0 === DO ? void 0 : DO.nameColour) && void 0 !== MO ? MO : TO.c,
+         location: {
+           status: "offline"
+         }
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L565` → after: `L19342-L19352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R19342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L19342-L19352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/153.js#L19342-L19352) · [Before (L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/153.js#L565)

```diff
-     function kJ() {
+     function gO(OO) {
+       let {
+         player: DO,
+         isFriend: MO = !1,
+         status: TO,
+         showLocation: kO = void 0 === TO,
+         fL: LO,
+         onSendFriendRequest: gO,
+         actions: zO,
+         zIndex: EO
+       } = OO;
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L568-L679` → after: `L19355-L19362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R19355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L19355-L19362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/153.js#L19355-L19362) · [Before (L568-L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/153.js#L568-L679)

```diff
-       } = (0, rI.D)(), {
-         onSale: JI,
-         cards: iI,
-         waiverRequired: pI
-       } = function() {
-         var II, JI;
-         const [iI, pI] = (0, uI.useState)(null), [rI, mI] = (0, uI.useState)(!0), [EI, gI] = (0, uI.useState)(0);
-         (0, uI.useEffect)((() => {
-           let II, JI = !1;
-           return lI().then((II => {
-             JI || (pI(II), mI(!1))
-           }), (iI => {
-             console.warn("Billing: loading the gift card offering failed, so the page shows US list prices until it loads:", iI), JI || (mI(!1), II = setTimeout((() => {
-               gI((II => II + 1))
-             }), RI))
-           })), () => {
- ... (96 more removed lines; see GitHub link above)
+       } = (0, SO.E)();
+       let xO = TO;
+       null !== LO && void 0 !== LO && LO.on && (xO = (0, QO.jsxs)(QO.Fragment, {
+         children: [null !== TO && void 0 !== TO ? TO : (0, QO.jsx)(uO.d, {
+           socialPreview: DO
+         }), (0, QO.jsxs)("span", {
+           className: "WorldSocialCanJoin",
+           children: [" \xb7 ", PO("worldSocial:canJoin")]
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L688` → after: `L19388-L19396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R19388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L19388-L19396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/153.js#L19388-L19396) · [Before (L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/153.js#L688)

```diff
-     function XJ() {
+     function zO(OO) {
+       let {
+         row: DO,
+         fL: MO,
+         canInvite: TO,
+         invited: HO,
+         onInvite: IO,
+         zIndex: uO
+       } = OO;
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L691-L779` → after: `L19399-L19412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R19399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L19399-L19412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/153.js#L19399-L19412) · [Before (L691-L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/153.js#L691-L779)

```diff
-       } = (0, rI.D)();
-       return (0, eJ.m)() ? (0, yI.jsxs)(mI.c, {
-         children: [(0, yI.jsxs)("main", {
-           className: "GiftCardPageBody",
-           children: [(0, yI.jsxs)("header", {
-             className: "GiftCardPageHeader",
-             children: [(0, yI.jsx)("h1", {
-               className: "FullyFancyText",
-               children: II("giftCard:heading")
-             }), (0, yI.jsx)("p", {
-               className: "SmallTextBold",
-               children: II("giftCard:subline")
-             })]
-           }), (0, yI.jsx)(kJ, {}), (0, yI.jsxs)("div", {
-             className: "GiftCardPageColumns",
-             children: [(0, yI.jsxs)("section", {
- ... (73 more removed lines; see GitHub link above)
+       } = (0, SO.E)(), LO = "online" === DO.place ? kO.f : kO.i;
+       return (0, QO.jsx)(gO, {
+         player: DO.friend,
+         isFriend: !0,
+         status: "here" === DO.place ? aO("worldSocial:inThisWorld") : void 0,
+         showLocation: !0,
+         fL: MO,
+         zIndex: uO,
+         actions: TO && (0, QO.jsx)(LO, {
+           className: "WorldSocialInvite SmallTextLight",
+           disabled: HO,
+           onClick: IO,
+           ariaLabel: `${aO("worldSocial:invite")} ${DO.friend.name}`,
+           children: aO(HO ? "worldSocial:invited" : "worldSocial:invite")
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L784` → after: `L19417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R19417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L19417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/153.js#L19417) · [Before (L784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/153.js#L784)

```diff
-   39225: (II, JI, iI) => {
+   42133: (OO, DO, MO) => {
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L786-L787` → after: `L19419-L19421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R19419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L19419-L19421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/153.js#L19419-L19421) · [Before (L786-L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/153.js#L786-L787)

```diff
-       e: () => MI,
-       i: () => uI
+       d: () => kO,
+       g: () => IO,
+       k: () => aO
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L789-L799` → after: `L19423-L19541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R19423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L19423-L19541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/153.js#L19423-L19541) · [Before (L789-L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/153.js#L789-L799)

```diff
-     const pI = iI.p + "static/media/giftCard2100.1e9900c2f585fe0ff91c.webp",
-       rI = iI.p + "static/media/giftCard2100_small.163477753d762e232e88.webp",
-       mI = iI.p + "static/media/giftCard5250.2ed4e9ee30146af0e587.webp",
-       EI = iI.p + "static/media/giftCard11000.3e5f7d5784d8e615234e.webp",
-       gI = iI.p + "static/media/giftCard22000.df0ce854936817fd62f1.webp",
-       wI = new Map([
-         [2100, pI],
-         [5250, mI],
-         [11e3, EI],
-         [22e3, gI]
-       ]);
+     var TO = MO(63),
+       SO = MO(3053),
+       HO = MO(2160);
+ 
+     function IO(OO) {
+       const DO = {
+         lobbyName: OO,
+         answer: null,
+         response: SO.e.getSocialSettings(OO)
+       };
+       return DO.response.then((OO => {
+         DO.answer = OO
+       })), DO
+     }
+     const uO = new Map;
+ 
+ ... (103 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L802` → after: `L19544-L19568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R19544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L19544-L19568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/153.js#L19544-L19568) · [Before (L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/153.js#L802)

```diff
-       return wI.get(II)
+       if (null === OO) return !0;
+       const {
+         visibility: DO
+       } = OO;
+       return "public" === DO || "unlisted" === DO || "whitelist" === DO && OO.canManage
+     }
+ 
+     function kO(OO, DO, MO) {
+       if (MO) {
+         const MO = DO.filter((DO => !TO(OO.whitelist, DO)));
+         return {
+           ...OO,
+           whitelist: [...OO.whitelist, ...MO]
+         }
+       }
+       return {
+ ... (9 more added lines; see GitHub link above)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L804` → after: `L19570-L19578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R19570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L19570-L19578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/153.js#L19570-L19578) · [Before (L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/153.js#L804)

```diff
-     const uI = rI
+     MO.d(DO, {
+       b: () => uO,
+       f: () => HO,
+       g: () => SO,
+       h: () => TO,
+       i: () => aO,
+       m: () => IO,
+       n: () => kO
+     })
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L806` → after: `L19580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R19580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L19580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/153.js#L19580) · [Before (L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/153.js#L806)

```diff
-   38771: (II, JI, iI) => {
+   38667: (OO, DO, MO) => {
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L810` → after: `L19584-L19587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R19584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L19584-L19587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/153.js#L19584-L19587) · [Before (L810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/153.js#L810)

```diff
-       g: () => gI
+       e: () => QO,
+       h: () => uO,
+       i: () => LO,
+       j: () => IO
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L812` → after: `L19589-L19591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R19589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L19589-L19591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/153.js#L19589-L19591) · [Before (L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/153.js#L812)

```diff
-     var pI = iI(38764);
+     var TO = MO(2341);
+     let SO = !1;
+     const HO = [];
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L815-L818` → after: `L19594-L19597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R19594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L19594-L19597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/153.js#L19594-L19597) · [Before (L815-L818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/153.js#L815-L818)

```diff
-       return new Date(II).toLocaleString(void 0, {
-         dateStyle: "medium",
-         timeStyle: "short"
-       })
+       if (OO !== SO) {
+         SO = OO;
+         for (const OO of HO) OO()
+       }
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L822-L825` → after: `L19601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R19601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L19601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/153.js#L19601) · [Before (L822-L825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/153.js#L822-L825)

```diff
-       const JI = new Date(II);
-       return JI.toDateString() === (new Date).toDateString() ? JI.toLocaleTimeString(void 0, {
-         timeStyle: "short"
-       }) : rI(II)
+       HO.push(OO)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L828-L849` → after: `L19604-L19610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R19604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L19604-L19610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/153.js#L19604-L19610) · [Before (L828-L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/153.js#L828-L849)

```diff
-     function EI(II, JI) {
-       switch (JI.reason) {
-         case "notYetRedeemable":
-           return II("giftCardRedeem:notYetRedeemable", {
-             time: rI(JI.redeemableAt)
-           });
-         case "verifyHuman":
-           return II("accountRecovery:verifyHuman");
-         case "tooFast":
-           return II(pI.i);
-         case "rateLimited":
-         case "dailyLimit":
-           return II(`giftCardRedeem:${JI.reason}`, {
-             time: mI(JI.retryAt)
-           });
-         case "invalid":
- ... (6 more removed lines; see GitHub link above)
+     function kO() {
+       return SO
+     }
+     const aO = [];
+ 
+     function QO() {
+       for (const OO of aO) OO()
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L853` → after: `L19614-L19619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R19614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L19614-L19619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/153.js#L19614-L19619) · [Before (L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/153.js#L853)

```diff
-       return "invalid" === II.reason || "notYetRedeemable" === II.reason
+       aO.push(OO)
+     }
+ 
+     function gO() {
+       let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document.activeElement;
+       return SO || (0, TO.isTextEntry)(OO)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L856` → after: `L19622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R19622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L19622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/153.js#L19622) · [Before (L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/153.js#L856)

```diff
-   39217: (II, JI, iI) => {
+   42424: (OO, DO, MO) => {
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L858` → after: `L19624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R19624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L19624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/153.js#L19624) · [Before (L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/153.js#L858)

```diff
-       d: () => rI
+       e: () => HO
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L860` → after: `L19626-L19627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R19626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L19626-L19627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/153.js#L19626-L19627) · [Before (L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/153.js#L860)

```diff
-     var pI = iI(1453);
+     var TO = MO(63),
+       SO = MO(4238);
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L862-L872` → after: `L19629-L19694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R19629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L19629-L19694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/153.js#L19629-L19694) · [Before (L862-L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/153.js#L862-L872)

```diff
-     function rI(II) {
-       let {
-         title: JI
-       } = II;
-       return (0, pI.jsx)("h2", {
-         className: "StoreSectionDivider",
-         children: (0, pI.jsx)("span", {
-           className: "StoreSectionDividerTitle",
-           children: JI
-         })
-       })
+     function HO() {
+       const OO = (0, SO.i)("lobbyLeaderboardInfo");
+       return (0, TO.useMemo)((() => function(OO) {
+         if (null === OO) return null;
+         const DO = Object.entries(OO),
+           MO = DO.filter((OO => {
+             let [, DO] = OO;
+             return void 0 !== DO
+           }));
+         if (MO.length === DO.length) return OO;
+         const TO = Object.fromEntries(MO),
+           SO = Object.keys(OO).filter((OO => !Object.hasOwn(TO, OO)));
+         return console.warn(`lobbyLeaderboardInfo left out its undefined columns: ${SO.join(", ")}`), TO
+       }(OO)), [OO])
+     }
+   },
+ ... (50 more added lines; see GitHub link above)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L875` → after: `L19697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R19697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L19697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/153.js#L19697) · [Before (L875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/153.js#L875)

```diff
-   38817: (II, JI, iI) => {
+   42394: (OO, DO, MO) => {
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L879-L883` → after: `L19702-L19748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R19702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L19702-L19748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/153.js#L19702-L19748) · [Before (L879-L883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/153.js#L879-L883)

```diff
-     var pI = iI(5483),
-       rI = iI(1566),
-       mI = iI(5520),
-       EI = iI(2008),
-       gI = iI(1453);
+     var TO = MO(675),
+       SO = MO(27),
+       HO = MO(12899);
+     const IO = "replayFileKeptForReload",
+       uO = "replayFileKeptForReloadAt",
+       kO = "replayFileKeptForReloadTab",
+       aO = 3e5,
+       QO = 5e3;
+     async function LO(OO, DO) {
+       const MO = Date.now(),
+         HO = {
+           at: MO,
+           bytes: OO,
+           source: DO
+         },
+         aO = await Promise.race([(async () => await SO.f.setItem(uO, MO) && SO.f.setItem(IO, HO))(), (0, TO.G)(QO).then((() => !1))]);
+ ... (31 more added lines; see GitHub link above)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L886-L913` → after: `L19751-L19755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R19751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L19751-L19755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/153.js#L19751-L19755) · [Before (L886-L913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/153.js#L886-L913)

```diff
-       let {
-         text: JI,
-         shareLabel: iI
-       } = II;
-       const {
-         t: wI
-       } = (0, rI.D)(), [MI, uI] = (0, mI.g)(), xI = void 0 !== iI && (0, mI.b)();
-       return (0, gI.jsxs)("div", {
-         className: "CopyTextRow",
-         children: [(0, gI.jsx)("div", {
-           className: "CopyTextRowText",
-           children: JI
-         }), (0, gI.jsx)(EI.g, {
-           className: "CopyTextRowButton",
-           onClick: () => {
-             xI ? (0, mI.f)(JI, {
- ... (12 more removed lines; see GitHub link above)
+       return TO.includes(OO)
+     }
+ 
+     function HO(OO) {
+       return null !== OO && OO >= 3 && OO < TO[0]
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L916` → after: `L19758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R19758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L19758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/153.js#L19758) · [Before (L916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/153.js#L916)

```diff
-   39411: (II, JI, iI) => {
+   42384: (OO, DO, MO) => {
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L918` → after: `L19760-L19762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R19760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L19760-L19762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/153.js#L19760-L19762) · [Before (L918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/153.js#L918)

```diff
-       c: () => rI
+       c: () => IO,
+       d: () => HO,
+       e: () => SO
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L920` → after: `L19764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R19764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L19764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/153.js#L19764) · [Before (L920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/153.js#L920)

```diff
-     var pI = iI(66);
+     const TO = [.25, .5, 1, 2, 4, 8, 16];
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L923-L929` → after: `L19767-L19777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R19767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L19767-L19777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/153.js#L19767-L19777) · [Before (L923-L929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/153.js#L923-L929)

```diff
-       (0, pI.useLayoutEffect)((() => {
-         if (!JI) return;
-         const iI = document.documentElement.classList;
-         return iI.add(II), () => {
-           iI.remove(II)
-         }
-       }), [II, JI])
+       const MO = TO;
+       let SO = MO.indexOf(OO);
+       return -1 === SO && (SO = MO.findIndex((DO => DO >= OO)), -1 === SO && (SO = MO.length - 1)), "up" === DO ? MO[Math.min(SO + 1, MO.length - 1)] : MO[Math.max(SO - 1, 0)]
+     }
+ 
+     function HO(OO) {
+       return OO <= TO[0]
+     }
+ 
+     function IO(OO) {
+       return OO >= TO[TO.length - 1]
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L932` → after: `L19780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R19780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L19780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/153.js#L19780) · [Before (L932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/153.js#L932)

```diff
-   38764: (II, JI, iI) => {
+   41864: (OO, DO, MO) => {
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L934` → after: `L19782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R19782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L19782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/153.js#L19782) · [Before (L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/153.js#L934)

```diff
-       b: () => rI,
+       c: () => QO,
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L937-L938` → after: `L19785-L19788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R19785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L19785-L19788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/153.js#L19785-L19788) · [Before (L937-L938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/153.js#L937-L938)

```diff
-       j: () => gI,
-       k: () => EI
+       m: () => uO,
+       p: () => kO,
+       r: () => zO,
+       t: () => aO
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L940-L942` → after: `L19790-L19801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R19790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L19790-L19801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/153.js#L19790-L19801) · [Before (L940-L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/153.js#L940-L942)

```diff
-     const pI = "/index/gift-cards/redeem",
-       rI = "/index/gift-cards/purchased",
-       mI = "giftCardRedeem:tooFast";
+     var TO = MO(18),
+       SO = MO(1779);
+     const HO = "clientGameKillfeedChanged";
+     let IO = null;
+ 
+     function uO() {
+       return (0, SO.c)() ? null : IO
+     }
+ 
+     function kO() {
+       TO.k.kL(HO)
+     }
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L945` → after: `L19804-L19806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R19804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L19804-L19806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/153.js#L19804-L19806) · [Before (L945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/153.js#L945)

```diff
-       return "notRequired" !== (null === II || void 0 === II ? void 0 : II.cancellationWaiver)
+       return IO = OO, kO(), () => {
+         IO === OO && (IO = null, kO())
+       }
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L947-L948` → after: `L19808-L19818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R19808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L19808-L19818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/153.js#L19808-L19818) · [Before (L947-L948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/153.js#L947-L948)

```diff
-     const gI = {
-       cancellationWaiver: "1"
+     const QO = "clientGameHeldItemLabelChanged";
+     let LO = null;
+ 
+     function gO() {
+       return (0, SO.c)() ? null : LO
+     }
+ 
+     function zO(OO) {
+       return LO = OO, TO.k.kL(QO), () => {
+         LO === OO && (LO = null, TO.k.kL(QO))
+       }
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L951` → after: `L19821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R19821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L19821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/153.js#L19821) · [Before (L951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/153.js#L951)

```diff
-   38774: (II, JI, iI) => {
+   41268: (OO, DO, MO) => {
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L955` → after: `L19825-L19826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R19825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L19825-L19826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/153.js#L19825-L19826) · [Before (L955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/153.js#L955)

```diff
-       l: () => EI
+       l: () => eO,
+       m: () => yO
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L957-L959` → after: `L19828-L19865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R19828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L19828-L19865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/153.js#L19828-L19865) · [Before (L957-L959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/153.js#L957-L959)

```diff
-     const pI = "0123456789ABCDEFGHJKMNPQRSTVWXYZ",
-       rI = 16,
-       mI = 4;
+     var TO = MO(41275),
+       SO = MO(10445),
+       HO = MO(10535),
+       IO = MO(41281),
+       uO = MO(41289),
+       kO = MO(41298),
+       aO = MO(10884),
+       QO = MO(11019),
+       LO = MO(41302),
+       gO = MO(11241),
+       zO = MO(10270),
+       EO = MO(11524),
+       PO = MO(41304),
+       xO = MO(41306),
+       XO = MO(11550),
+       pO = MO(41309),
+ ... (22 more added lines; see GitHub link above)
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L962-L966` → after: `L19868-L19883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R19868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L19868-L19883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/153.js#L19868-L19883) · [Before (L962-L966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/153.js#L962-L966)

```diff
-       const JI = II.toUpperCase().replace(/[\s-]/g, "").replace(/O/g, "0").replace(/[IL]/g, "1");
-       if (JI.length !== rI) return null;
-       for (const iI of JI)
-         if (!pI.includes(iI)) return null;
-       return JI
+       return `team-${OO.iconName}`
+     }
+     const sO = new Map;
+     for (const [iO, YO] of Object.entries(ZO)) {
+       const OO = UO(YO),
+         DO = CO.H[iO];
+       DO && sO.set(DO.toLowerCase(), {
+         icon: OO,
+         mainRGB: "transparent",
+         chatTag: [],
+         nameTag: {
+           iconRGB: "white",
+           iconShadowRGB: "black"
+         },
+         visible: !0
+       })
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L970-L972` → after: `L19889-L19903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R19889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L19889-L19903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/153.js#L19889-L19903) · [Before (L970-L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/153.js#L970-L972)

```diff
-       const JI = [];
-       for (let iI = 0; iI < II.length; iI += mI) JI.push(II.slice(iI, iI + mI));
-       return JI.join("-")
+       if (OO !== AO) {
+         AO = OO;
+         for (const OO of RO) OO()
+       }
+     }
+ 
+     function eO(OO) {
+       var DO;
+       return "string" === typeof OO && AO && null !== (DO = sO.get(OO.toLowerCase())) && void 0 !== DO ? DO : null
+     }
+ 
+     function yO(OO) {
+       return RO.add(OO), () => {
+         RO.delete(OO)
+       }
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L975-L976` → after: `L19906-L19926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R19906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L19906-L19926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/153.js#L19906-L19926) · [Before (L975-L976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/153.js#L975-L976)

```diff
-   7998: () => {},
-   42815: () => {}
+   13921: OO => {
+     OO.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAICAYAAADA+m62AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAHklEQVR4nGNY3x/6nxjMQH2Fcyq8/hODaWA11d0IAPvLyX36T0UzAAAAAElFTkSuQmCC"
+   },
+   22029: OO => {
+     OO.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJUAAAC4CAYAAADqkK6nAAAAAXNSR0IArs4c6QAAAuxJREFUeJzt1jFOFHEchuEfxpqeaGusuYDhCpbewMbEwmNYmNBwA0quYLgAtaGF2HuBtVpEWHBNXnBXnqeanUzxT+bNtzMDsOl21nhm8eCnYBvd2c6zxzwFT8N9S7WYmfn0am9mZl6+2H2M87DhLi5/zMzM5/Pvy1u3GrJU5FYt1WJm … [truncated]
+   },
+   23971: OO => {
+     OO.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJUlEQVR4nGMwsIpkIAYz0FThfyjGymcgVSFMEJtCsBjJCgcgeABOGmAZtndiFgAAAABJRU5ErkJggg=="
+   },
+   23978: OO => {
+     OO.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJ0lEQVR4nGMwsIpkIAYzQBn/kTBWMQYsgtgwA+0UMuBTNIgU4g1wAE6xgffL0CuLAAAAAElFTkSuQmCC"
+   },
+   23984: OO => {
+     OO.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJElEQVR4nGMwsIpkIAYzkKrwPxLGKsZAc4UMaJh8hdQPHoIKAboeZhN3YNlSAAAAAElFTkSuQmCC"
+   },
+   23991: OO => {
+ ... (5 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/154.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/154.js` (16 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/154.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/154.js#L4)

```diff
-   38303: (II, JI, iI) => {
+   38970: (OO, DO, MO) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L8` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/154.js#L8-L9) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/154.js#L8)

```diff
-     var pI = iI(1427),
+     var TO = MO(1564),
+       SO = MO(1348),
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L10-L16` → after: `L11-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L11-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/154.js#L11-L180) · [Before (L10-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/154.js#L10-L16)

```diff
-       mI = iI(66),
-       EI = iI(7136),
-       gI = iI(1453);
- 
-     function wI(II) {
-       let {
-         locked: JI,
+       IO = MO(1960),
+       uO = MO(1957),
+       kO = MO(2768),
+       aO = MO(2558),
+       QO = MO(1386);
+ 
+     function LO(OO) {
+       return Array.isArray(OO) ? OO.map((OO => "object" === typeof OO && "style" in OO && OO.style ? {
+         ...OO,
+         style: {
+           ...OO.style,
+           colour: void 0,
+           color: void 0
+         }
+       } : OO)) : OO
+     }
+ ... (154 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L19-L25` → after: `L183-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L183-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/154.js#L183-L185) · [Before (L19-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/154.js#L19-L25)

```diff
-       const pI = (0, mI.useRef)(null),
-         wI = (0, EI.e)(pI, "y");
-       return (0, gI.jsx)("div", {
-         ref: pI,
-         className: rI()("CreateCustomLobbyBody", {
-           CreateCustomLobbyBodyMoreAbove: wI.before,
-           CreateCustomLobbyBodyMoreBelow: wI.after
+       return "OverHotbar" !== DO ? (0, IO.jsx)("div", {
+         className: SO()("ClientGameCentreSlot", DO, {
+           Hidden: MO
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L29-L64` → after: `L188-L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L188-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/154.js#L188-L231) · [Before (L29-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/154.js#L29-L64)

```diff
-       })
-     }
-   },
-   42128: (II, JI, iI) => {
-     iI.r(JI), iI.d(JI, {
-       showFirstWorldSetupV2Popup: () => LI
-     });
-     iI(7998), iI(38283);
-     var pI = iI(7172),
-       rI = iI(66),
-       mI = iI(3132),
-       EI = iI(1566),
-       gI = iI(1857),
-       wI = iI(38303),
-       MI = iI(8e3),
-       uI = iI(2008),
- ... (20 more removed lines; see GitHub link above)
+       }) : (0, IO.jsx)(HO.h, {
+         children: (0, IO.jsx)("div", {
+           className: "ClientGameOverHotbar",
+           children: (0, IO.jsx)("div", {
+             className: "ClientGameCentreSlot OverHotbar",
+             children: TO
+           })
+         })
+       })
+     }
+   },
+   66484: (OO, DO, MO) => {
+     MO.d(DO, {
+       b: () => IO,
+       c: () => kO
+     });
+ ... (28 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L66-L77` → after: `L233-L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L233-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/154.js#L233-L343) · [Before (L66-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/154.js#L66-L77)

```diff
-       })
-     }
- 
-     function XI(II) {
-       let {
-         flow: JI,
-         close: iI,
-         onCreating: gI,
-         onCreated: LI,
-         onFailedClosed: XI,
-         join: HI
-       } = II;
+       }
+       getView() {
+         return this.view
+       }
+       onCards(OO) {
+         const DO = OO.map((OO => OO[0])).join("\n");
+         if (DO !== this.cardsKey) return this.cardsKey = DO, this.unsent = !1, void this.set({
+           hidden: !1,
+           pending: null
+         });
+         const MO = this.view.pending;
+         if (null === MO) return;
+         const TO = OO.find((OO => OO[0] === MO));
+         (!TO || TO[6] && !this.unsent) && (this.unsent = !1, this.set({
+           ...this.view,
+           pending: null
+ ... (95 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L80` → after: `L346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/154.js#L346) · [Before (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/154.js#L80)

```diff
-       } = (0, EI.D)(), [hI, ZI] = (0, rI.useState)(pI.v), [KI, yI] = (0, rI.useState)(!1), [cI, nI] = (0, rI.useState)(""), CI = (0, kI.b)();
+       } = (0, sO.E)(), [uO, kO] = (0, TO.useState)(!1), [aO, QO] = (0, TO.useState)(!1), LO = SO && "open" === (null === OO || void 0 === OO ? void 0 : OO[0]) ? OO[1] : null, gO = SO && "pending" === (null === OO || void 0 === OO ? void 0 : OO[0]);
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L82-L94` → after: `L348-L532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L348-L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/154.js#L348-L532) · [Before (L82-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/154.js#L82-L94)

```diff
-         (0, PI.t)()
-       }), []);
-       const FI = II => ({
-         isEnabled: () => hI.plugins[II],
-         Iy: JI => {
-           (0, PI.q)({
-             plugin: II,
-             enabled: JI
-           }), ZI({
-             ...hI,
-             plugins: {
-               ...hI.plugins,
-               [II]: JI
+         if (!SO) return;
+         DO.showAddMap(!0);
+         const OO = setInterval((() => {
+           DO.showAddMap(!0)
+         }), cO);
+         return () => {
+           clearInterval(OO), DO.showAddMap(!1)
+         }
+       }), [SO, DO]), (0, TO.useEffect)((() => {
+         if (!aO) return;
+         const OO = setTimeout((() => {
+           QO(!1)
+         }), YO.d);
+         return () => {
+           clearTimeout(OO)
+         }
+ ... (169 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L98-L115` → after: `L626-L688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L626-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/154.js#L626-L688) · [Before (L98-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/154.js#L98-L115)

```diff
-       });
-       return (0, DI.jsxs)("div", {
-         className: "CreateCustomLobby",
-         children: [(0, DI.jsx)(xI.b, {
-           children: qI("homePage:myWorld")
-         }), (0, DI.jsx)(wI.e, {
-           locked: KI,
-           children: (0, DI.jsxs)("div", {
-             className: "CreateCustomLobbyFields",
-             children: [(0, DI.jsx)(eI.d, {
-               value: hI.defaultGamemode,
-               onChange: II => {
-                 (0, pI.x)(II) && II !== hI.defaultGamemode && ((0, PI.q)({
-                   defaultGamemode: II
-                 }), ZI({
-                   ...hI,
- ... (2 more removed lines; see GitHub link above)
+       }), [LD, eO]);
+       const gD = hO && !GO;
+       (0, TO.useEffect)((() => {
+         gD && (0, LO.h)()
+       }), [gD]);
+       const zD = null !== (DO = null !== (MO = oO.pending) && void 0 !== MO ? MO : null === (SO = wO.find((OO => OO[6]))) || void 0 === SO ? void 0 : SO[0]) && void 0 !== DO ? DO : null,
+         ED = null !== (gO = null === (EO = wO.find((OO => OO[0] === zD))) || void 0 === EO ? void 0 : EO[1]) && void 0 !== gO ? gO : null;
+       return GO ? null : oO.hidden ? (0, rO.jsx)(uO.h, {
+         children: (0, rO.jsxs)(zO.b, {
+           as: "button",
+           level: 3,
+           surface: "hud",
+           type: "button",
+           className: "MapVoteChip",
+           "data-over-keys": "",
+           ...(0, AO.d)((() => {
+ ... (47 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L117-L128` → after: `L690-L729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L690-L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/154.js#L690-L729) · [Before (L117-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/154.js#L117-L128)

```diff
-               showAll: !1,
-               disabled: KI
-             }), (0, DI.jsx)(eI.h, {
-               mapTypes: pI.d,
-               value: hI.mapType,
-               onChange: II => {
-                 (0, pI.z)(II) && II !== hI.mapType && ((0, PI.q)({
-                   mapType: II
-                 }), ZI({
-                   ...hI,
-                   mapType: II
-                 }))
+               touchPressOn: "pointerup",
+               onClick: () => {
+                 (0, LO.e)("voteStrip")
+               }
+             }), kD && (0, rO.jsx)(vO, {
+               adding: ID.adding,
+               price: uD,
+               onOpen: () => {
+                 ID.adding || ID.pressAdd()
+               }
+             }), (0, rO.jsxs)("button", {
+               type: "button",
+               className: "MapVoteHide",
+               ...(0, AO.d)((() => {
+                 eO.setHidden(!0)
+               }), "pointerup"),
+ ... (24 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L130-L139` → after: `L731-L804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L731-L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/154.js#L731-L804) · [Before (L130-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/154.js#L130-L139)

```diff
-               showAll: !1,
-               disabled: KI
-             }), (0, DI.jsx)(MI.b, {
-               callbacks: {
-                 dayNight: FI("dayNight"),
-                 fallDamage: FI("fallDamage"),
-                 survivalGuns: FI("survivalGuns")
-               },
-               disabled: KI,
-               advancedMode: !1
+               showHeads: !bO,
+               imageDir: yO,
+               mutationLabel: iO(OO[3]),
+               addShown: HD
+             }, OO[0])))
+           })]
+         })
+       })
+     }
+ 
+     function SD(OO) {
+       let {
+         map: DO,
+         chance: MO,
+         mine: SO,
+         onVote: IO,
+ ... (58 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L143-L160` → after: `L815-L903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L815-L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/154.js#L815-L903) · [Before (L143-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/154.js#L143-L160)

```diff
-           className: "CreateCustomLobbyFooter",
-           children: [(0, DI.jsx)(uI.p, {
-             className: "CreateCustomLobbyButton",
-             padDefaultFocus: !0,
-             loading: KI,
-             onClick: () => {
-               JI.requested = !0, yI(!0), gI(!0), nI(""), (0, PI.r)(hI), mI.d.createPersonalWorld(hI).then((II => {
-                 gI(!1);
-                 const pI = LI(II);
-                 !JI.closed && CI.current ? (iI(), HI(II)) : pI || (0, PI.n)("Px")
-               }), (II => {
-                 if (console.error("Failed to create personal world:", II), gI(!1), JI.requested = !1, JI.closed || !CI.current) return (0, PI.n)("none"), void XI(II);
-                 nI(II.message), yI(!1)
-               }))
-             },
-             children: qI("general:play")
- ... (2 more removed lines; see GitHub link above)
+           className: "MapVoteCardFooter",
+           children: [uO && (0, rO.jsx)(HD, {
+             voters: wO
+           }), (0, rO.jsx)("span", {
+             className: "MapVoteCardChance",
+             children: EO("clientGameLobby:chance", {
+               percent: MO
+             })
+           })]
+         })]
+       })
+     }
+ 
+     function HD(OO) {
+       let {
+         voters: DO
+ ... (73 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L167` → after: `L1023-L1116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1023-L1116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/154.js#L1023-L1116) · [Before (L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/154.js#L167)

```diff
-   8e3: (II, JI, iI) => {
+   66580: (OO, DO, MO) => {
+     MO.d(DO, {
+       c: () => kO
+     });
+     var TO = MO(1844),
+       SO = MO(1564),
+       HO = MO(66583),
+       IO = MO(66509),
+       uO = MO(1386);
+ 
+     function kO(OO) {
+       let {
+         killerId: DO,
+         eyebrow: MO,
+         title: kO,
+         detail: aO,
+ ... (78 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L171-L252` → after: `L1120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/154.js#L1120) · [Before (L171-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/154.js#L171-L252)

```diff
-     var pI = iI(1427),
-       rI = iI.n(pI),
-       mI = iI(7172),
-       EI = iI(1566),
-       gI = iI(1639),
-       wI = iI(1453);
-     const MI = [...mI.g, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];
- 
-     function uI(II) {
-       const {
-         disabled: JI,
-         hideWrapper: iI
-       } = II, {
-         t: pI
-       } = (0, EI.D)(), rI = (II.advancedMode ? MI.map((JI => [JI, II.callbacks[JI]])) : mI.g.map((JI => [JI, II.callbacks[JI]]))).map((II => {
-         let [iI, pI] = II;
- ... (66 more removed lines; see GitHub link above)
+     var TO = MO(66537);
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L254-L272` → after: `L1122-L1149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1122-L1149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/154.js#L1122-L1149) · [Before (L254-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/154.js#L254-L272)

```diff
-         fallDamage: "classic:enableFallDamage",
-         tpRequests: "classic:enableTpRequests",
-         spawnProtection: "classic:enableSpawnProtection",
-         spawnReset: "classic:enableSpawnReset",
-         smpMarketplace: "classic:enableSmpMarketplace",
-         survivalGuns: "classic:enableSurvivalGuns",
-         dayNight: "classic:enableDayNight"
-       },
-       eI = {
-         fallDamage: "classic:enableFallDamageDescription",
-         tpRequests: "classic:enableTpRequestsDescription",
-         spawnProtection: "classic:enableSpawnProtectionDescription",
-         spawnReset: "classic:enableSpawnResetDescription",
-         smpMarketplace: "classic:enableSmpMarketplaceDescription",
-         survivalGuns: "classic:enableSurvivalGunsDescription",
-         dayNight: "classic:enableDayNightDescription"
- ... (3 more removed lines; see GitHub link above)
+       offsetVar: "--clientGameKillfeedOffset",
+       gapRem: .3,
+       find: () => document.querySelector(".InGameUi .Killfeed")
+     };
+ 
+     function HO(OO, DO) {
+       (0, TO.b)(null === DO ? null : OO, DO, SO)
+     }
+   },
+   66568: (OO, DO, MO) => {
+     MO.d(DO, {
+       b: () => SO
+     });
+     var TO = MO(63);
+ 
+     function SO(OO) {
+ ... (12 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L275-L364` → after: `L1152-L1166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1152-L1166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/154.js#L1152-L1166) · [Before (L275-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/154.js#L275-L364)

```diff
-       h: () => xI
-     });
-     var pI = iI(1639),
-       rI = (iI(66), iI(1427)),
-       mI = iI.n(rI),
-       EI = iI(7172),
-       gI = iI(453),
-       wI = iI(1566),
-       MI = iI(1453);
- 
-     function uI(II) {
-       let {
-         value: JI,
-         onChange: iI,
-         showAll: rI,
-         disabled: uI = !1
- ... (74 more removed lines; see GitHub link above)
+       f: () => HO,
+       j: () => IO,
+       n: () => TO,
+       r: () => SO
+     });
+     const TO = "lobbyMapVote";
+ 
+     function SO(OO, DO) {
+       const MO = OO.reduce(((OO, DO) => OO + DO[5]), 0);
+       return 0 === MO ? 0 === OO.length ? 0 : Math.round(100 / OO.length) : Math.round(OO[DO][5] / MO * 100)
+     }
+     const HO = "lobbyMapAdd",
+       IO = "lobbyMapAddShown",
+       uO = "addMapToVote"
+   }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/155.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/155.js` (39 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/155.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/155.js#L4)

```diff
-   38303: (II, JI, iI) => {
+   7863: (OO, DO, MO) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L6` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/155.js#L6-L8) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/155.js#L6)

```diff
-       e: () => wI
+       e: () => gO,
+       g: () => LO,
+       i: () => zO
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L8` → after: `L10-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L10-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/155.js#L10-L12) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/155.js#L8)

```diff
-     var pI = iI(1427),
+     var TO = MO(1564),
+       SO = (MO(7866), MO(1489)),
+       HO = MO(1348),
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L10-L12` → after: `L14-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L14-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/155.js#L14-L17) · [Before (L10-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/155.js#L10-L12)

```diff
-       mI = iI(66),
-       EI = iI(7136),
-       gI = iI(1453);
+       uO = MO(1812),
+       kO = (MO(63), MO(6797)),
+       aO = MO(1844),
+       QO = MO(1386);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L16-L17` → after: `L21-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L21-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/155.js#L21-L26) · [Before (L16-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/155.js#L16-L17)

```diff
-         locked: JI,
-         children: iI
+         children: DO,
+         label: MO,
+         className: HO,
+         circleInfoText: kO,
+         disabled: LO,
+         onLabelClick: gO
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L19-L25` → after: `L28-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L28-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/155.js#L28-L34) · [Before (L19-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/155.js#L19-L25)

```diff
-       const pI = (0, mI.useRef)(null),
-         wI = (0, EI.e)(pI, "y");
-       return (0, gI.jsx)("div", {
-         ref: pI,
-         className: rI()("CreateCustomLobbyBody", {
-           CreateCustomLobbyBodyMoreAbove: wI.before,
-           CreateCustomLobbyBodyMoreBelow: wI.after
+       const {
+         t: zO
+       } = (0, SO.E)(), EO = (0, QO.jsxs)(TO.b, {
+         level: 2,
+         surface: "panel",
+         className: IO()("Label", {
+           ClickableLabel: void 0 !== gO
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L27-L28` → after: `L36-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L36-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/155.js#L36-L52) · [Before (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/155.js#L27-L28)

```diff
-         "data-pad-ignore": JI || void 0,
-         children: iI
+         onClick: gO,
+         children: [zO(MO), kO && (0, QO.jsx)(aO.b, {
+           name: "circle-info"
+         })]
+       });
+       return (0, QO.jsxs)("div", {
+         className: IO()("LabeledInput", {
+           [HO]: HO,
+           DisabledLabelInput: LO
+         }),
+         children: [kO && (0, QO.jsx)(uO.d, {
+           tooltipInner: (0, QO.jsx)("div", {
+             className: "LabeledInputTooltip",
+             children: zO(kO)
+           }),
+           children: EO
+ ... (1 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L53-L70` → after: `L57-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L57-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/155.js#L57-L70) · [Before (L53-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/155.js#L53-L70)

```diff
-       const JI = {
-         requested: !1,
-         closed: !1,
-         requestClose: () => {}
-       };
-       gI.NotificationProvider.showCustomPopup({
-         body: iI => (0, LI.jsx)(HI, {
-           flow: JI,
-           close: iI,
-           ...II
-         }),
-         middleScreenPopupClassName: "CreateCustomLobbyPopup",
-         ignoreBackgroundPress: !0,
-         onExitButton: () => {
-           JI.requestClose("x")
-         },
- ... (2 more removed lines; see GitHub link above)
+       let {
+         checked: DO,
+         setChecked: MO,
+         disabled: SO = !1,
+         ariaLabel: HO
+       } = OO;
+       return (0, QO.jsx)(TO.b, {
+         level: 2,
+         surface: "panel",
+         className: "OtherInput ClickableOtherInput",
+         "data-pad-focusable": !0,
+         "aria-disabled": SO || void 0,
+         onClick: OO => {
+           SO || MO(!DO)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L72-L74` → after: `L72-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L72-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/155.js#L72-L79) · [Before (L72-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/155.js#L72-L74)

```diff
-         onClose: () => {
-           JI.closed = !0, JI.requested || (0, DI.n)("none")
-         }
+         children: (0, QO.jsx)(kO.c, {
+           checked: DO,
+           onChange: OO => {
+             MO(OO.target.checked)
+           },
+           disabled: SO,
+           ariaLabel: HO
+         })
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L80-L85` → after: `L85-L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L85-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/155.js#L85-L87) · [Before (L80-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/155.js#L80-L85)

```diff
-         flow: JI,
-         close: iI,
-         onCreating: gI,
-         onCreated: XI,
-         onFailedClosed: HI,
-         join: qI
+         checked: DO,
+         setChecked: MO,
+         disabled: TO
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L87-L107` → after: `L89-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L89-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/155.js#L89-L91) · [Before (L87-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/155.js#L87-L107)

```diff
-       const {
-         t: hI
-       } = (0, EI.D)(), [ZI, KI] = (0, rI.useState)(pI.v), [yI, cI] = (0, rI.useState)(!1), [nI, CI] = (0, rI.useState)(!1), [FI, NI] = (0, rI.useState)(""), AI = (0, rI.useRef)(performance.now()), VI = (0, eI.b)();
-       (0, rI.useEffect)((() => {
-         (0, DI.t)()
-       }), []);
-       const bI = () => (performance.now() - AI.current) / 1e3,
-         WI = II => ({
-           isEnabled: () => ZI.plugins[II],
-           Iy: JI => {
-             (0, DI.q)({
-               plugin: II,
-               enabled: JI
-             }), KI({
-               ...ZI,
-               plugins: {
- ... (5 more removed lines; see GitHub link above)
+       return (0, QO.jsx)("div", {
+         className: IO()("SwitchContainer", {
+           SwitchContainerDisabled: TO
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L109-L197` → after: `L93-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L93-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/155.js#L93-L102) · [Before (L109-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/155.js#L109-L197)

```diff
-         GI = II => {
-           (0, DI.i)(II, bI()), JI.requested = !0, CI(!0), gI(!0), NI(""), (0, DI.r)(ZI), mI.d.createPersonalWorld(ZI).then((II => {
-             gI(!1);
-             const pI = XI(II);
-             !JI.closed && VI.current ? (iI(), qI(II)) : pI || (0, DI.n)("Px")
-           }), (II => {
-             if (console.error("Failed to create personal world:", II), gI(!1), JI.requested = !1, JI.closed || !VI.current) return (0, DI.n)("none"), void HI(II);
-             NI(II.message), CI(!1)
-           }))
-         };
-       (0, rI.useLayoutEffect)((() => {
-         JI.requestClose = II => {
-           if (JI.requested || FI) return (0, DI.i)(II, bI()), void iI();
-           GI(II)
-         }
-       }));
- ... (73 more removed lines; see GitHub link above)
+         onClick: () => {
+           TO || MO(!DO)
+         },
+         children: (0, QO.jsx)(kO.c, {
+           checked: DO,
+           onChange: OO => {
+             MO(OO.target.checked)
+           },
+           disabled: !!TO
+         })
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L201` → after: `L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/155.js#L106) · [Before (L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/155.js#L201)

```diff
-   8e3: (II, JI, iI) => {
+   7870: (OO, DO, MO) => {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L203` → after: `L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/155.js#L108) · [Before (L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/155.js#L203)

```diff
-       b: () => uI
+       d: () => QO
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L205` → after: `L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/155.js#L110) · [Before (L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/155.js#L205)

```diff
-     var pI = iI(1427),
+     var TO = MO(1348),
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L207-L211` → after: `L112-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L112-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/155.js#L112-L116) · [Before (L207-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/155.js#L207-L211)

```diff
-       mI = iI(7172),
-       EI = iI(1566),
-       gI = iI(1639),
-       wI = iI(1453);
-     const MI = [...mI.g, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];
+       HO = MO(7078),
+       IO = MO(1489),
+       uO = MO(1564),
+       kO = MO(1386);
+     const aO = [...HO.p, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L219` → after: `L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/155.js#L124) · [Before (L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/155.js#L219)

```diff
-       } = (0, EI.D)(), rI = (II.advancedMode ? MI.map((JI => [JI, II.callbacks[JI]])) : mI.g.map((JI => [JI, II.callbacks[JI]]))).map((II => {
+       } = (0, IO.E)(), SO = (OO.advancedMode ? aO.map((DO => [DO, OO.callbacks[DO]])) : HO.p.map((DO => [DO, OO.callbacks[DO]]))).map((OO => {
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L235` → after: `L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/155.js#L140) · [Before (L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/155.js#L235)

```diff
-         }), (0, wI.jsx)(gI.d, {
+         }), (0, kO.jsx)(uO.b, {
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L248` → after: `L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/155.js#L153) · [Before (L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/155.js#L248)

```diff
-           Iy: pI
+           eZ: TO
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L254-L255` → after: `L159-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L159-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/155.js#L159-L160) · [Before (L254-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/155.js#L254-L255)

```diff
-       } = (0, EI.D)(), uI = iI();
-       return (0, wI.jsxs)(gI.d, {
+       } = (0, IO.E)(), QO = MO();
+       return (0, kO.jsxs)(uO.b, {
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L269` → after: `L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/155.js#L174) · [Before (L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/155.js#L269)

```diff
-             src: `/textures/games/classic/customGames/${JI}.png`,
+             src: `/textures/games/classic/customGames/${DO}.png`,
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L306` → after: `L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/155.js#L211) · [Before (L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/155.js#L306)

```diff
-   38295: (II, JI, iI) => {
+   7888: (OO, DO, MO) => {
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L308-L309` → after: `L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/155.js#L213) · [Before (L308-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/155.js#L308-L309)

```diff
-       d: () => uI,
-       h: () => xI
+       e: () => aO
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L311-L312` → after: `L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/155.js#L215) · [Before (L311-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/155.js#L311-L312)

```diff
-     var pI = iI(1639),
-       rI = (iI(66), iI(1427)),
+     var TO = MO(1348),
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L314-L317` → after: `L217-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L217-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/155.js#L217-L219) · [Before (L314-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/155.js#L314-L317)

```diff
-       EI = iI(7172),
-       gI = iI(453),
-       wI = iI(1566),
-       MI = iI(1453);
+       HO = MO(1489),
+       IO = MO(1844),
+       uO = MO(1386);
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L321-L324` → after: `L223-L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L223-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/155.js#L223-L224) · [Before (L321-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/155.js#L321-L324)

```diff
-         value: JI,
-         onChange: iI,
-         showAll: rI,
-         disabled: uI = !1
+         textKey: DO,
+         allowed: MO
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L328` → after: `L228-L419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L228-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/155.js#L228-L419) · [Before (L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/155.js#L328)

```diff
-       } = (0, wI.D)();
+       } = (0, HO.E)();
+       return (0, uO.jsxs)("li", {
+         className: SO()("PolicyListItem", MO ? "Allowed" : "NotAllowed"),
+         children: [(0, uO.jsx)(IO.b, {
+           name: MO ? "check" : "x"
+         }), (0, uO.jsx)("span", {
+           children: TO(DO)
+         })]
+       })
+     }
+ 
+     function aO(OO) {
+       let {
+         allowed: DO,
+         notAllowed: MO
+       } = OO;
+ ... (176 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L330-L331` → after: `L421-L444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L421-L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/155.js#L421-L444) · [Before (L330-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/155.js#L330-L331)

```diff
-         className: mI()("BloxdForm GamemodeForm", {
-           BasicOptions: !rI
+         className: "ManageStackedField",
+         children: [void 0 !== DO && (0, EO.jsx)("div", {
+           className: "ManageStackedFieldLabel",
+           children: DO
+         }), SO, TO && (0, EO.jsx)("div", {
+           className: "ManageStackedFieldProblem",
+           children: TO
+         }), !TO && MO && (0, EO.jsx)("div", {
+           className: "ManageStackedFieldCaption",
+           children: MO
+         })]
+       })
+     }
+ 
+     function XO(OO) {
+       let {
+ ... (8 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L335-L336` → after: `L1312-L1316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R1312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L1312-L1316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/155.js#L1312-L1316) · [Before (L335-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/155.js#L335-L336)

```diff
-           children: xI("classic:defaultGamemode")
-         }), (0, MI.jsx)(pI.d, {
+           children: [zO("thumbnail:gameThumbnail"), WO && (0, dO.jsx)("span", {
+             className: PO()("ThumbnailActionMsg", `ThumbnailActionMsg--${WO.type}`),
+             children: WO.text
+           })]
+         }), (0, dO.jsxs)(FO.b, {
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L339-L342` → after: `L1319-L1500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R1319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L1319-L1500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/155.js#L1319-L1500) · [Before (L339-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/155.js#L339-L342)

```diff
-           children: EI.E.map((II => rI || (0, EI.x)(II) ? (0, MI.jsx)("button", {
-             type: "button",
-             className: mI()("WorldGamemode", {
-               Selected: JI === II
+           children: [sO.length > 0 && (0, dO.jsx)(bO, {
+             rejectedThumbnails: sO,
+             isAcknowledging: eO,
+             onAcknowledge: async function() {
+               yO(!0);
+               const OO = await Promise.allSettled(sO.map((OO => {
+                 let {
+                   thumbnail: DO
+                 } = OO;
+                 return XO.d.deleteSchematicThumbnail(EO, DD(DO))
+               })));
+               if (!ZO.current) return;
+               yO(!1);
+               const DO = OO.filter((OO => "rejected" === OO.status));
+               DO.length > 0 && (console.error("Failed to acknowledge some thumbnail rejections:", DO), JO({
+                 text: zO("thumbnail:failedToHideRejections"),
+ ... (166 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L346-L349` → after: `L1503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R1503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L1503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/155.js#L1503) · [Before (L346-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/155.js#L346-L349)

```diff
-               iI(II)
-             },
-             style: {
-               "--background-image": `url(${gI.z[II]})`
+               xO && (aO(null), MO(null), LO(null))
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L351-L352` → after: `L1505-L1520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R1505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L1505-L1520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/155.js#L1505-L1520) · [Before (L351-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/155.js#L351-L352)

```diff
-             children: gI.x[II]
-           }, II) : null))
+             children: (0, dO.jsx)("div", {
+               className: "TexturePackName",
+               children: "No Override"
+             })
+           }), Object.values(TD.n).map((OO => (0, dO.jsx)(HD.h, {
+             id: OO,
+             isSelected: OO === kO,
+             setSelected: wO,
+             disabled: !xO
+           }, OO)))]
+         }), kO === TD.n.CUSTOM && (0, dO.jsx)(ID.c, {
+           folderName: QO,
+           onTexturePackUpdated: wO,
+           disabled: !xO,
+           maxFileSizeMb: 25,
+           packOwner: "customGame"
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L359-L364` → after: `L1532-L1577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R1532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L1532-L1577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/155.js#L1532-L1577) · [Before (L359-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/155.js#L359-L364)

```diff
-         mapTypes: JI,
-         value: iI,
-         onChange: rI,
-         showAll: uI,
-         disabled: xI = !1,
-         children: kI
+         gameCategory: MO,
+         setGameCategory: TO,
+         disabled: SO
+       } = OO;
+       const IO = null !== (DO = (0, aD.Cb)(MO)) && void 0 !== DO ? DO : "other";
+       return (0, dO.jsxs)("div", {
+         className: "GameCategoryPicker",
+         children: [(0, dO.jsx)(QD.g, {
+           label: "worldBuilder:gameCategoryGroup",
+           className: "GameCategoryGroup",
+           disabled: SO,
+           children: (0, dO.jsx)(LD.d, {
+             options: aD.rb.map((OO => ({
+               value: OO,
+               label: aD.nb[OO]
+             }))),
+ ... (30 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L368-L375` → after: `L1581-L1664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R1581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L1581-L1664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/155.js#L1581-L1664) · [Before (L368-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/155.js#L368-L375)

```diff
-       } = (0, wI.D)();
-       return (0, MI.jsxs)("div", {
-         className: mI()("BloxdForm MapTypeForm", {
-           BasicOptions: !uI
-         }),
-         children: [(0, MI.jsx)("div", {
-           className: "SectionTitle",
-           children: eI("customLobby:mapType")
+       } = (0, uO.E)(), {
+         schematicData: SO,
+         updateSchematicData: HO,
+         publishFormEnabled: kO,
+         formEnabled: aO
+       } = DO;
+       return (0, dO.jsxs)(dO.Fragment, {
+         children: [(0, dO.jsxs)(gO.b, {
+           icon: "pen-to-square",
+           title: TO("worldBuilder:basicsSection"),
+           disabled: !aO,
+           children: [(0, dO.jsx)(gO.f, {
+             label: TO("general:name"),
+             caption: TO("worldBuilder:schematicNameTagsHint"),
+             children: (0, dO.jsx)(IO.b, {
+               className: "SchematicPageName",
+ ... (68 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L377-L384` → after: `L1666-L1799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R1666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L1666-L1799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/155.js#L1666-L1799) · [Before (L377-L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/155.js#L377-L384)

```diff
-           level: 2,
-           className: "SectionBody",
-           children: JI.map((II => uI || (0, EI.z)(II) ? (0, MI.jsx)("button", {
-             type: "button",
-             className: mI()("MapType", {
-               Selected: iI === II
-             }),
-             disabled: xI,
+           tooltipInner: (0, dO.jsx)("div", {
+             className: "SaveButtonTooltip",
+             children: MO(SO && !IO ? "worldBuilder:saveChangesNoneDescription" : "worldBuilder:saveChangesDescription")
+           }),
+           children: (0, dO.jsxs)(HO.f, {
+             className: "SaveChangesButton",
+             onClick: () => DO.saveSchematic(TO.gamePublished),
+             disabled: !EO,
+             children: [(0, dO.jsxs)("span", {
+               className: SO ? "" : "SaveChangesButtonBodyHidden",
+               children: [(0, dO.jsx)(QO.b, {
+                 name: "wrench"
+               }), " ", MO("worldBuilder:saveChanges")]
+             }), !SO && (0, dO.jsx)(kO.c, {})]
+           })
+         })]
+ ... (118 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L386` → after: `L1801-L1802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R1801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L1801-L1802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/155.js#L1801-L1802) · [Before (L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/155.js#L386)

```diff
-               rI(II)
+               if (!0 !== xO.isStarterAutoExport) return DO.saveSchematic(!0);
+               UO(!0)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L388-L389` → after: `L1804-L2053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R1804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L1804-L2053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/155.js#L1804-L2053) · [Before (L388-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/155.js#L388-L389)

```diff
-             style: {
-               "--background-image": `url(${gI.n[II]})`
+             disabled: CO || null !== SO || null !== wO,
+             children: [(0, EO.jsx)(uO.b, {
+               name: "rocket-launch"
+             }), " ", PO("worldBuilder:publishAsGame"), " ", (0, EO.jsx)(uO.b, {
+               name: "info-circle"
+             })]
+           })
+         }), !0 === xO.gamePublished && (0, EO.jsxs)(EO.Fragment, {
+           children: [(0, EO.jsx)(aO.d, {
+             tooltipInner: (0, EO.jsx)("div", {
+               className: "PublishButtonTooltip",
+               children: PO("worldBuilder:unpublishAsGameDescription")
+             }),
+             children: (0, EO.jsxs)(kO.R, {
+               onClick: DO.unpublishSchematic,
+               disabled: CO,
+ ... (234 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L391-L393` → after: `L2055-L2141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R2055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L2055-L2141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/155.js#L2055-L2141) · [Before (L391-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/155.js#L391-L393)

```diff
-             children: gI.m[II]
-           }, II) : null))
-         }), kI]
+             confirmText: "general:ok"
+           });
+           setTimeout((() => {
+             eO("Enter")
+           }), 1e3)
+         }))
+       }
+       return {
+         schematicData: AO,
+         updateSchematicData: rO,
+         setTexturePack: iO,
+         initializeTexturePack: cO,
+         updateState: jO,
+         formEnabled: lO,
+         publishFormEnabled: qO,
+         hasUnsavedChanges: hO,
+ ... (71 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L397-L398` → after: `L2145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R2145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L2145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/155.js#L2145) · [Before (L397-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/155.js#L397-L398)

```diff
-   7998: () => {},
-   38283: () => {}
+   7866: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/156.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/156.js` (19 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb)

#### 1. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L4-L19` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/156.js#L4) · [Before (L4-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/156.js#L4-L19)

```diff
-   8053: (II, JI) => {
-     JI.c = function(II, JI) {
-       if (II && JI) {
-         var iI = Array.isArray(JI) ? JI : JI.split(","),
-           pI = II.name || "",
-           rI = (II.type || "").toLowerCase(),
-           mI = rI.replace(/\/.*$/, "");
-         return iI.some((function(II) {
-           var JI = II.trim().toLowerCase();
-           return "." === JI.charAt(0) ? pI.toLowerCase().endsWith(JI) : JI.endsWith("/*") ? mI === JI.replace(/\/.*$/, "") : rI === JI
-         }))
-       }
-       return !0
-     }
-   },
-   8028: (II, JI, iI) => {
+   38419: (OO, DO, MO) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L23-L25` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/156.js#L8-L12) · [Before (L23-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/156.js#L23-L25)

```diff
-     var pI = iI(66),
-       rI = iI(8036),
-       mI = iI.n(rI);
+     var TO = MO(1348),
+       SO = MO.n(TO),
+       HO = MO(63),
+       IO = MO(7035),
+       uO = MO(1386);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L27-L52` → after: `L14-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L14-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/156.js#L14-L29) · [Before (L27-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/156.js#L27-L52)

```diff
-     function EI(II, JI, iI, pI) {
-       return new(iI || (iI = Promise))((function(rI, mI) {
-         function EI(II) {
-           try {
-             wI(pI.next(II))
-           } catch (JI) {
-             mI(JI)
-           }
-         }
- 
-         function gI(II) {
-           try {
-             wI(pI.throw(II))
-           } catch (JI) {
-             mI(JI)
-           }
- ... (10 more removed lines; see GitHub link above)
+     function kO(OO) {
+       let {
+         locked: DO,
+         children: MO
+       } = OO;
+       const TO = (0, HO.useRef)(null),
+         kO = (0, IO.e)(TO, "y");
+       return (0, uO.jsx)("div", {
+         ref: TO,
+         className: SO()("CreateCustomLobbyBody", {
+           CreateCustomLobbyBodyMoreAbove: kO.before,
+           CreateCustomLobbyBodyMoreBelow: kO.after
+         }),
+         "data-pad-ignore": DO || void 0,
+         children: MO
+       })
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L55-L63` → after: `L51-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L51-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/156.js#L51-L54) · [Before (L55-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/156.js#L55-L63)

```diff
-     function gI(II, JI) {
-       var iI, pI, rI, mI, EI = {
-         label: 0,
-         sent: function() {
-           if (1 & rI[0]) throw rI[1];
-           return rI[1]
-         },
-         trys: [],
-         ops: []
+     function xO(OO) {
+       const DO = {
+         requested: !1,
+         closed: !1
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L65-L148` → after: `L56-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L56-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/156.js#L56-L64) · [Before (L65-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/156.js#L65-L148)

```diff
-       return mI = {
-         next: gI(0),
-         throw: gI(1),
-         return: gI(2)
-       }, "function" === typeof Symbol && (mI[Symbol.iterator] = function() {
-         return this
-       }), mI;
- 
-       function gI(gI) {
-         return function(wI) {
-           return function(gI) {
-             if (iI) throw new TypeError("Generator is already executing.");
-             for (; mI && (mI = 0, gI[0] && (EI = 0)), EI;) try {
-               if (iI = 1, pI && (rI = 2 & gI[0] ? pI.return : gI[0] ? pI.throw || ((rI = pI.return) && rI.call(pI), 0) : pI.next) && !(rI = rI.call(pI, gI[1])).done) return rI;
-               switch (pI = 0, rI && (gI = [2 & gI[0], rI.value]), gI[0]) {
-                 case 0:
- ... (68 more removed lines; see GitHub link above)
+       uO.NotificationProvider.showCustomPopup({
+         body: MO => (0, PO.jsx)(XO, {
+           flow: DO,
+           close: MO,
+           ...OO
+         }),
+         middleScreenPopupClassName: "CreateCustomLobbyPopup",
+         onClose: () => {
+           DO.closed = !0, DO.requested || (0, EO.j)("none")
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L150-L157` → after: `L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/156.js#L66) · [Before (L150-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/156.js#L150-L157)

```diff
-       }
-       return EI
-     }
- 
-     function MI(II, JI, iI) {
-       if (iI || 2 === arguments.length)
-         for (var pI, rI = 0, mI = JI.length; rI < mI; rI++) !pI && rI in JI || (pI || (pI = Array.prototype.slice.call(JI, 0, rI)), pI[rI] = JI[rI]);
-       return II.concat(pI || Array.prototype.slice.call(JI))
+       })
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L244-L254` → after: `L69-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L69-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/156.js#L69-L95) · [Before (L244-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/156.js#L244-L254)

```diff
-     function xI(II, JI) {
-       var iI = function(II) {
-         var JI = II.name;
-         if (JI && -1 !== JI.lastIndexOf(".") && !II.type) {
-           var iI = JI.split(".").pop().toLowerCase(),
-             pI = uI.get(iI);
-           pI && Object.defineProperty(II, "type", {
-             value: pI,
-             writable: !1,
-             configurable: !1,
-             enumerable: !0
+     function XO(OO) {
+       let {
+         flow: DO,
+         close: MO,
+         onCreating: uO,
+         onCreated: xO,
+         onFailedClosed: XO,
+         join: pO
+       } = OO;
+       const {
+         t: wO
+       } = (0, IO.E)(), [CO, ZO] = (0, SO.useState)(TO.D), [KO, UO] = (0, SO.useState)(!1), [sO, AO] = (0, SO.useState)(""), RO = (0, gO.b)();
+       (0, SO.useEffect)((() => {
+         (0, EO.t)()
+       }), []);
+       const jO = OO => ({
+ ... (11 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L257-L387` → after: `L98-L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L98-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/156.js#L98-L155) · [Before (L257-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/156.js#L257-L387)

```diff
-         return II
-       }(II);
-       if ("string" !== typeof iI.path) {
-         var pI = II.webkitRelativePath;
-         Object.defineProperty(iI, "path", {
-           value: "string" === typeof JI ? JI : "string" === typeof pI && pI.length > 0 ? pI : II.name,
-           writable: !1,
-           configurable: !1,
-           enumerable: !0
-         })
-       }
-       return iI
-     }
-     var kI = [".DS_Store", "Thumbs.db"];
- 
-     function eI(II) {
- ... (115 more removed lines; see GitHub link above)
+       });
+       return (0, PO.jsxs)("div", {
+         className: "CreateCustomLobby",
+         children: [(0, PO.jsx)(LO.b, {
+           children: wO("homePage:myWorld")
+         }), (0, PO.jsx)(kO.d, {
+           locked: KO,
+           children: (0, PO.jsxs)("div", {
+             className: "CreateCustomLobbyFields",
+             children: [(0, PO.jsx)(zO.d, {
+               value: CO.defaultGamemode,
+               onChange: OO => {
+                 (0, TO.H)(OO) && OO !== CO.defaultGamemode && ((0, EO.m)({
+                   defaultGamemode: OO
+                 }), ZO({
+                   ...CO,
+ ... (42 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L389-L409` → after: `L157-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L157-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/156.js#L157-L164) · [Before (L389-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/156.js#L389-L409)

```diff
-             }))
-           }), (function(II) {
-             iI(II)
-           }))
-         }()
-       }))
-     }
- 
-     function cI(II) {
-       return EI(this, void 0, void 0, (function() {
-         return gI(this, (function(JI) {
-           return [2, new Promise((function(JI, iI) {
-             II.file((function(iI) {
-               var pI = xI(iI, II.fullPath);
-               JI(pI)
-             }), (function(II) {
- ... (5 more removed lines; see GitHub link above)
+             },
+             children: wO("general:play")
+           }), sO && (0, PO.jsx)("div", {
+             className: "CreateCustomLobbyError AnimFadeInScaleUp",
+             children: sO
+           })]
+         })]
+       })
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L411` → after: `L166-L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L166-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/156.js#L166-L177) · [Before (L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/156.js#L411)

```diff
-     var nI = iI(8053);
+   },
+   7870: (OO, DO, MO) => {
+     MO.d(DO, {
+       d: () => QO
+     });
+     var TO = MO(1348),
+       SO = MO.n(TO),
+       HO = MO(7078),
+       IO = MO(1489),
+       uO = MO(1564),
+       kO = MO(1386);
+     const aO = [...HO.p, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L414-L431` → after: `L180-L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L180-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/156.js#L180-L206) · [Before (L414-L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/156.js#L414-L431)

```diff
-       return function(II) {
-         if (Array.isArray(II)) return WI(II)
-       }(II) || function(II) {
-         if ("undefined" !== typeof Symbol && null != II[Symbol.iterator] || null != II["@@iterator"]) return Array.from(II)
-       }(II) || bI(II) || function() {
-         throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
-       }()
-     }
- 
-     function FI(II, JI) {
-       var iI = Object.keys(II);
-       if (Object.getOwnPropertySymbols) {
-         var pI = Object.getOwnPropertySymbols(II);
-         JI && (pI = pI.filter((function(JI) {
-           return Object.getOwnPropertyDescriptor(II, JI).enumerable
-         }))), iI.push.apply(iI, pI)
- ... (2 more removed lines; see GitHub link above)
+       const {
+         disabled: DO,
+         hideWrapper: MO
+       } = OO, {
+         t: TO
+       } = (0, IO.E)(), SO = (OO.advancedMode ? aO.map((DO => [DO, OO.callbacks[DO]])) : HO.p.map((DO => [DO, OO.callbacks[DO]]))).map((OO => {
+         let [MO, TO] = OO;
+         return (0, kO.jsx)(LO, {
+           plugin: MO,
+           callbacks: TO,
+           disabled: DO
+         }, MO)
+       }));
+       return MO ? (0, kO.jsx)("div", {
+         className: "PluginsGrid",
+         children: SO
+ ... (11 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L435-L492` → after: `L210-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L210-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/156.js#L210-L251) · [Before (L435-L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/156.js#L435-L492)

```diff
-       for (var JI = 1; JI < arguments.length; JI++) {
-         var iI = null != arguments[JI] ? arguments[JI] : {};
-         JI % 2 ? FI(Object(iI), !0).forEach((function(JI) {
-           AI(II, JI, iI[JI])
-         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(II, Object.getOwnPropertyDescriptors(iI)) : FI(Object(iI)).forEach((function(JI) {
-           Object.defineProperty(II, JI, Object.getOwnPropertyDescriptor(iI, JI))
-         }))
-       }
-       return II
-     }
- 
-     function AI(II, JI, iI) {
-       return JI in II ? Object.defineProperty(II, JI, {
-         value: iI,
-         enumerable: !0,
-         configurable: !0,
- ... (42 more removed lines; see GitHub link above)
+       let {
+         plugin: DO,
+         callbacks: {
+           isEnabled: MO,
+           eZ: TO
+         },
+         disabled: HO
+       } = OO;
+       const {
+         t: aO
+       } = (0, IO.E)(), QO = MO();
+       return (0, kO.jsxs)(uO.b, {
+         level: 2,
+         className: SO()("PluginCard", {
+           PluginCardEnabled: QO,
+           PluginCardDisabledForm: HO
+ ... (26 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L494-L516` → after: `L253-L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L253-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/156.js#L253-L260) · [Before (L494-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/156.js#L494-L516)

```diff
-     var GI = "file-invalid-type",
-       jI = "file-too-large",
-       oI = "file-too-small",
-       fI = "too-many-files",
-       sI = function(II) {
-         II = Array.isArray(II) && 1 === II.length ? II[0] : II;
-         var JI = Array.isArray(II) ? "one of ".concat(II.join(", ")) : II;
-         return {
-           code: GI,
-           message: "File type must be ".concat(JI)
-         }
-       },
-       tI = function(II) {
-         return {
-           code: jI,
-           message: "File is larger than ".concat(II, " ").concat(1 === II ? "byte" : "bytes")
- ... (7 more removed lines; see GitHub link above)
+     const gO = {
+         fallDamage: "classic:enableFallDamage",
+         tpRequests: "classic:enableTpRequests",
+         spawnProtection: "classic:enableSpawnProtection",
+         spawnReset: "classic:enableSpawnReset",
+         smpMarketplace: "classic:enableSmpMarketplace",
+         survivalGuns: "classic:enableSurvivalGuns",
+         dayNight: "classic:enableDayNight"
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L519-L563` → after: `L263-L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L263-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/156.js#L263-L269) · [Before (L519-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/156.js#L519-L563)

```diff
-         code: fI,
-         message: "Too many files"
-       };
- 
-     function dI(II, JI) {
-       var iI = "application/x-moz-file" === II.type || (0, nI.c)(II, JI);
-       return [iI, iI ? null : sI(JI)]
-     }
- 
-     function aI(II, JI, iI) {
-       if (OI(II.size))
-         if (OI(JI) && OI(iI)) {
-           if (II.size > iI) return [!1, tI(iI)];
-           if (II.size < JI) return [!1, SI(JI)]
-         } else {
-           if (OI(JI) && II.size < JI) return [!1, SI(JI)];
- ... (29 more removed lines; see GitHub link above)
+         fallDamage: "classic:enableFallDamageDescription",
+         tpRequests: "classic:enableTpRequestsDescription",
+         spawnProtection: "classic:enableSpawnProtectionDescription",
+         spawnReset: "classic:enableSpawnResetDescription",
+         smpMarketplace: "classic:enableSmpMarketplaceDescription",
+         survivalGuns: "classic:enableSurvivalGunsDescription",
+         dayNight: "classic:enableDayNightDescription"
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L565-L577` → after: `L271-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L271-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/156.js#L271-L283) · [Before (L565-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/156.js#L565-L577)

```diff
-     }
- 
-     function lI(II) {
-       return "audio/*" === II || "video/*" === II || "image/*" === II || "text/*" === II || /\w+\/[-+.\w]+/g.test(II)
-     }
- 
-     function vI(II) {
-       return /^.*\.[\w]+$/.test(II)
-     }
-     var zI = ["children"],
-       BI = ["open"],
-       IJ = ["refKey", "role", "onKeyDown", "onFocus", "onBlur", "onClick", "onDragEnter", "onDragOver", "onDragLeave", "onDrop"],
-       JJ = ["refKey", "onChange", "onClick"];
+   },
+   38410: (OO, DO, MO) => {
+     MO.d(DO, {
+       d: () => QO,
+       g: () => LO
+     });
+     var TO = MO(1564),
+       SO = (MO(63), MO(1348)),
+       HO = MO.n(SO),
+       IO = MO(7078),
+       uO = MO(383),
+       kO = MO(1489),
+       aO = MO(1386);
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L580-L637` → after: `L286-L320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L286-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/156.js#L286-L320) · [Before (L580-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/156.js#L580-L637)

```diff
-       return function(II) {
-         if (Array.isArray(II)) return mJ(II)
-       }(II) || function(II) {
-         if ("undefined" !== typeof Symbol && null != II[Symbol.iterator] || null != II["@@iterator"]) return Array.from(II)
-       }(II) || rJ(II) || function() {
-         throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
-       }()
-     }
- 
-     function pJ(II, JI) {
-       return function(II) {
-         if (Array.isArray(II)) return II
-       }(II) || function(II, JI) {
-         var iI = null == II ? null : "undefined" !== typeof Symbol && II[Symbol.iterator] || II["@@iterator"];
-         if (null == iI) return;
-         var pI, rI, mI = [],
- ... (42 more removed lines; see GitHub link above)
+       let {
+         value: DO,
+         onChange: MO,
+         showAll: SO,
+         disabled: QO = !1
+       } = OO;
+       const {
+         t: LO
+       } = (0, kO.E)();
+       return (0, aO.jsxs)("div", {
+         className: HO()("BloxdForm GamemodeForm", {
+           BasicOptions: !SO
+         }),
+         children: [(0, aO.jsx)("div", {
+           className: "SectionTitle",
+           children: LO("classic:defaultGamemode")
+ ... (19 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L641-L653` → after: `L324-L325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L324-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/156.js#L324-L325) · [Before (L641-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/156.js#L641-L653)

```diff
-       for (var JI = 1; JI < arguments.length; JI++) {
-         var iI = null != arguments[JI] ? arguments[JI] : {};
-         JI % 2 ? EJ(Object(iI), !0).forEach((function(JI) {
-           wJ(II, JI, iI[JI])
-         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(II, Object.getOwnPropertyDescriptors(iI)) : EJ(Object(iI)).forEach((function(JI) {
-           Object.defineProperty(II, JI, Object.getOwnPropertyDescriptor(iI, JI))
-         }))
-       }
-       return II
-     }
- 
-     function wJ(II, JI, iI) {
-       return JI in II ? Object.defineProperty(II, JI, {
+       let {
+         mapTypes: DO,
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L655-L1075` → after: `L327-L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L327-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/156.js#L327-L359) · [Before (L655-L1075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/156.js#L655-L1075)

```diff
-         enumerable: !0,
-         configurable: !0,
-         writable: !0
-       }) : II[JI] = iI, II
-     }
- 
-     function MJ(II, JI) {
-       if (null == II) return {};
-       var iI, pI, rI = function(II, JI) {
-         if (null == II) return {};
-         var iI, pI, rI = {},
-           mI = Object.keys(II);
-         for (pI = 0; pI < mI.length; pI++) iI = mI[pI], JI.indexOf(iI) >= 0 || (rI[iI] = II[iI]);
-         return rI
-       }(II, JI);
-       if (Object.getOwnPropertySymbols) {
- ... (405 more removed lines; see GitHub link above)
+         onChange: SO,
+         showAll: QO,
+         disabled: LO = !1,
+         children: gO
+       } = OO;
+       const {
+         t: zO
+       } = (0, kO.E)();
+       return (0, aO.jsxs)("div", {
+         className: HO()("BloxdForm MapTypeForm", {
+           BasicOptions: !QO
+         }),
+         children: [(0, aO.jsx)("div", {
+           className: "SectionTitle",
+           children: zO("customLobby:mapType")
+         }), (0, aO.jsx)(TO.b, {
+ ... (17 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L1078-L1116` → after: `L362-L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L362-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/156.js#L362-L364) · [Before (L1078-L1116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/156.js#L1078-L1116)

```diff
- 
-     function PJ(II, JI) {
-       switch (JI.type) {
-         case "focus":
-           return gJ(gJ({}, II), {}, {
-             rC: !0
-           });
-         case "blur":
-           return gJ(gJ({}, II), {}, {
-             rC: !1
-           });
-         case "openDialog":
-           return gJ(gJ({}, kJ), {}, {
-             isFileDialogActive: !0
-           });
-         case "closeDialog":
- ... (23 more removed lines; see GitHub link above)
+   },
+   7866: () => {},
+   38400: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/157.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/157.js` (28 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94)

#### 1. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L5-L19633` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/157.js#L4) · [Before (L5-L19633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/157.js#L5-L19633)

```diff
-   9327: function(II, JI, iI) {
-     var pI;
-     ! function() {
-       var rI, mI = 1e9,
-         EI = {
-           precision: 20,
-           rounding: 4,
-           toExpNeg: -7,
-           toExpPos: 21,
-           LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
-         },
-         gI = !0,
-         wI = "[DecimalError] ",
-         MI = wI + "Invalid argument: ",
-         uI = wI + "Exponent out of range: ",
-         xI = Math.floor,
- ... (19613 more removed lines; see GitHub link above)
+   38419: (OO, DO, MO) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L19635-L19644` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/157.js#L6) · [Before (L19635-L19644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/157.js#L19635-L19644)

```diff
-       c: () => GI,
-       d: () => FI,
-       e: () => NI,
-       g: () => yI,
-       h: () => sI,
-       k: () => WI,
-       m: () => jI,
-       o: () => tI,
-       q: () => fI,
-       t: () => AI
+       d: () => kO
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L19646-L19648` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/157.js#L8) · [Before (L19646-L19648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/157.js#L19646-L19648)

```diff
-     var pI = iI(8229),
-       rI = iI.n(pI),
-       mI = iI(8490),
+     var TO = MO(1348),
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L19650-L19680` → after: `L10-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L10-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/157.js#L10-L12) · [Before (L19650-L19680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/157.js#L19650-L19680)

```diff
-       gI = iI(8210),
-       wI = iI.n(gI),
-       MI = iI(8315),
-       uI = iI.n(MI),
-       xI = iI(8135),
-       kI = iI.n(xI),
-       eI = iI(66),
-       PI = iI(8507),
-       DI = iI(8201),
-       LI = iI(8519),
-       XI = iI(8525),
-       HI = ["children"],
-       qI = ["children"];
- 
-     function hI(II, JI) {
-       if (null == II) return {};
- ... (15 more removed lines; see GitHub link above)
+       HO = MO(63),
+       IO = MO(7035),
+       uO = MO(1386);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L19683-L19687` → after: `L15-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L15-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/157.js#L15-L29) · [Before (L19683-L19687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/157.js#L19683-L19687)

```diff
-       return ZI = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(II) {
-         return typeof II
-       } : function(II) {
-         return II && "function" == typeof Symbol && II.constructor === Symbol && II !== Symbol.prototype ? "symbol" : typeof II
-       }, ZI(II)
+       let {
+         locked: DO,
+         children: MO
+       } = OO;
+       const TO = (0, HO.useRef)(null),
+         kO = (0, IO.e)(TO, "y");
+       return (0, uO.jsx)("div", {
+         ref: TO,
+         className: SO()("CreateCustomLobbyBody", {
+           CreateCustomLobbyBodyMoreAbove: kO.before,
+           CreateCustomLobbyBodyMoreBelow: kO.after
+         }),
+         "data-pad-ignore": DO || void 0,
+         children: MO
+       })
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L19689-L19715` → after: `L31-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L31-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/157.js#L31-L56) · [Before (L19689-L19715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/157.js#L19689-L19715)

```diff
-     var KI = {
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
- ... (11 more removed lines; see GitHub link above)
+   },
+   41731: (OO, DO, MO) => {
+     MO.r(DO), MO.d(DO, {
+       showFirstWorldSetupPopup: () => XO
+     });
+     MO(7866), MO(38400);
+     var TO = MO(7078),
+       SO = MO(63),
+       HO = MO(3053),
+       IO = MO(1489),
+       uO = MO(1804),
+       kO = MO(38419),
+       aO = MO(1844),
+       QO = MO(7870),
+       LO = MO(1940),
+       gO = MO(1602),
+ ... (10 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L19717-L19783` → after: `L58-L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L58-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/157.js#L58-L73) · [Before (L19717-L19783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/157.js#L19717-L19783)

```diff
- 
-     function FI(II, JI) {
-       var iI = [],
-         pI = [];
-       return pI = Array.isArray(JI) ? JI.map((function(II) {
-         return yI(II)
-       })) : [yI(JI)], CI(II).forEach((function(II) {
-         var JI = rI()(II, "type.displayName") || rI()(II, "type.name"); - 1 !== pI.indexOf(JI) && iI.push(II)
-       })), iI
-     }
- 
-     function NI(II, JI) {
-       var iI = FI(II, JI);
-       return iI && iI[0]
-     }
-     var AI = function(II) {
- ... (51 more removed lines; see GitHub link above)
+       uO.NotificationProvider.showCustomPopup({
+         body: MO => (0, xO.jsx)(pO, {
+           flow: DO,
+           close: MO,
+           ...OO
+         }),
+         middleScreenPopupClassName: "CreateCustomLobbyPopup",
+         ignoreBackgroundPress: !0,
+         onExitButton: () => {
+           DO.requestClose("x")
+         },
+         dismiss: () => {
+           DO.requestClose("back")
+         },
+         onClose: () => {
+           DO.closed = !0, DO.requested || (0, PO.j)("none")
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L19785-L19848` → after: `L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/157.js#L75) · [Before (L19785-L19848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/157.js#L19785-L19848)

```diff
-         return !1
-       },
-       fI = function(II, JI) {
-         var iI = [],
-           pI = {};
-         return CI(II).forEach((function(II, rI) {
-           if (bI(II)) iI.push(II);
-           else if (II) {
-             var mI = yI(II.type),
-               EI = JI[mI] || {},
-               gI = EI.handler,
-               wI = EI.once;
-             if (gI && (!wI || !pI[mI])) {
-               var MI = gI(II, mI, rI);
-               iI.push(MI), pI[mI] = !0
-             }
- ... (48 more removed lines; see GitHub link above)
+       })
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L19852-L19901` → after: `L79-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L79-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/157.js#L79-L106) · [Before (L19852-L19901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/157.js#L19852-L19901)

```diff
-       for (var JI = 1; JI < arguments.length; JI++) {
-         var iI = null != arguments[JI] ? arguments[JI] : {};
-         JI % 2 ? gI(Object(iI), !0).forEach((function(JI) {
-           MI(II, JI, iI[JI])
-         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(II, Object.getOwnPropertyDescriptors(iI)) : gI(Object(iI)).forEach((function(JI) {
-           Object.defineProperty(II, JI, Object.getOwnPropertyDescriptor(iI, JI))
-         }))
-       }
-       return II
-     }
- 
-     function MI(II, JI, iI) {
-       return (JI = function(II) {
-         var JI = function(II, JI) {
-           if ("object" != EI(II) || !II) return II;
-           var iI = II[Symbol.toPrimitive];
- ... (34 more removed lines; see GitHub link above)
+       let {
+         flow: DO,
+         close: MO,
+         onCreating: uO,
+         onCreated: XO,
+         onFailedClosed: pO,
+         join: wO
+       } = OO;
+       const {
+         t: CO
+       } = (0, IO.E)(), [ZO, KO] = (0, SO.useState)(TO.D), [UO, sO] = (0, SO.useState)(!1), [AO, RO] = (0, SO.useState)(!1), [jO, eO] = (0, SO.useState)(""), yO = (0, SO.useRef)(performance.now()), iO = (0, zO.b)();
+       (0, SO.useEffect)((() => {
+         (0, PO.t)()
+       }), []);
+       const YO = () => (performance.now() - yO.current) / 1e3,
+         WO = OO => ({
+ ... (12 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L19903-L19917` → after: `L108-L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L108-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/157.js#L108-L122) · [Before (L19903-L19917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/157.js#L19903-L19917)

```diff
-         })))
-       }), []) : (iI || []).map((function(II) {
-         var JI = II.item,
-           iI = JI.type.defaultProps,
-           pI = void 0 !== iI ? wI(wI({}, iI), JI.props) : {},
-           mI = pI.dataKey,
-           EI = pI.name,
-           gI = pI.legendType;
-         return {
-           inactive: pI.hide,
-           dataKey: mI,
-           type: kI.iconType || gI || "square",
-           color: (0, rI.V)(JI),
-           value: EI || mI,
-           payload: pI
+         }),
+         fO = OO => {
+           (0, PO.g)(OO, YO()), DO.requested = !0, RO(!0), uO(!0), eO(""), (0, PO.q)(ZO), HO.e.createPersonalWorld(ZO).then((OO => {
+             uO(!1);
+             const TO = XO(OO);
+             !DO.closed && iO.current ? (MO(), wO(OO)) : TO || (0, PO.j)("LL")
+           }), (OO => {
+             if (console.error("Failed to create personal world:", OO), uO(!1), DO.requested = !1, DO.closed || !iO.current) return (0, PO.j)("none"), void pO(OO);
+             eO(OO.message), RO(!1)
+           }))
+         };
+       (0, SO.useLayoutEffect)((() => {
+         DO.requestClose = OO => {
+           if (DO.requested || jO) return (0, PO.g)(OO, YO()), void MO();
+           fO(OO)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L19919-L19921` → after: `L124-L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L124-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/157.js#L124-L197) · [Before (L19919-L19921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/157.js#L19919-L19921)

```diff
-       })), wI(wI(wI({}, kI), pI.b.getWithHeight(MI, EI)), {}, {
-         payload: uI,
-         item: MI
+       }));
+       const NO = (0, PO.e)(ZO, CO);
+       return (0, xO.jsxs)("div", {
+         className: "CreateCustomLobby FirstWorldSetup",
+         children: [(0, xO.jsx)(gO.b, {
+           children: CO("homePage:myWorld")
+         }), (0, xO.jsxs)("div", {
+           className: "FirstWorldSetupLead",
+           children: [(0, xO.jsx)("div", {
+             className: "FirstWorldSetupSummary",
+             children: NO
+           }), (0, xO.jsx)(LO.m, {
+             className: "FirstWorldSetupPlay",
+             padDefaultFocus: !0,
+             loading: AO,
+             onClick: () => {
+ ... (58 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L19925` → after: `L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/157.js#L201) · [Before (L19925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/157.js#L19925)

```diff
-   9085: (II, JI, iI) => {
+   7870: (OO, DO, MO) => {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L19927` → after: `L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/157.js#L203) · [Before (L19927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/157.js#L19927)

```diff
-       e: () => gI
+       d: () => QO
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L19929` → after: `L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/157.js#L205) · [Before (L19929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/157.js#L19929)

```diff
-     var pI = iI(9088),
+     var TO = MO(1348),
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L19931-L20003` → after: `L207-L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L207-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/157.js#L207-L211) · [Before (L19931-L20003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/157.js#L19931-L20003)

```diff
-       mI = iI(8315),
-       EI = iI.n(mI);
- 
-     function gI(II, JI, iI) {
-       return !0 === JI ? rI()(II, iI) : EI()(JI) ? rI()(II, JI) : II
-     }
-   },
-   8525: (II, JI, iI) => {
-     iI.d(JI, {
-       c: () => uI,
-       e: () => MI,
-       g: () => gI,
-       j: () => xI,
-       k: () => kI
-     });
-     var pI = iI(66),
- ... (57 more removed lines; see GitHub link above)
+       HO = MO(7078),
+       IO = MO(1489),
+       uO = MO(1564),
+       kO = MO(1386);
+     const aO = [...HO.p, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L20006-L20118` → after: `L214-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L214-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/157.js#L214-L240) · [Before (L20006-L20118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/157.js#L20006-L20118)

```diff
-       if ("object" === typeof II && null !== II) {
-         var JI = II.$$typeof;
-         switch (JI) {
-           case pI:
-             switch (II = II.type) {
-               case mI:
-               case gI:
-               case EI:
-               case kI:
-               case eI:
-                 return II;
-               default:
-                 switch (II = II && II.$$typeof) {
-                   case uI:
-                   case MI:
-                   case xI:
- ... (97 more removed lines; see GitHub link above)
+       const {
+         disabled: DO,
+         hideWrapper: MO
+       } = OO, {
+         t: TO
+       } = (0, IO.E)(), SO = (OO.advancedMode ? aO.map((DO => [DO, OO.callbacks[DO]])) : HO.p.map((DO => [DO, OO.callbacks[DO]]))).map((OO => {
+         let [MO, TO] = OO;
+         return (0, kO.jsx)(LO, {
+           plugin: MO,
+           callbacks: TO,
+           disabled: DO
+         }, MO)
+       }));
+       return MO ? (0, kO.jsx)("div", {
+         className: "PluginsGrid",
+         children: SO
+ ... (11 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L20122-L20143` → after: `L244-L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L244-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/157.js#L244-L285) · [Before (L20122-L20143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/157.js#L20122-L20143)

```diff
-       var JI = II.copy;
-       return II.padding = II.paddingOuter, delete II.paddingInner, delete II.paddingOuter, II.copy = function() {
-         return EI(JI())
-       }, II
-     }
- 
-     function gI() {
-       return EI(mI.apply(null, arguments).paddingInner(1))
-     }
-   },
-   9260: (II, JI, iI) => {
-     function pI(II, JI) {
-       switch (arguments.length) {
-         case 0:
-           break;
-         case 1:
- ... (6 more removed lines; see GitHub link above)
+       let {
+         plugin: DO,
+         callbacks: {
+           isEnabled: MO,
+           eZ: TO
+         },
+         disabled: HO
+       } = OO;
+       const {
+         t: aO
+       } = (0, IO.E)(), QO = MO();
+       return (0, kO.jsxs)(uO.b, {
+         level: 2,
+         className: SO()("PluginCard", {
+           PluginCardEnabled: QO,
+           PluginCardDisabledForm: HO
+ ... (26 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L20145-L20154` → after: `L287-L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L287-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/157.js#L287-L303) · [Before (L20145-L20154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/157.js#L20145-L20154)

```diff
- 
-     function rI(II, JI) {
-       switch (arguments.length) {
-         case 0:
-           break;
-         case 1:
-           "function" === typeof II ? this.interpolator(II) : this.range(II);
-           break;
-         default:
-           this.domain(II), "function" === typeof JI ? this.interpolator(JI) : this.range(JI)
+     const gO = {
+         fallDamage: "classic:enableFallDamage",
+         tpRequests: "classic:enableTpRequests",
+         spawnProtection: "classic:enableSpawnProtection",
+         spawnReset: "classic:enableSpawnReset",
+         smpMarketplace: "classic:enableSmpMarketplace",
+         survivalGuns: "classic:enableSurvivalGuns",
+         dayNight: "classic:enableDayNight"
+       },
+       zO = {
+         fallDamage: "classic:enableFallDamageDescription",
+         tpRequests: "classic:enableTpRequestsDescription",
+         spawnProtection: "classic:enableSpawnProtectionDescription",
+         spawnReset: "classic:enableSpawnResetDescription",
+         smpMarketplace: "classic:enableSmpMarketplaceDescription",
+         survivalGuns: "classic:enableSurvivalGunsDescription",
+ ... (1 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L20163` → after: `L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/157.js#L306) · [Before (L20163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/157.js#L20163)

```diff
-   9269: (II, JI, iI) => {
+   38410: (OO, DO, MO) => {
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L20165` → after: `L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/157.js#L308) · [Before (L20165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/157.js#L20165)

```diff
-       e: () => uI,
+       d: () => QO,
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L20168-L20203` → after: `L311-L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L311-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/157.js#L311-L317) · [Before (L20168-L20203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/157.js#L20168-L20203)

```diff
-     class pI extends Map {
-       constructor(II) {
-         let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : gI;
-         if (super(), Object.defineProperties(this, {
-             _intern: {
-               value: new Map
-             },
-             _key: {
-               value: JI
-             }
-           }), null != II)
-           for (const [iI, pI] of II) this.set(iI, pI)
-       }
-       get(II) {
-         return super.get(rI(this, II))
-       }
- ... (20 more removed lines; see GitHub link above)
+     var TO = MO(1564),
+       SO = (MO(63), MO(1348)),
+       HO = MO.n(SO),
+       IO = MO(7078),
+       uO = MO(383),
+       kO = MO(1489),
+       aO = MO(1386);
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L20205` → after: `L319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/157.js#L319) · [Before (L20205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/157.js#L20205)

```diff
-     function mI(II, JI) {
+     function QO(OO) {
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L20207-L20208` → after: `L321-L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L321-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/157.js#L321-L324) · [Before (L20207-L20208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/157.js#L20207-L20208)

```diff
-         _intern: iI,
-         _key: pI
+         value: DO,
+         onChange: MO,
+         showAll: SO,
+         disabled: QO = !1
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L20210-L20211` → after: `L326-L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L326-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/157.js#L326-L354) · [Before (L20210-L20211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/157.js#L20210-L20211)

```diff
-       const rI = pI(JI);
-       return iI.has(rI) ? iI.get(rI) : (iI.set(rI, JI), JI)
+       const {
+         t: LO
+       } = (0, kO.E)();
+       return (0, aO.jsxs)("div", {
+         className: HO()("BloxdForm GamemodeForm", {
+           BasicOptions: !SO
+         }),
+         children: [(0, aO.jsx)("div", {
+           className: "SectionTitle",
+           children: LO("classic:defaultGamemode")
+         }), (0, aO.jsx)(TO.b, {
+           level: 2,
+           className: "SectionBody",
+           children: IO.M.map((OO => SO || (0, IO.H)(OO) ? (0, aO.jsx)("button", {
+             type: "button",
+             className: HO()("WorldGamemode", {
+ ... (13 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L20214` → after: `L357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/157.js#L357) · [Before (L20214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/157.js#L20214)

```diff
-     function EI(II, JI) {
+     function LO(OO) {
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L20216-L20217` → after: `L359-L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L359-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/157.js#L359-L364) · [Before (L20216-L20217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/157.js#L20216-L20217)

```diff
-         _intern: iI,
-         _key: pI
+         mapTypes: DO,
+         value: MO,
+         onChange: SO,
+         showAll: QO,
+         disabled: LO = !1,
+         children: gO
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L20219-L20372` → after: `L366-L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L366-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/157.js#L366-L394) · [Before (L20219-L20372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/157.js#L20219-L20372)

```diff
-       const rI = pI(JI);
-       return iI.has(rI) && (JI = iI.get(rI), iI.delete(rI)), JI
-     }
- 
-     function gI(II) {
-       return null !== II && "object" === typeof II ? II.valueOf() : II
-     }
-     var wI = iI(9260);
-     const MI = Symbol("implicit");
- 
-     function uI() {
-       var II = new pI,
-         JI = [],
-         iI = [],
-         rI = MI;
- 
- ... (138 more removed lines; see GitHub link above)
+       const {
+         t: zO
+       } = (0, kO.E)();
+       return (0, aO.jsxs)("div", {
+         className: HO()("BloxdForm MapTypeForm", {
+           BasicOptions: !QO
+         }),
+         children: [(0, aO.jsx)("div", {
+           className: "SectionTitle",
+           children: zO("customLobby:mapType")
+         }), (0, aO.jsx)(TO.b, {
+           level: 2,
+           className: "SectionBody",
+           children: DO.map((OO => QO || (0, IO.I)(OO) ? (0, aO.jsx)("button", {
+             type: "button",
+             className: HO()("MapType", {
+ ... (13 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L20376-L20391` → after: `L397-L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L397-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/157.js#L397-L398) · [Before (L20376-L20391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/157.js#L20376-L20391)

```diff
-   9057: (II, JI, iI) => {
-     iI.d(JI, {
-       d: () => mI
-     });
-     var pI = !0,
-       rI = "Invariant failed";
- 
-     function mI(II, JI) {
-       if (!II) {
-         if (pI) throw new Error(rI);
-         var iI = "function" === typeof JI ? JI() : JI,
-           mI = iI ? "".concat(rI, ": ").concat(iI) : rI;
-         throw new Error(mI)
-       }
-     }
-   }
+   7866: () => {},
+   38400: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/158.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/158.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961)

#### 1. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/158.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/158.js#L2)

```diff
- export const ids = [158, 730];
+ export const ids = [158];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L4-L5` → after: `L4-L1113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L4-L1113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/158.js#L4-L1113) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/158.js#L4-L5)

```diff
-   8038: (II, JI, iI) => {
-     var pI = iI(8047);
+   7926: (OO, DO) => {
+     DO.e = function(OO, DO) {
+       if (OO && DO) {
+         var MO = Array.isArray(DO) ? DO : DO.split(","),
+           TO = OO.name || "",
+           SO = (OO.type || "").toLowerCase(),
+           HO = SO.replace(/\/.*$/, "");
+         return MO.some((function(OO) {
+           var DO = OO.trim().toLowerCase();
+           return "." === DO.charAt(0) ? TO.toLowerCase().endsWith(DO) : DO.endsWith("/*") ? HO === DO.replace(/\/.*$/, "") : SO === DO
+         }))
+       }
+       return !0
+     }
+   },
+   7900: (OO, DO, MO) => {
+ ... (1094 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/159.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/159.js` (33 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131)

#### 1. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L4` → after: `L5-L19493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L5-L19493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/159.js#L5-L19493) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/159.js#L4)

```diff
-   9938: (II, JI, iI) => {
+   9177: function(OO, DO, MO) {
+     var TO;
+     ! function() {
+       var SO, HO = 1e9,
+         IO = {
+           precision: 20,
+           rounding: 4,
+           toExpNeg: -7,
+           toExpPos: 21,
+           LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
+         },
+         uO = !0,
+         kO = "[DecimalError] ",
+         aO = kO + "Invalid argument: ",
+         QO = kO + "Exponent out of range: ",
+         LO = Math.floor,
+ ... (19473 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L12-L15` → after: `L19501-L19554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R19501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L19501-L19554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/159.js#L19501-L19554) · [Before (L12-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/159.js#L12-L15)

```diff
-     Object.defineProperty(JI, "__esModule", {
-       value: !0
-     }), JI.default = void 0;
-     var rI = xI(iI(1427)),
+ 
+     function SO(OO, DO) {
+       var MO = Object.keys(OO);
+       if (Object.getOwnPropertySymbols) {
+         var TO = Object.getOwnPropertySymbols(OO);
+         DO && (TO = TO.filter((function(DO) {
+           return Object.getOwnPropertyDescriptor(OO, DO).enumerable
+         }))), MO.push.apply(MO, TO)
+       }
+       return MO
+     }
+ 
+     function HO(OO) {
+       for (var DO = 1; DO < arguments.length; DO++) {
+         var MO = null != arguments[DO] ? arguments[DO] : {};
+         DO % 2 ? SO(Object(MO), !0).forEach((function(DO) {
+ ... (38 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L17-L19` → after: `L19556-L19574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R19556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L19556-L19574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/159.js#L19556-L19574) · [Before (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/159.js#L17-L19)

```diff
-         if (!JI && II && II.__esModule) return II;
-         if (null === II || "object" !== pI(II) && "function" !== typeof II) return {
-           default: II
+         var MO = OO.x,
+           TO = OO.y,
+           SO = DO.cx,
+           HO = DO.cy,
+           IO = function(OO, DO) {
+             var MO = OO.x,
+               TO = OO.y,
+               SO = DO.x,
+               HO = DO.y;
+             return Math.sqrt(Math.pow(MO - SO, 2) + Math.pow(TO - HO, 2))
+           }({
+             x: MO,
+             y: TO
+           }, {
+             x: SO,
+             y: HO
+ ... (3 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L21-L24` → after: `L19576-L19668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R19576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L19576-L19668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/159.js#L19576-L19668) · [Before (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/159.js#L21-L24)

```diff
-         var iI = uI(JI);
-         if (iI && iI.has(II)) return iI.get(II);
-         var rI = {},
-           mI = Object.defineProperty && Object.getOwnPropertyDescriptor;
+         var uO = (MO - SO) / IO,
+           aO = Math.acos(uO);
+         return TO > HO && (aO = 2 * Math.PI - aO), {
+           radius: IO,
+           angle: kO(aO),
+           angleInRadian: aO
+         }
+       },
+       LO = function(OO, DO) {
+         var MO = DO.startAngle,
+           TO = DO.endAngle,
+           SO = Math.floor(MO / 360),
+           HO = Math.floor(TO / 360);
+         return OO + 360 * Math.min(SO, HO)
+       },
+       gO = function(OO, DO) {
+ ... (77 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L26-L35` → after: `L19670-L19680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R19670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L19670-L19680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/159.js#L19670-L19680) · [Before (L26-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/159.js#L26-L35)

```diff
-           if ("default" !== EI && Object.prototype.hasOwnProperty.call(II, EI)) {
-             var gI = mI ? Object.getOwnPropertyDescriptor(II, EI) : null;
-             gI && (gI.get || gI.set) ? Object.defineProperty(rI, EI, gI) : rI[EI] = II[EI]
-           } rI.default = II, iI && iI.set(II, rI);
-         return rI
-       }(iI(66)),
-       EI = xI(iI(8036)),
-       gI = xI(iI(9944)),
-       wI = iI(9949),
-       MI = iI(1453);
+           if (Object.prototype.hasOwnProperty.call(OO, TO)) {
+             if (DO.indexOf(TO) >= 0) continue;
+             MO[TO] = OO[TO]
+           } return MO
+       }(OO, DO);
+       if (Object.getOwnPropertySymbols) {
+         var HO = Object.getOwnPropertySymbols(OO);
+         for (TO = 0; TO < HO.length; TO++) MO = HO[TO], DO.indexOf(MO) >= 0 || Object.prototype.propertyIsEnumerable.call(OO, MO) && (SO[MO] = OO[MO])
+       }
+       return SO
+     }
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L38-L43` → after: `L19683-L19725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R19683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L19683-L19725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/159.js#L19683-L19725) · [Before (L38-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/159.js#L38-L43)

```diff
-       if ("function" !== typeof WeakMap) return null;
-       var JI = new WeakMap,
-         iI = new WeakMap;
-       return (uI = function(II) {
-         return II ? iI : JI
-       })(II)
+       return ZO = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(OO) {
+         return typeof OO
+       } : function(OO) {
+         return OO && "function" == typeof Symbol && OO.constructor === Symbol && OO !== Symbol.prototype ? "symbol" : typeof OO
+       }, ZO(OO)
+     }
+     var KO = {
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

#### 7. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L46-L48` → after: `L19728-L19809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R19728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L19728-L19809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/159.js#L19728-L19809) · [Before (L46-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/159.js#L46-L48)

```diff
-     function xI(II) {
-       return II && II.__esModule ? II : {
-         default: II
+     function eO(OO, DO) {
+       var MO = jO(OO, DO);
+       return MO && MO[0]
+     }
+     var yO = function(OO) {
+         if (!OO || !OO.props) return !1;
+         var DO = OO.props,
+           MO = DO.width,
+           TO = DO.height;
+         return !(!(0, PO.y)(MO) || MO <= 0 || !(0, PO.y)(TO) || TO <= 0)
+       },
+       iO = ["a", "altGlyph", "altGlyphDef", "altGlyphItem", "animate", "animateColor", "animateMotion", "animateTransform", "circle", "clipPath", "color-profile", "cursor", "defs", "desc", "ellipse", "feBlend", "feColormatrix", "feComponentTransfer", "feComposite", "feConvolveMat … [truncated]
+       YO = function(OO) {
+         return OO && OO.type && kO()(OO.type) && iO.indexOf(OO.type) >= 0
+       },
+       WO = function(OO) {
+ ... (66 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L53-L65` → after: `L19841-L19896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R19841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L19841-L19896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/159.js#L19841-L19896) · [Before (L53-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/159.js#L53-L65)

```diff
-       var iI = "undefined" !== typeof Symbol && II[Symbol.iterator] || II["@@iterator"];
-       if (!iI) {
-         if (Array.isArray(II) || (iI = function(II, JI) {
-             if (!II) return;
-             if ("string" === typeof II) return eI(II, JI);
-             var iI = Object.prototype.toString.call(II).slice(8, -1);
-             "Object" === iI && II.constructor && (iI = II.constructor.name);
-             if ("Map" === iI || "Set" === iI) return Array.from(II);
-             if ("Arguments" === iI || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(iI)) return eI(II, JI)
-           }(II)) || JI && II && "number" === typeof II.length) {
-           iI && (II = iI);
-           var pI = 0,
-             rI = function() {};
+       var MO = Object.keys(OO);
+       if (Object.getOwnPropertySymbols) {
+         var TO = Object.getOwnPropertySymbols(OO);
+         DO && (TO = TO.filter((function(DO) {
+           return Object.getOwnPropertyDescriptor(OO, DO).enumerable
+         }))), MO.push.apply(MO, TO)
+       }
+       return MO
+     }
+ 
+     function kO(OO) {
+       for (var DO = 1; DO < arguments.length; DO++) {
+         var MO = null != arguments[DO] ? arguments[DO] : {};
+         DO % 2 ? uO(Object(MO), !0).forEach((function(DO) {
+           aO(OO, DO, MO[DO])
+         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(OO, Object.getOwnPropertyDescriptors(MO)) : uO(Object(MO)).forEach((function(DO) {
+ ... (40 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L67-L79` → after: `L19898-L19901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R19898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L19898-L19901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/159.js#L19898-L19901) · [Before (L67-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/159.js#L67-L79)

```diff
-             s: rI,
-             n: function() {
-               return pI >= II.length ? {
-                 done: !0
-               } : {
-                 done: !1,
-                 value: II[pI++]
-               }
-             },
-             e: function(II) {
-               throw II
-             },
-             f: rI
+             type: aO.props.iconType || MO.props.legendType,
+             value: OO.name,
+             color: OO.fill,
+             payload: OO
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L82` → after: `L19919-L19986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R19919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L19919-L19986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/159.js#L19919-L19986) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/159.js#L82)

```diff
-         throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
+       })), kO(kO(kO({}, gO), TO.d.getWithHeight(aO, IO)), {}, {
+         payload: QO,
+         item: aO
+       })
+     }
+   },
+   8944: (OO, DO, MO) => {
+     MO.d(DO, {
+       c: () => uO
+     });
+     var TO = MO(8949),
+       SO = MO.n(TO),
+       HO = MO(8178),
+       IO = MO.n(HO);
+ 
+     function uO(OO, DO, MO) {
+ ... (52 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L84-L102` → after: `L19988-L20031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R19988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L19988-L20031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/159.js#L19988-L20031) · [Before (L84-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/159.js#L84-L102)

```diff
-       var mI, EI = !0,
-         gI = !1;
-       return {
-         s: function() {
-           iI = iI.call(II)
-         },
-         n: function() {
-           var II = iI.next();
-           return EI = II.done, II
-         },
-         e: function(II) {
-           gI = !0, mI = II
-         },
-         f: function() {
-           try {
-             EI || null == iI.return || iI.return()
- ... (3 more removed lines; see GitHub link above)
+   },
+   8364: (OO, DO) => {
+     var MO, TO = Symbol.for("react.element"),
+       SO = Symbol.for("react.portal"),
+       HO = Symbol.for("react.fragment"),
+       IO = Symbol.for("react.strict_mode"),
+       uO = Symbol.for("react.profiler"),
+       kO = Symbol.for("react.provider"),
+       aO = Symbol.for("react.context"),
+       QO = Symbol.for("react.server_context"),
+       LO = Symbol.for("react.forward_ref"),
+       gO = Symbol.for("react.suspense"),
+       zO = Symbol.for("react.suspense_list"),
+       EO = Symbol.for("react.memo"),
+       PO = Symbol.for("react.lazy"),
+       xO = Symbol.for("react.offscreen");
+ ... (28 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L107-L110` → after: `L20121-L20125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R20121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L20121-L20125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/159.js#L20121-L20125) · [Before (L107-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/159.js#L107-L110)

```diff
-     function eI(II, JI) {
-       (null == JI || JI > II.length) && (JI = II.length);
-       for (var iI = 0, pI = new Array(JI); iI < JI; iI++) pI[iI] = II[iI];
-       return pI
+     function IO(OO) {
+       var DO = OO.copy;
+       return OO.padding = OO.paddingOuter, delete OO.paddingInner, delete OO.paddingOuter, OO.copy = function() {
+         return IO(DO())
+       }, OO
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L114-L116` → after: `L20134-L20141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R20134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L20134-L20141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/159.js#L20134-L20141) · [Before (L114-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/159.js#L114-L116)

```diff
-       for (var iI = 0; iI < JI.length; iI++) {
-         var pI = JI[iI];
-         pI.enumerable = pI.enumerable || !1, pI.configurable = !0, "value" in pI && (pI.writable = !0), Object.defineProperty(II, pI.key, pI)
+       switch (arguments.length) {
+         case 0:
+           break;
+         case 1:
+           this.range(OO);
+           break;
+         default:
+           this.range(DO).domain(OO)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L121-L123` → after: `L20147-L20156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R20147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L20147-L20156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/159.js#L20147-L20156) · [Before (L121-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/159.js#L121-L123)

```diff
-       return DI = Object.setPrototypeOf || function(II, JI) {
-         return II.__proto__ = JI, II
-       }, DI(II, JI)
+       switch (arguments.length) {
+         case 0:
+           break;
+         case 1:
+           "function" === typeof OO ? this.interpolator(OO) : this.range(OO);
+           break;
+         default:
+           this.domain(OO), "function" === typeof DO ? this.interpolator(DO) : this.range(DO)
+       }
+       return this
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L125-L147` → after: `L20158-L20191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R20158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L20158-L20191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/159.js#L20158-L20191) · [Before (L125-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/159.js#L125-L147)

```diff
- 
-     function LI(II) {
-       var JI = function() {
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
-         var iI, rI = HI(II);
-         if (JI) {
-           var mI = HI(this).constructor;
- ... (7 more removed lines; see GitHub link above)
+     MO.d(DO, {
+       c: () => SO,
+       e: () => TO
+     })
+   },
+   9124: (OO, DO, MO) => {
+     MO.d(DO, {
+       b: () => QO,
+       f: () => aO
+     });
+     class TO extends Map {
+       constructor(OO) {
+         let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : uO;
+         if (super(), Object.defineProperties(this, {
+             _intern: {
+               value: new Map
+ ... (18 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L151-L153` → after: `L20196-L20202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R20196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L20196-L20202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/159.js#L20196-L20202) · [Before (L151-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/159.js#L151-L153)

```diff
-     function XI(II) {
-       if (void 0 === II) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
-       return II
+     function SO(OO, DO) {
+       let {
+         _intern: MO,
+         _key: TO
+       } = OO;
+       const SO = TO(DO);
+       return MO.has(SO) ? MO.get(SO) : DO
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L156-L159` → after: `L20205-L20211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R20205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L20205-L20211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/159.js#L20205-L20211) · [Before (L156-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/159.js#L156-L159)

```diff
-     function HI(II) {
-       return HI = Object.setPrototypeOf ? Object.getPrototypeOf : function(II) {
-         return II.__proto__ || Object.getPrototypeOf(II)
-       }, HI(II)
+     function HO(OO, DO) {
+       let {
+         _intern: MO,
+         _key: TO
+       } = OO;
+       const SO = TO(DO);
+       return MO.has(SO) ? MO.get(SO) : (MO.set(SO, DO), DO)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L162-L168` → after: `L20214-L20220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R20214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L20214-L20220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/159.js#L20214-L20220) · [Before (L162-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/159.js#L162-L168)

```diff
-     function qI(II, JI, iI) {
-       return JI in II ? Object.defineProperty(II, JI, {
-         value: iI,
-         enumerable: !0,
-         configurable: !0,
-         writable: !0
-       }) : II[JI] = iI, II
+     function IO(OO, DO) {
+       let {
+         _intern: MO,
+         _key: TO
+       } = OO;
+       const SO = TO(DO);
+       return MO.has(SO) && (DO = MO.get(SO), MO.delete(SO)), DO
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L202-L465` → after: `L20223-L20224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R20223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L20223-L20224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/159.js#L20223-L20224) · [Before (L202-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/159.js#L202-L465)

```diff
-         function EI(II, JI) {
-           var iI;
-           return function(II, JI) {
-             if (!(II instanceof JI)) throw new TypeError("Cannot call a class as a function")
-           }(this, EI), qI(XI(iI = mI.call(this, II, JI)), "handleFormat", (function(II) {
-             var JI = iI.props.format;
-             return JI ? JI(II) : II
-           })), qI(XI(iI), "handleUpdate", (function() {
-             if (iI.slider) {
-               var II = iI.props.orientation,
-                 JI = (0, wI.capitalize)(hI.orientation[II].dimension),
-                 pI = iI.slider["offset".concat(JI)],
-                 rI = iI.handle["offset".concat(JI)];
-               iI.setState({
-                 limit: pI - rI,
-                 grab: rI / 2
- ... (248 more removed lines; see GitHub link above)
+     function uO(OO) {
+       return null !== OO && "object" === typeof OO ? OO.valueOf() : OO
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L467-L469` → after: `L20226-L20227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R20226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L20226-L20227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/159.js#L20226-L20227) · [Before (L467-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/159.js#L467-L469)

```diff
-   },
-   8038: (II, JI, iI) => {
-     var pI = iI(8047);
+     var kO = MO(9116);
+     const aO = Symbol("implicit");
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L471` → after: `L20229-L20233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R20229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L20229-L20233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/159.js#L20229-L20233) · [Before (L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/159.js#L471)

```diff
-     function rI() {}
+     function QO() {
+       var OO = new TO,
+         DO = [],
+         MO = [],
+         SO = aO;
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L473-L478` → after: `L20235-L20239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R20235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L20235-L20239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/159.js#L20235-L20239) · [Before (L473-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/159.js#L473-L478)

```diff
-     function mI() {}
-     mI.resetWarningCache = rI, II.exports = function() {
-       function II(II, JI, iI, rI, mI, EI) {
-         if (EI !== pI) {
-           var gI = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
-           throw gI.name = "Invariant Violation", gI
+       function HO(TO) {
+         let HO = OO.get(TO);
+         if (void 0 === HO) {
+           if (SO !== aO) return SO;
+           OO.set(TO, HO = DO.push(TO) - 1)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L481-L482` → after: `L20243-L20246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R20243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L20243-L20246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/159.js#L20243-L20246) · [Before (L481-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/159.js#L481-L482)

```diff
- 
-       function JI() {
+       return HO.domain = function(MO) {
+         if (!arguments.length) return DO.slice();
+         DO = [], OO = new TO;
+         for (const TO of MO) OO.has(TO) || OO.set(TO, DO.push(TO) - 1);
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L484-L509` → after: `L20248-L20254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R20248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L20248-L20254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/159.js#L20248-L20254) · [Before (L484-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/159.js#L484-L509)

```diff
-       }
-       II.isRequired = II;
-       var iI = {
-         array: II,
-         bigint: II,
-         bool: II,
-         func: II,
-         number: II,
-         object: II,
-         string: II,
-         symbol: II,
-         any: II,
-         arrayOf: JI,
-         element: II,
-         elementType: II,
-         instanceOf: JI,
- ... (10 more removed lines; see GitHub link above)
+       }, HO.range = function(OO) {
+         return arguments.length ? (MO = Array.from(OO), HO) : MO.slice()
+       }, HO.unknown = function(OO) {
+         return arguments.length ? (SO = OO, HO) : SO
+       }, HO.copy = function() {
+         return QO(DO, MO).unknown(SO)
+       }, kO.e.apply(HO, arguments), HO
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L512-L520` → after: `L20257-L20259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R20257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L20257-L20259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/159.js#L20257-L20259) · [Before (L512-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/159.js#L512-L520)

```diff
-   8036: (II, JI, iI) => {
-     II.exports = iI(8038)()
-   },
-   8047: II => {
-     II.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
-   },
-   9944: (II, JI, iI) => {
-     iI.r(JI), iI.d(JI, {
-       default: () => cI
+   9195: (OO, DO, MO) => {
+     MO.d(DO, {
+       c: () => TO
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L522-L649` → after: `L20261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R20261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L20261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/159.js#L20261) · [Before (L522-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/159.js#L522-L649)

```diff
-     var pI = function() {
-         if ("undefined" !== typeof Map) return Map;
- 
-         function II(II, JI) {
-           var iI = -1;
-           return II.some((function(II, pI) {
-             return II[0] === JI && (iI = pI, !0)
-           })), iI
-         }
-         return function() {
-           function JI() {
-             this.__entries__ = []
-           }
-           return Object.defineProperty(JI.prototype, "size", {
-             get: function() {
-               return this.__entries__.length
- ... (112 more removed lines; see GitHub link above)
+     Array.prototype.slice;
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L652` → after: `L20264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R20264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L20264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/159.js#L20264) · [Before (L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/159.js#L652)

```diff
-       return parseFloat(II) || 0
+       return "object" === typeof OO && "length" in OO ? OO : Array.from(OO)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L654` → after: `L20266-L20267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R20266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L20266-L20267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/159.js#L20266-L20267) · [Before (L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/159.js#L654)

```diff
- 
+   },
+   9069: (OO, DO, MO) => {
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L656-L659` → after: `L20269-L20271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R20269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L20269-L20271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/159.js#L20269-L20271) · [Before (L656-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/159.js#L656-L659)

```diff
-       for (var JI = [], iI = 1; iI < arguments.length; iI++) JI[iI - 1] = arguments[iI];
-       return JI.reduce((function(JI, iI) {
-         return JI + eI(II["border-" + iI + "-width"])
-       }), 0)
+       return function() {
+         return OO
+       }
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L663-L671` → after: `L20287-L20299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R20287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L20287-L20299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/159.js#L20287-L20299) · [Before (L663-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/159.js#L663-L671)

```diff
-       var JI = II.clientWidth,
-         iI = II.clientHeight;
-       if (!JI && !iI) return kI;
-       var pI = xI(II).getComputedStyle(II),
-         rI = function(II) {
-           for (var JI = {}, iI = 0, pI = ["top", "right", "bottom", "left"]; iI < pI.length; iI++) {
-             var rI = pI[iI],
-               mI = II["padding-" + rI];
-             JI[rI] = eI(mI)
+       this._ += OO[0];
+       for (let DO = 1, MO = OO.length; DO < MO; ++DO) this._ += arguments[DO] + OO[DO]
+     }
+     class kO {
+       constructor(OO) {
+         this._x0 = this._y0 = this._x1 = this._y1 = null, this._ = "", this._append = null == OO ? uO : function(OO) {
+           let DO = Math.floor(OO);
+           if (!(DO >= 0)) throw new Error(`invalid digits: ${OO}`);
+           if (DO > 15) return uO;
+           const MO = 10 ** DO;
+           return function(OO) {
+             this._ += OO[0];
+             for (let DO = 1, TO = OO.length; DO < TO; ++DO) this._ += Math.round(arguments[DO] * MO) / MO + OO[DO]
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L673-L692` → after: `L20301-L20359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R20301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L20301-L20359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/159.js#L20301-L20359) · [Before (L673-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/159.js#L673-L692)

```diff
-           return JI
-         }(pI),
-         mI = rI.left + rI.right,
-         EI = rI.top + rI.bottom,
-         gI = eI(pI.width),
-         wI = eI(pI.height);
-       if ("border-box" === pI.boxSizing && (Math.round(gI + mI) !== JI && (gI -= PI(pI, "left", "right") + mI), Math.round(wI + EI) !== iI && (wI -= PI(pI, "top", "bottom") + EI)), ! function(II) {
-           return II === xI(II).document.documentElement
-         }(II)) {
-         var MI = Math.round(gI + mI) - JI,
-           uI = Math.round(wI + EI) - iI;
-         1 !== Math.abs(MI) && (gI -= MI), 1 !== Math.abs(uI) && (wI -= uI)
-       }
-       return HI(rI.left, rI.top, gI, wI)
-     }
-     var LI = "undefined" !== typeof SVGGraphicsElement ? function(II) {
- ... (4 more removed lines; see GitHub link above)
+         }(OO)
+       }
+       moveTo(OO, DO) {
+         this._append`M${this._x0=this._x1=+OO},${this._y0=this._y1=+DO}`
+       }
+       closePath() {
+         null !== this._x1 && (this._x1 = this._x0, this._y1 = this._y0, this._append`Z`)
+       }
+       lineTo(OO, DO) {
+         this._append`L${this._x1=+OO},${this._y1=+DO}`
+       }
+       quadraticCurveTo(OO, DO, MO, TO) {
+         this._append`Q${+OO},${+DO},${this._x1=+MO},${this._y1=+TO}`
+       }
+       bezierCurveTo(OO, DO, MO, TO, SO, HO) {
+         this._append`C${+OO},${+DO},${+MO},${+TO},${this._x1=+SO},${this._y1=+HO}`
+ ... (43 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L695-L698` → after: `L20362-L20372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R20362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L20362-L20372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/159.js#L20362-L20372) · [Before (L695-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/159.js#L695-L698)

```diff
-       return rI ? LI(II) ? function(II) {
-         var JI = II.getBBox();
-         return HI(0, 0, JI.width, JI.height)
-       }(II) : DI(II) : kI
+       let DO = 3;
+       return OO.digits = function(MO) {
+         if (!arguments.length) return DO;
+         if (null == MO) DO = null;
+         else {
+           const OO = Math.floor(MO);
+           if (!(OO >= 0)) throw new RangeError(`invalid digits: ${MO}`);
+           DO = OO
+         }
+         return OO
+       }, () => new kO(DO)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L701-L706` → after: `L20383-L20388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R20383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L20383-L20388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/159.js#L20383-L20388) · [Before (L701-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/159.js#L701-L706)

```diff
-     function HI(II, JI, iI, pI) {
-       return {
-         x: II,
-         y: JI,
-         width: iI,
-         height: pI
+     function HO(OO, DO) {
+       if (!OO) {
+         if (TO) throw new Error(SO);
+         var MO = "function" === typeof DO ? DO() : DO,
+           HO = MO ? "".concat(SO, ": ").concat(MO) : SO;
+         throw new Error(HO)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/160.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/160.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L3` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/160.js#L2) · [Before (L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/160.js#L3)

```diff
- export const ids = [160];
+ export const ids = [160, 727];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L5-L294` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/160.js#L4-L5) · [Before (L5-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/160.js#L5-L294)

```diff
-   41673: (II, JI) => {
-     var iI = "anchor",
-       pI = [9875],
-       rI = "f13d",
-       mI = "M288 64a32 32 0 1 0 0 64 32 32 0 1 0 0-64zM192 96c0-53 43-96 96-96s96 43 96 96c0 41.8-26.7 77.4-64 90.5l0 257.9c62.9-14.3 110.2-69.7 111.9-136.5l-16.1 14.1c-10 8.7-25.1 7.7-33.9-2.3s-7.7-25.1 2.3-33.9l64-56c9-7.9 22.6-7.9 31.6 0l64 56c10 8.7 11 23.9 2.3 33.9s-23.9 11- … [truncated]
-     JI.d = {
-       prefix: "fas",
-       iconName: iI,
-       icon: [576, 512, pI, rI, mI]
-     }, JI.f = JI.d
-   },
-   10254: (II, JI) => {
-     Object.defineProperty(JI, "__esModule", {
-       value: !0
-     });
-     var iI = "bolt",
- ... (274 more removed lines; see GitHub link above)
+   7911: (OO, DO, MO) => {
+     var TO = MO(7919);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L337-L338` → after: `L48-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L48-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/160.js#L48-L49) · [Before (L337-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/160.js#L337-L338)

```diff
-   8036: (II, JI, iI) => {
-     II.exports = iI(8038)()
+   7908: (OO, DO, MO) => {
+     OO.exports = MO(7911)()
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L340` → after: `L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/160.js#L51) · [Before (L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/160.js#L340)

```diff
-   8047: II => {
+   7919: OO => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L343-L345` → after: `L54-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L54-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/160.js#L54-L56) · [Before (L343-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/160.js#L343-L345)

```diff
-   42520: (II, JI, iI) => {
-     iI.d(JI, {
-       c: () => EI
+   10033: (OO, DO, MO) => {
+     MO.r(DO), MO.d(DO, {
+       default: () => QO
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L347-L364` → after: `L58-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L58-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/160.js#L58-L88) · [Before (L347-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/160.js#L347-L364)

```diff
-     var pI = iI(66);
-     const rI = pI.useLayoutEffect;
-     const mI = function(II) {
-       var JI = (0, pI.useRef)(II);
-       return rI((function() {
-         JI.current = II
-       })), JI
-     };
-     var EI = function(II) {
-       var JI = mI(II);
-       (0, pI.useEffect)((function() {
-         var II = function(II) {
-           var iI;
-           if (null != JI.current && (iI = JI.current(II)), II.defaultPrevented && (II.returnValue = ""), "string" === typeof iI) return II.returnValue = iI, iI
-         };
-         return window.addEventListener("beforeunload", II),
- ... (2 more removed lines; see GitHub link above)
+     var TO = MO(2005),
+       SO = MO(6557),
+       HO = MO(1489),
+       IO = MO(10039),
+       uO = MO(10015),
+       kO = MO(7815),
+       aO = MO(1386);
+ 
+     function QO() {
+       const {
+         t: OO
+       } = (0, HO.E)(), DO = (0, TO.useNavigatePreserveSearch)();
+       return (0, uO.b)(), (0, aO.jsxs)("div", {
+         className: "ShaderPackPublishPage AnimFadeIn",
+         children: [(0, aO.jsx)("div", {
+           className: "ShaderPackPublishBack",
+ ... (15 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L366` → after: `L90-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L90-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/160.js#L90-L91) · [Before (L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/160.js#L366)

```diff
-       }), [])
+         })]
+       })
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/161.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/161.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/161.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/161.js#L2)

```diff
- export const ids = [161, 162];
+ export const ids = [161];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L4-L7` → after: `L4-L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L4-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/161.js#L4-L446) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/161.js#L4-L7)

```diff
-   8059: (II, JI, iI) => {
-     iI.d(JI, {
-       d: () => EI,
-       g: () => mI
+   10133: (OO, DO, MO) => {
+     function TO(OO) {
+       return TO = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(OO) {
+         return typeof OO
+       } : function(OO) {
+         return OO && "function" == typeof Symbol && OO.constructor === Symbol && OO !== Symbol.prototype ? "symbol" : typeof OO
+       }, TO(OO)
+     }
+     Object.defineProperty(DO, "__esModule", {
+       value: !0
+     }), DO.default = void 0;
+     var SO = LO(MO(1348)),
+       HO = function(OO, DO) {
+         if (!DO && OO && OO.__esModule) return OO;
+         if (null === OO || "object" !== TO(OO) && "function" !== typeof OO) return {
+           default: OO
+ ... (427 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L9-L28` → after: `L448-L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L448-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/161.js#L448-L449) · [Before (L9-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/161.js#L9-L28)

```diff
-     var pI = iI(1574),
-       rI = iI(2066);
-     async function mI(II, JI) {
-       try {
-         return await rI.e.getGame(II, JI, !0)
-       } catch (iI) {
-         if ((0, rI.i)(iI)) throw iI;
-         return console.error("Failed to get game, asking again", iI), await rI.e.getGame(II, JI, !0)
-       }
-     }
-     async function EI(II) {
-       const JI = await fetch(`${pI.clientSideServerUrls.s3Url}/${II}`, {
-         headers: {
-           Accept: "application/json"
-         }
-       });
- ... (4 more removed lines; see GitHub link above)
+     var KO = ZO;
+     DO.default = KO
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L30-L36` → after: `L451-L520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L451-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/161.js#L451-L520) · [Before (L30-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/161.js#L30-L36)

```diff
-   12673: (II, JI, iI) => {
-     iI.d(JI, {
-       b: () => kI,
-       f: () => wI,
-       i: () => MI,
-       k: () => xI,
-       m: () => eI
+   10128: (OO, DO, MO) => {
+     var TO;
+     DO.e = void 0;
+     var SO = ((TO = MO(10133)) && TO.__esModule ? TO : {
+       default: TO
+     }).default;
+     DO.e = SO
+   },
+   10145: (OO, DO) => {
+     Object.defineProperty(DO, "__esModule", {
+       value: !0
+     }), DO.capitalize = function(OO) {
+       return OO.charAt(0).toUpperCase() + OO.substr(1)
+     }, DO.clamp = function(OO, DO, MO) {
+       return Math.min(Math.max(OO, DO), MO)
+     }
+ ... (54 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L38-L104` → after: `L522-L794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L522-L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/161.js#L522-L794) · [Before (L38-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/161.js#L38-L104)

```diff
-     var pI = iI(765),
-       rI = iI(1604),
-       mI = iI(2460);
-     const EI = 5e3;
- 
-     function gI(II) {
-       return II.code !== pI.n.REQUEST_TO_MATCHMAKING || !0 === II.debugResult.lJ ? null : void 0 !== II.debugResult.error ? (0, mI.f)(II.debugResult.error) ? "unreachable" : null : II.message === pI.p || II.message === pI.j ? "noServer" : null
-     }
- 
-     function wI(II, JI) {
-       return rI.c.errorWithCode(II, pI.n.REQUEST_TO_MATCHMAKING, {
-         severity: "low",
-         ...void 0 !== JI && Number.isFinite(JI) ? {
-           retryAfterMs: JI
-         } : {}
-       })
- ... (51 more removed lines; see GitHub link above)
+     var TO = function() {
+         if ("undefined" !== typeof Map) return Map;
+ 
+         function OO(OO, DO) {
+           var MO = -1;
+           return OO.some((function(OO, TO) {
+             return OO[0] === DO && (MO = TO, !0)
+           })), MO
+         }
+         return function() {
+           function DO() {
+             this.__entries__ = []
+           }
+           return Object.defineProperty(DO.prototype, "size", {
+             get: function() {
+               return this.__entries__.length
+ ... (257 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L106-L248` → after: `L796-L799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L796-L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/161.js#L796-L799) · [Before (L106-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/161.js#L106-L248)

```diff
-         if (!pI.result.isError()) return iI.placed(), pI;
-         const II = pI.result.asError(),
-           {
-             retryAfterMs: MI,
-             ...uI
-           } = II.debugResult,
-           xI = void 0 === MI ? gI(II) : null;
-         if (void 0 === MI && null === xI) return pI;
-         const kI = await iI.waitToAskAgain(null !== MI && void 0 !== MI ? MI : EI, null === xI ? null : null !== (wI = pI.askedAt) && void 0 !== wI ? wI : pI.at);
-         if ("left" === kI) return null;
-         if ("over" === kI) {
-           if (null !== xI && !mI) return pI;
-           return {
-             result: rI.c.errorWithCode(II.message, II.code, {
-               ...uI,
-               serverWaitEnded: !0
- ... (127 more removed lines; see GitHub link above)
+         return (DO = KO.get(this))[OO].apply(DO, arguments)
+       }
+     }));
+     const sO = "undefined" !== typeof HO.ResizeObserver ? HO.ResizeObserver : UO
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/162.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/162.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567)

#### 1. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L4` → after: `L5-L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L5-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/162.js#L5-L343) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/162.js#L4)

```diff
-   8059: (II, JI, iI) => {
+   41275: (OO, DO) => {
+     var MO = "anchor",
+       TO = [9875],
+       SO = "f13d",
+       HO = "M288 64a32 32 0 1 0 0 64 32 32 0 1 0 0-64zM192 96c0-53 43-96 96-96s96 43 96 96c0 41.8-26.7 77.4-64 90.5l0 257.9c62.9-14.3 110.2-69.7 111.9-136.5l-16.1 14.1c-10 8.7-25.1 7.7-33.9-2.3s-7.7-25.1 2.3-33.9l64-56c9-7.9 22.6-7.9 31.6 0l64 56c10 8.7 11 23.9 2.3 33.9s-23.9 11- … [truncated]
+     DO.d = {
+       prefix: "fas",
+       iconName: MO,
+       icon: [576, 512, TO, SO, HO]
+     }, DO.e = DO.d
+   },
+   10445: (OO, DO) => {
+     Object.defineProperty(DO, "__esModule", {
+       value: !0
+     });
+     var MO = "bolt",
+ ... (323 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L6-L7` → after: `L345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/162.js#L345) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/162.js#L6-L7)

```diff
-       d: () => EI,
-       g: () => mI
+       b: () => IO
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L9-L17` → after: `L347-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L347-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/162.js#L347-L366) · [Before (L9-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/162.js#L9-L17)

```diff
-     var pI = iI(1574),
-       rI = iI(2066);
-     async function mI(II, JI) {
-       try {
-         return await rI.e.getGame(II, JI, !0)
-       } catch (iI) {
-         if ((0, rI.i)(iI)) throw iI;
-         return console.error("Failed to get game, asking again", iI), await rI.e.getGame(II, JI, !0)
-       }
+     var TO = MO(63);
+     const SO = TO.useLayoutEffect;
+     const HO = function(OO) {
+       var DO = (0, TO.useRef)(OO);
+       return SO((function() {
+         DO.current = OO
+       })), DO
+     };
+     var IO = function(OO) {
+       var DO = HO(OO);
+       (0, TO.useEffect)((function() {
+         var OO = function(OO) {
+           var MO;
+           if (null != DO.current && (MO = DO.current(OO)), OO.defaultPrevented && (OO.returnValue = ""), "string" === typeof MO) return OO.returnValue = MO, MO
+         };
+         return window.addEventListener("beforeunload", OO),
+ ... (4 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L19-L41` → after: `L368-L482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L368-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/162.js#L368-L482) · [Before (L19-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/162.js#L19-L41)

```diff
-     async function EI(II) {
-       const JI = await fetch(`${pI.clientSideServerUrls.s3Url}/${II}`, {
-         headers: {
-           Accept: "application/json"
-         }
-       });
-       if (404 === JI.status || 403 === JI.status) return null;
-       if (!JI.ok) throw new Error(`Failed to download the texture pack (${JI.status})`);
-       return await JI.json()
-     }
-   },
-   44609: (II, JI, iI) => {
-     iI.r(JI), iI.d(JI, {
-       gamePackSource: () => rI
-     });
-     var pI = iI(8059);
- ... (7 more removed lines; see GitHub link above)
+   },
+   42036: OO => {
+     var DO, MO = "undefined" !== typeof window ? window.navigator.userAgent : "",
+       TO = /OS X/.test(MO),
+       SO = /Opera/.test(MO),
+       HO = !/like Gecko/.test(MO) && !SO,
+       IO = OO.exports = {
+         0: TO ? "<menu>" : "<UNK>",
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

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/163.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/163.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3)

#### 1. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/163.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/163.js#L2)

```diff
- export const ids = [163];
+ export const ids = [163, 164];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/163.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/163.js#L4)

```diff
-   8083: (II, JI, iI) => {
+   7928: (OO, DO, MO) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L6-L51` → after: `L6-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L6-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/163.js#L6-L52) · [Before (L6-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/163.js#L6-L51)

```diff
-       c: () => uI,
-       e: () => MI
-     });
-     var pI = iI(66),
-       rI = iI(2008),
-       mI = iI(1566),
-       EI = iI(114),
-       gI = iI(6138),
-       wI = iI(1453);
- 
-     function MI() {
-       return !(0, EI.isMobile)()
-     }
- 
-     function uI(II) {
-       let {
- ... (30 more removed lines; see GitHub link above)
+       e: () => IO,
+       i: () => HO
+     });
+     var TO = MO(1501),
+       SO = MO(1989);
+     async function HO(OO, DO) {
+       try {
+         return await SO.d.getGame(OO, DO, !0)
+       } catch (MO) {
+         if ((0, SO.f)(MO)) throw MO;
+         return console.error("Failed to get game, asking again", MO), await SO.d.getGame(OO, DO, !0)
+       }
+     }
+     async function IO(OO) {
+       const DO = await fetch(`${TO.clientSideServerUrls.s3Url}/${OO}`, {
+         headers: {
+ ... (31 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L54-L94` → after: `L55-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L55-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/163.js#L55-L92) · [Before (L54-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/163.js#L54-L94)

```diff
-   },
-   9848: (II, JI, iI) => {
-     iI.d(JI, {
-       d: () => gI,
-       f: () => wI
-     });
-     var pI = iI(1908),
-       rI = iI(8077),
-       mI = iI(1453);
-     const EI = {
-       strict: "shaderPack:variantStrict",
-       nonStrict: "shaderPack:variantNonStrict",
-       terrain: "shaderPack:variantTerrain",
-       liquid: "shaderPack:variantLiquid",
-       model: "shaderPack:variantModel",
-       sky: "shaderPack:variantSky"
- ... (25 more removed lines; see GitHub link above)
+ 
+     function aO(OO) {
+       return SO.d.errorWithCode(String(OO), TO.l.REQUEST_TO_MATCHMAKING, {
+         error: OO,
+         severity: "medium"
+       })
+     }
+     const QO = new WeakSet;
+ 
+     function LO(OO) {
+       QO.add(OO)
+     }
+     class gO {
+       constructor(OO, DO) {
+         this.joinSignal = OO, this.onWaiting = DO, this.deadline = null, this.transientDeadline = null, this.restartWaits = 0, this.transientWaits = 0, this.shownWaiting = !1, QO.has(OO) && (this.deadline = performance.now(), this.transientDeadline = this.deadline)
+       }
+ ... (22 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L96-L220` → after: `L94-L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L94-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/163.js#L94-L124) · [Before (L96-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/163.js#L96-L220)

```diff
-             })]
-           }, JI)
-         })), iI > 0 && (0, mI.jsx)("li", {
-           children: pI("shaderPack:moreErrors", {
-             count: String(iI)
-           })
-         })]
-       })
-     }
- 
-     function wI(II) {
-       let {
-         className: JI,
-         label: iI,
-         diagnostics: rI,
-         t: EI
- ... (109 more removed lines; see GitHub link above)
+             }))
+           }(MO, this.joinSignal) ? "again" : "left")
+       }
+       placed() {
+         this.shownWaiting && this.onWaiting(!1)
+       }
+     }
+     async function zO(OO, DO, MO) {
+       let TO = OO,
+         HO = !1;
+       for (;;) {
+         var kO;
+         if (!TO.result.isError()) return MO.placed(), TO;
+         const OO = TO.result.asError(),
+           {
+             retryAfterMs: aO,
+ ... (15 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L226-L279` → after: `L131-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L131-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/163.js#L131-L141) · [Before (L226-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/163.js#L226-L279)

```diff
-   8077: (II, JI, iI) => {
-     iI.d(JI, {
-       c: () => gI,
-       g: () => EI,
-       j: () => mI
-     });
-     var pI = iI(5837);
-     const rI = [II => II.strict ? "strict" : "nonStrict", II => II.program];
- 
-     function mI(II, JI) {
-       let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-       const pI = {};
-       for (const rI in iI) pI[rI] = `\0${rI}\0`;
-       return II(JI, pI).replace(/\0(\w+)\0/g, ((II, JI) => iI[JI]))
-     }
- 
- ... (38 more removed lines; see GitHub link above)
+   44219: (OO, DO, MO) => {
+     MO.r(DO), MO.d(DO, {
+       gamePackSource: () => SO
+     });
+     var TO = MO(7928);
+ 
+     function SO(OO) {
+       return {
+         packKey: async DO => (await (0, TO.i)(OO, DO)).customTexturePackKey,
+         fetchPack: TO.e
+       }
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L282-L333` → after: `L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/163.js#L144) · [Before (L282-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/163.js#L282-L333)

```diff
-   9902: (II, JI, iI) => {
-     iI.d(JI, {
-       c: () => kI
-     });
-     var pI = iI(66),
-       rI = iI(7943),
-       mI = iI(1566),
-       EI = iI(7938),
-       gI = iI(1453);
-     const wI = "\ue000",
-       MI = "\ue001",
-       uI = new RegExp(`([${wI}${MI}])`);
- 
-     function xI(II) {
-       let {
-         href: JI,
- ... (36 more removed lines; see GitHub link above)
+   56493: (OO, DO, MO) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L335-L405` → after: `L146-L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L146-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/163.js#L146-L217) · [Before (L335-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/163.js#L335-L405)

```diff
-       ShaderPackPublishForm: () => hI
-     });
-     var pI = iI(66),
-       rI = iI(7943),
-       mI = iI(411),
-       EI = iI(5841),
-       gI = iI(1908),
-       wI = iI(2008),
-       MI = iI(2346),
-       uI = iI(1481),
-       xI = iI(9848),
-       kI = iI(9853),
-       eI = iI(2066),
-       PI = iI(1566),
-       DI = iI(9864),
-       LI = iI(9885),
- ... (55 more removed lines; see GitHub link above)
+       fetchGuestContext: () => EO,
+       guestJoinTarget: () => ZO,
+       guestJoinWithPack: () => xO,
+       guestPackForGame: () => PO,
+       invalidateGuestTrafficCode: () => CO
+     });
+     var TO = MO(1538),
+       SO = MO(1501),
+       HO = MO(1989),
+       IO = MO(96),
+       uO = MO(41794),
+       kO = MO(12927),
+       aO = MO(1415),
+       QO = MO(41468),
+       LO = MO(44219),
+       gO = MO(43939);
+ ... (56 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L407-L646` → after: `L219-L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L219-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/163.js#L219-L222) · [Before (L407-L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/163.js#L407-L646)

```diff
-         }), CI && (0, qI.jsxs)("div", {
-           className: "ShaderPackPublishSummary",
-           children: [(0, qI.jsx)("div", {
-             className: "ShaderPackPublishPackName",
-             children: CI.pack.manifest.name
-           }), (0, qI.jsxs)("div", {
-             className: "ShaderPackPublishPackSize",
-             children: [yI("shaderPackListing:sizeValue", {
-               kilobytes: String((0, XI.T)(CI.sourceBytes))
-             }), " \xb7", " ", yI("shaderPackListing:filesValue", {
-               files: String(CI.pack.files.length)
-             })]
-           }), (0, qI.jsx)(ZI, {
-             picked: CI
-           })]
-         }), !hI && (0, qI.jsxs)(qI.Fragment, {
- ... (224 more removed lines; see GitHub link above)
+           return {
+             result: aO,
+             at: performance.now(),
+             askedAt: IO
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L648-L652` → after: `L224-L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L224-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/163.js#L224-L239) · [Before (L648-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/163.js#L648-L652)

```diff
-         };
-       return await (0, mI.replaceShaderPack)(II, xI, JI) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), xI
-     }
- 
-     function PI(II, JI, iI) {
+         }, IO = new kO.e((new AbortController).signal, (() => {})), aO = await (0, kO.p)(await SO(!1), SO, IO);
+         if (!aO.result.isError()) return aO.result.getValue();
+         const QO = aO.result.asError(),
+           {
+             error: LO
+           } = QO.debugResult;
+         if (LO instanceof Error) throw LO;
+         if (void 0 !== LO) throw new Error(QO.message);
+         throw new Error(`matchmaking refused: ${QO.message}`)
+       }(QO, DO, OO), EO = performance.now(), PO = SO.clientSideServerUrls.getServerWebSocketUrlFromServerUrl(LO.gameServerHost);
+       if (PO.isError()) throw new Error(`no socket URL for ${LO.gameServerHost}: ${PO.asError().message}`);
+       const xO = {
+         endpoint: PO.getValue(),
+         gameNameWithVariation: LO.gameNameWithVariation,
+         lobbyName: LO.lobbyName
+       };
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L654-L659` → after: `L241-L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L241-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/163.js#L241-L246) · [Before (L654-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/163.js#L654-L659)

```diff
-         headerVersion: (0, mI.pageShaderPackValidationVersion)(II),
-         ok: 0 === JI.length,
-         errors: JI.slice(0, wI),
-         moreErrors: Math.max(0, JI.length - wI),
-         offInStrict: iI.offInStrict,
-         warnings: iI.warnings
+         target: {
+           ...await (0, gO.i)(QO, xO, MO, !1),
+           postCookies: wO
+         },
+         matchedAt: EO,
+         freshMs: gO.e
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/164.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/164.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd)

#### 1. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L5-L30` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/164.js#L4-L7) · [Before (L5-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/164.js#L5-L30)

```diff
-   9569: (II, JI, iI) => {
-     iI.r(JI), iI.d(JI, {
-       Graph: () => SI,
-       debug: () => bi,
-       default: () => Gi,
-       graphlib: () => mI,
-       layout: () => Pi,
-       util: () => Wi,
-       version: () => mJ
-     });
-     var pI = Object.defineProperty,
-       rI = (II, JI, iI) => ((II, JI, iI) => JI in II ? pI(II, JI, {
-         enumerable: !0,
-         configurable: !0,
-         writable: !0,
-         value: iI
- ... (10 more removed lines; see GitHub link above)
+   7928: (OO, DO, MO) => {
+     MO.d(DO, {
+       e: () => IO,
+       i: () => HO
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L32-L606` → after: `L9-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/164.js#L9-L11) · [Before (L32-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/164.js#L32-L606)

```diff
-     var EI = Object.defineProperty,
-       gI = (II, JI) => {
-         for (var iI in JI) EI(II, iI, {
-           get: JI[iI],
-           enumerable: !0
-         })
-       },
-       wI = class {
-         constructor(II) {
-           this._isDirected = !0, this._isMultigraph = !1, this._isCompound = !1, this._nodes = {}, this._in = {}, this._preds = {}, this._out = {}, this._sucs = {}, this._edgeObjs = {}, this._edgeLabels = {}, this._nodeCount = 0, this._edgeCount = 0, this._defaultNodeLabelFn = () … [truncated]
-         }
-         isDirected() {
-           return this._isDirected
-         }
-         isMultigraph() {
-           return this._isMultigraph
- ... (559 more removed lines; see GitHub link above)
+     var TO = MO(1501),
+       SO = MO(1989);
+     async function HO(OO, DO) {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L608` → after: `L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/164.js#L13) · [Before (L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/164.js#L608)

```diff
-         VI(II)
+         return await SO.d.getGame(OO, DO, !0)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L610-L1190` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/164.js#L15-L16) · [Before (L610-L1190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/164.js#L610-L1190)

```diff
-         if (JI instanceof AI) return !1;
-         throw JI
-       }
-       return !0
-     }
- 
-     function WI(II, JI, iI, pI, rI) {
-       Array.isArray(JI) || (JI = [JI]);
-       let mI = JI => {
-           var iI;
-           return null != (iI = II.isDirected() ? II.successors(JI) : II.neighbors(JI)) ? iI : []
-         },
-         EI = {};
-       return JI.forEach((function(JI) {
-         if (!II.hasNode(JI)) throw new Error("Graph does not have node: " + JI);
-         rI = GI(II, JI, "post" === iI, EI, mI, pI, rI)
- ... (565 more removed lines; see GitHub link above)
+         if ((0, SO.f)(MO)) throw MO;
+         return console.error("Failed to get game, asking again", MO), await SO.d.getGame(OO, DO, !0)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L1198-L1250` → after: `L19-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L19-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/164.js#L19-L22) · [Before (L1198-L1250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/164.js#L1198-L1250)

```diff
-     var fJ = function(II) {
-       let JI = function(II) {
-           let JI = {},
-             iI = 0;
- 
-           function pI(rI) {
-             let mI = iI;
-             II.children(rI).forEach(pI), JI[rI] = {
-               low: mI,
-               lim: iI++
-             }
-           }
-           return II.children(pJ).forEach(pI), JI
-         }(II),
-         iI = II.graph();
-       if (!Array.isArray(iI.dummyChains)) return;
- ... (37 more removed lines; see GitHub link above)
+     async function IO(OO) {
+       const DO = await fetch(`${TO.clientSideServerUrls.s3Url}/${OO}`, {
+         headers: {
+           Accept: "application/json"
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L1252-L1275` → after: `L24-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L24-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/164.js#L24-L27) · [Before (L1252-L1275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/164.js#L1252-L1275)

```diff
-       }))
-     };
- 
-     function sJ(II) {
-       let JI = TI(II, "root", {}, "_root"),
-         iI = function(II) {
-           let JI = {};
- 
-           function iI(pI, rI) {
-             let mI = II.children(pI);
-             mI && mI.length && mI.forEach((II => iI(II, rI + 1))), JI[pI] = rI
-           }
-           return II.children(pJ).forEach((II => iI(II, 1))), JI
-         }(II),
-         pI = Object.values(iI),
-         rI = QI(Math.max, pI) - 1,
- ... (8 more removed lines; see GitHub link above)
+       });
+       if (404 === DO.status || 403 === DO.status) return null;
+       if (!DO.ok) throw new Error(`Failed to download the texture pack (${DO.status})`);
+       return await DO.json()
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L1277-L2003` → after: `L29-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L29-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/164.js#L29-L34) · [Before (L1277-L2003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/164.js#L1277-L2003)

```diff
- 
-     function tJ(II, JI, iI, pI, rI, mI, EI) {
-       var gI;
-       let wI = II.children(EI);
-       if (!wI.length) return void(EI !== JI && II.setEdge(JI, EI, {
-         weight: 0,
-         minlen: iI
-       }));
-       let MI = YI(II, "_bt"),
-         uI = YI(II, "_bb"),
-         xI = II.node(EI);
-       II.setParent(MI, EI), xI.borderTop = MI, II.setParent(uI, EI), xI.borderBottom = uI, wI.forEach((gI => {
-         var wI;
-         tJ(II, JI, iI, pI, rI, mI, gI);
-         let xI = II.node(gI),
-           kI = xI.borderTop ? xI.borderTop : gI,
- ... (711 more removed lines; see GitHub link above)
+   },
+   44219: (OO, DO, MO) => {
+     MO.r(DO), MO.d(DO, {
+       gamePackSource: () => SO
+     });
+     var TO = MO(7928);
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L2006-L2014` → after: `L37-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L37-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/164.js#L37-L39) · [Before (L2006-L2014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/164.js#L2006-L2014)

```diff
-       return Li(II, vI, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}), II
-     }
- 
-     function Di(II, JI, iI) {
-       let pI = JI;
-       for (; void 0 !== pI;) {
-         let JI = II.parent(pI);
-         if (JI === iI) return pI;
-         pI = JI
+       return {
+         packKey: async DO => (await (0, TO.i)(OO, DO)).customTexturePackKey,
+         fetchPack: TO.e
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/165.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/165.js` (17 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd)

#### 1. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L4-L171` → after: `L4-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L4-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/165.js#L4-L39) · [Before (L4-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/165.js#L4-L171)

```diff
-     9632: (II, JI, iI) => {
-       iI.d(JI, {
-         d: () => jI,
-         g: () => MI,
-         j: () => kI,
-         k: () => CI,
-         m: () => SI,
-         p: () => XI,
-         q: () => xI,
-         u: () => wI,
-         v: () => DI,
-         x: () => VI
-       });
-       var pI = iI(9581),
-         rI = iI(9635);
-       const mI = {
- ... (152 more removed lines; see GitHub link above)
+   7944: (OO, DO, MO) => {
+     MO.d(DO, {
+       b: () => QO,
+       d: () => aO
+     });
+     var TO = MO(63),
+       SO = MO(1940),
+       HO = MO(1489),
+       IO = MO(96),
+       uO = MO(6020),
+       kO = MO(1386);
+ 
+     function aO() {
+       return !(0, IO.isMobile)()
+     }
+ 
+ ... (20 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L173-L245` → after: `L41-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L41-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/165.js#L41-L219) · [Before (L173-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/165.js#L173-L245)

```diff
-         }
-         return null
-       }
- 
-       function HI(II) {
-         const JI = II.replace(/\/\/.*$/, "").trim();
-         return PI.test(JI) && !/[{;]$/.test(JI)
-       }
- 
-       function qI(II, JI, iI) {
-         var pI, rI;
-         if (!EI.has(null !== (pI = oI(II)) && void 0 !== pI ? pI : "") || null === JI.line) return !0;
-         const mI = uI(II),
-           gI = TI(null !== (rI = null === iI || void 0 === iI ? void 0 : iI.constants) && void 0 !== rI ? rI : []);
-         return null !== mI && hI(mI, JI.line, gI)
-       }
- ... (57 more removed lines; see GitHub link above)
+         }), aO() && (0, kO.jsx)(SO.f, {
+           disabled: DO,
+           onClick: MO,
+           children: QO("general:chooseFolder")
+         }), (0, kO.jsx)(SO.f, {
+           disabled: DO,
+           onClick: () => {
+             (0, uO.e)(LO.current)
+           },
+           children: QO("general:chooseZip")
+         })]
+       })
+     }
+   },
+   10042: (OO, DO, MO) => {
+     MO.d(DO, {
+ ... (163 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L248` → after: `L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/165.js#L222) · [Before (L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/165.js#L248)

```diff
-         return null
+         }
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L250-L278` → after: `L224-L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L224-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/165.js#L224-L267) · [Before (L250-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/165.js#L250-L278)

```diff
-       const FI = 4,
-         NI = 2,
-         AI = 50;
- 
-       function VI(II) {
-         var JI, iI;
-         if (null === II || void 0 === II) return null;
-         const pI = (null !== (JI = II.calls) && void 0 !== JI ? JI : []).flatMap((II => {
-             let {
-               name: JI,
-               strings: iI,
-               where: pI
-             } = II;
-             return "onPlayerJoin" !== (0, rI.h)(pI) || void 0 === iI[0] ? [] : "giveItem" === JI ? [iI[0]] : "applyEffect" === JI ? [`the ${iI[0]} effect`] : []
-           })),
-           mI = (null !== (iI = II.messages) && void 0 !== iI ? iI : []).filter((II => {
- ... (13 more removed lines; see GitHub link above)
+     }
+   },
+   7937: (OO, DO, MO) => {
+     MO.d(DO, {
+       c: () => uO,
+       d: () => IO,
+       g: () => HO
+     });
+     var TO = MO(5672);
+     const SO = [OO => OO.strict ? "strict" : "nonStrict", OO => OO.program];
+ 
+     function HO(OO, DO) {
+       let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+       const TO = {};
+       for (const SO in MO) TO[SO] = `\0${SO}\0`;
+       return OO(DO, TO).replace(/\0(\w+)\0/g, ((OO, DO) => MO[DO]))
+ ... (28 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L281` → after: `L272-L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L272-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/165.js#L272-L274) · [Before (L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/165.js#L281)

```diff
-       function bI(II) {
+     function LO(OO, DO) {
+       const MO = new Map;
+       for (const SO of OO) {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L283-L300` → after: `L276-L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L276-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/165.js#L276-L277) · [Before (L283-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/165.js#L283-L300)

```diff
-         return II.length <= 1 ? null !== (JI = II[0]) && void 0 !== JI ? JI : "" : `${II.slice(0,-1).join(", ")} and ${II[II.length-1]}`
-       }
-       const WI = new Set("a an the to and or of in on at for is are be been you your youre u ur it its this that these with now just get gets got all so do does if then here there will can from by as i we our my me lol now let lets go up out into more very really".split(" "));
- 
-       function GI(II) {
-         return new Set(II.toLowerCase().replace(/'/g, "").replace(/([+-])(\d)/g, " $1$2").split(/(?:[^a-z\d+-]|[+-](?!\d))+/).flatMap((II => "" === II || WI.has(II) ? [] : /^(?:minutes?|mins?)$/.test(II) ? ["min"] : /^(?:seconds?|secs?)$/.test(II) ? ["sec"] : [II.length > 3 && II … [truncated]
-       }
- 
-       function jI(II, JI) {
-         let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-         const pI = GI(II),
-           rI = GI(JI);
-         return pI.size >= 2 && pI.size >= iI * rI.size && [...pI].every((II => rI.has(II)))
-       }
- 
-       function oI(II) {
- ... (2 more removed lines; see GitHub link above)
+         const OO = DO(SO);
+         MO.set(OO, [...null !== (TO = MO.get(OO)) && void 0 !== TO ? TO : [], SO])
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L302-L351` → after: `L279-L383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L279-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/165.js#L279-L383) · [Before (L302-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/165.js#L302-L351)

```diff
-       const fI = .7,
-         sI = /\b(?:change|changes|changing|replace|update|rewrite|edit|reword)\b[^.\n]{0,40}\b(?:message|text|welcome)\b/i,
-         tI = /\b(?:starter|starting|items?|kits?|loot|gear)\b/i;
- 
-       function SI(II, JI, iI, EI, uI) {
-         var xI, eI;
-         if (null === II || null === JI || null === uI || void 0 === uI || II.length > pI.x) return null;
-         const PI = (null !== (xI = uI.messages) && void 0 !== xI ? xI : []).filter((II => !II.text.includes("\u2026"))),
-           DI = TI(uI.constants),
-           LI = [];
-         for (const pI of II.matchAll(/\bapi\.(\w+)\s*\(/g)) {
-           const JI = pI[1],
-             iI = Object.hasOwn(mI, JI) ? mI[JI] : void 0,
-             rI = void 0 === iI ? null : wI(II, pI.index + pI[0].length),
-             EI = null === rI || void 0 === iI ? null : MI(rI[iI], DI);
-           null !== EI && LI.push({
- ... (34 more removed lines; see GitHub link above)
+       return [...MO.values()]
+     }
+   },
+   10098: (OO, DO, MO) => {
+     MO.d(DO, {
+       d: () => gO
+     });
+     var TO = MO(63),
+       SO = MO(7822),
+       HO = MO(1489),
+       IO = MO(7815),
+       uO = MO(1386);
+     const kO = "\ue000",
+       aO = "\ue001",
+       QO = new RegExp(`([${kO}${aO}])`);
+ 
+ ... (89 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L353-L358` → after: `L385-L386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L385-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/165.js#L385-L386) · [Before (L353-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/165.js#L353-L358)

```diff
-           if (void 0 !== II) return {
-             kind: "sameWords",
-             where: II.where,
-             line: null !== (cI = II.line) && void 0 !== cI ? cI : null,
-             text: II.text
-           }
+           if ("" !== WO.current.trim() && WO.current !== fO.current || (fO.current = (0, SO.O)(OO.manifest.name.trim(), SO.D), NO(fO.current)), "" === qO.current.trim() || qO.current === hO.current) hO.current = (0, SO.O)((null !== (TO = OO.manifest.description) && void 0 !== TO  … [truncated]
+           yO((OO => OO + 1))
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L360-L402` → after: `L388-L509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L388-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/165.js#L388-L509) · [Before (L360-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/165.js#L360-L402)

```diff
-         const nI = yI.find((II => void 0 !== II.line && /\bapi\.sendMessage\b/.test(II.line))),
-           CI = sI.test(`${null!==iI&&void 0!==iI?iI:""}\n${EI}`);
-         var FI;
-         if ("onPlayerJoin" === KI && void 0 !== nI && CI && LI.some((II => {
-             let {
-               name: JI
-             } = II;
-             return "sendMessage" === JI
-           }))) return {
-           kind: "secondMessage",
-           where: nI.where,
-           line: null !== (FI = nI.line) && void 0 !== FI ? FI : null,
-           text: nI.text
-         };
-         const NI = (null !== (eI = uI.calls) && void 0 !== eI ? eI : []).filter((II => "giveItem" === II.name && (0, rI.h)(II.where) === KI && void 0 !== II.strings[0]));
-         return tI.test(null !== iI && void 0 !== iI ? iI : "") && II.split("\n").some((II => /\bapi\.giveItem\s*\(/.test(II) && null !== kI(II, JI, uI, !0))) && NI.length > 0 ? {
- ... (27 more removed lines; see GitHub link above)
+       })), oO = !AO && !sO.isLoggedIn() && !HO.e.offlineMode, vO = iO.trim(), VO = vO.length < SO.F, bO = null !== RO && !1 !== (null === (LO = RO.validation) || void 0 === LO ? void 0 : LO.ok) && !BO && !VO && !oO && !AO;
+       return (0, wO.jsxs)("div", {
+         className: "ShaderPackPublishForm",
+         children: [(0, wO.jsx)("p", {
+           className: "ShaderPackPublishIntro",
+           children: CO ? UO("shaderPackListing:uploadIntro", {
+             minutes: String(SO.K / 6e4)
+           }) : UO("shaderPackListing:publishIntro")
+         }), (0, wO.jsx)(pO.d, {
+           className: "ShaderPackPublishIntro"
+         }), oO && (0, wO.jsx)("div", {
+           className: "ShaderPackPublishNote Warning",
+           children: UO("shaderPackListing:publishNeedsLogin")
+         }), (0, wO.jsx)(gO.b, {
+           busy: BO,
+           disabled: BO || cO,
+ ... (106 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L404-L412` → after: `L511-L533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L511-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/165.js#L511-L533) · [Before (L404-L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/165.js#L404-L412)

```diff
-       const pI = /\b(?:on[A-Z]\w*|tick)\b/g,
-         rI = /tick|loop|update/i;
- 
-       function mI(II) {
-         return II.split(" > ")[0].trim()
-       }
- 
-       function EI(II) {
-         return II.replace(/\s*\(\+\d+ more\)\s*$/, "").split(";").map((II => II.split(">").map((II => II.trim()))))
+       if (!SO.ok) {
+         const {
+           forWarnings: OO,
+           errors: DO,
+           warnings: MO
+         } = (0, xO.c)(SO);
+         return (0, wO.jsxs)(wO.Fragment, {
+           children: [(0, wO.jsxs)("div", {
+             className: "ShaderPackPublishNote Error",
+             children: [(0, wO.jsx)(uO.b, {
+               name: "triangle-exclamation"
+             }), " ", TO(OO ? "shaderPack:notThisBrowser" : "shaderPackListing:publishHasErrors")]
+           }), (0, wO.jsx)(LO.d, {
+             diagnostics: DO,
+             more: SO.moreErrors,
+             t: TO
+ ... (7 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L414-L423` → after: `L535-L580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L535-L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/165.js#L535-L580) · [Before (L414-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/165.js#L414-L423)

```diff
- 
-       function gI(II) {
-         var JI;
-         const iI = II.trim(),
-           pI = null === (JI = /^\((.*)\)$/.exec(iI)) || void 0 === JI ? void 0 : JI[1];
-         if (void 0 === pI) return iI;
-         let rI = 0;
-         for (const mI of pI)
-           if (rI += "(" === mI ? 1 : ")" === mI ? -1 : 0, rI < 0) return iI;
-         return pI.trim()
+       return (0, wO.jsxs)(wO.Fragment, {
+         children: [(0, wO.jsxs)("div", {
+           className: "ShaderPackPublishNote Ready",
+           children: [(0, wO.jsx)(uO.b, {
+             name: "circle-check"
+           }), " ", TO("shaderPackListing:publishReady")]
+         }), (0, wO.jsx)(LO.g, {
+           className: "ShaderPackPublishNote Warning",
+           label: "shaderPack:offInStrict",
+           diagnostics: SO.offInStrict,
+           t: TO
+         }), (0, wO.jsx)(LO.g, {
+           className: "ShaderPackPublishNote Warning",
+           label: "shaderPack:notEveryBrowser",
+           diagnostics: null !== (DO = SO.warnings) && void 0 !== DO ? DO : [],
+           t: TO
+ ... (30 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L425-L460` → after: `L582-L600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L582-L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/165.js#L582-L600) · [Before (L425-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/165.js#L425-L460)

```diff
-     },
-     9624: (II, JI, iI) => {
-       iI.d(JI, {
-         d: () => nI,
-         f: () => CI
-       });
-       var pI = iI(9581),
-         rI = iI(7935);
-       const mI = /(?:_MS|_MILLIS|_SECS?|_SECONDS|_TIME|_DURATION|_TICKS|[a-z](?:Ms|Millis|Secs?|Seconds|Time|Duration|Ticks))$/,
-         EI = /(<=|>=|<|>)\s*$/,
-         gI = /^\s*(<=|>=|<|>)(?![<>=])/,
-         wI = /^\s*(?:$|[)\]};,?:]|&&|\|\||[=!]==?)/,
-         MI = /(?:^|[([{};,?:]|&&|\|\||(?:^|[^<>=!])=|[=!]==?|\breturn)\s*$/,
-         uI = 50,
-         xI = /^(?:now|Date\.now\(\)|\w*(?:[Tt]ime|[Tt]ick)\w*)\s*-\s*[\w$.[\]]+$/;
- 
- ... (20 more removed lines; see GitHub link above)
+     }
+ 
+     function LO(OO, DO, MO) {
+       let TO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, uO.z)();
+       return gO(OO, OO.UW(DO, (0, IO.shaderPackTextures)()), MO, TO)
+     }
+     async function gO(OO, DO, MO, SO) {
+       if (DO.errors.length > 0) return EO(OO, DO.errors, DO);
+       const HO = await
+       function(OO) {
+         return (0, uO.e)(OO, "validate the shader pack")
+       }(SO);
+       if (!HO) return null;
+       if (void 0 !== MO && (0, TO.s)(MO)) return EO(OO, [], DO);
+       const IO = await async function(OO) {
+         try {
+ ... (3 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L462-L463` → after: `L602-L632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L602-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/165.js#L602-L632) · [Before (L462-L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/165.js#L462-L463)

```diff
-         const mI = (1 === iI ? II.slice(JI, rI) : II.slice(rI + 1, JI + 1)).trim();
-         return "" === mI || mI.includes("\u2026") || 0 !== pI ? null : mI
+       }(HO);
+       if (!IO) return null;
+       let kO = !1;
+       IO.lost.then((() => {
+         kO = !0
+       }));
+       try {
+         const MO = await Promise.all(DO.validationModules.map((DO => async function(OO, DO, MO) {
+           DO.pushErrorScope("validation");
+           const TO = DO.createShaderModule({
+               code: MO.code
+             }),
+             SO = DO.popErrorScope(),
+             {
+               messages: HO
+             } = await TO.getCompilationInfo(),
+ ... (15 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L465-L472` → after: `L634-L641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L634-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/165.js#L634-L641) · [Before (L465-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/165.js#L465-L472)

```diff
-       const PI = {
-           bigger: "bigger = lasts longer",
-           smaller: "smaller = ends sooner"
-         },
-         DI = {
-           bigger: "bigger = waits longer",
-           smaller: "smaller = waits less"
-         },
+     }
+     async function zO(OO, DO) {
+       var MO, TO;
+       let kO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => DO.UW((0, HO.storedShaderPackFiles)(OO), (0, IO.shaderPackTextures)());
+       if (!(0, HO.shaderPackNeedsCheck)(OO, DO) || (0, HO.isOtherApiVersion)(OO) || null !== (MO = OO.validation) && void 0 !== MO && MO.failedInGame) return OO;
+       const aO = await gO(DO, kO(), (0, SO.shippedPresetOf)(OO), (0, uO.z)());
+       if (!aO) return OO;
+       const QO = !1 === (null === (TO = OO.validation) || void 0 === TO ? void 0 : TO.ok) && !OO.validation.fromRecheck,
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L474-L529` → after: `L643-L646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L643-L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/165.js#L643-L646) · [Before (L474-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/165.js#L474-L529)

```diff
-           bigger: "bigger = happens more often",
-           smaller: "smaller = happens less often"
-         },
-         XI = /^Math\.random\(\)(?:\s*\*\s*[\w$.]+)?$/;
- 
-       function HI(II) {
-         return II.split(".").pop().replace(/([a-z\d])([A-Z])/g, "$1 $2").toLowerCase().split(/[^a-z\d]+/)
-       }
- 
-       function qI(II) {
-         const JI = HI(II);
-         return /^(?:cost|price)$/.test(JI.at(-1)) ? {
-           bigger: "bigger = costs more",
-           smaller: "smaller = costs less"
-         } : /^(?:need|needed|required)$/.test(JI[0]) || /^(?:needed|required)$/.test(JI.at(-1)) ? {
-           bigger: "bigger = players need more",
- ... (40 more removed lines; see GitHub link above)
+           ...OO,
+           validation: QO ? aO : {
+             ...aO,
+             fromRecheck: !0
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L565-L569` → after: `L649-L659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L649-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/165.js#L649-L659) · [Before (L565-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/165.js#L565-L569)

```diff
-         const rI = new RegExp(`\\b(?:now|Date\\.now\\(\\)|\\w*(?:[Tt]ime|[Tt]ick)\\w*)\\s*\\+\\s*\\(?(?:[^+-]*[^+\\-\\w$.])?${iI}(?![\\w$])(?!\\s*[/-])`);
-         return kI(II) && rI.test(JI) ? {
-           hint: `a bigger ${II} makes it last longer`,
-           ...PI
-         } : null
+       return await (0, HO.replaceShaderPack)(OO, LO, DO) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), LO
+     }
+ 
+     function EO(OO, DO, MO) {
+       return {
+         headerVersion: (0, HO.pageShaderPackValidationVersion)(OO),
+         ok: 0 === DO.length,
+         errors: DO.slice(0, kO),
+         moreErrors: Math.max(0, DO.length - kO),
+         offInStrict: MO.offInStrict,
+         warnings: MO.warnings
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L571-L1193` → after: `L661-L665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L661-L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/165.js#L661-L665) · [Before (L571-L1193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/165.js#L571-L1193)

```diff
- 
-       function nI(II, JI) {
-         var iI;
-         return null !== (iI = function(II, JI, iI) {
-           const mI = `${(0,pI.k)(II)}(?![\\w$])`,
-             uI = II => (0, rI.f)(II, new RegExp(mI), rI.j).length > 0;
-           for (const pI of (0, rI.f)(JI, new RegExp(mI, "g"), rI.j)) {
-             const mI = JI.slice(0, pI.index),
-               PI = JI.slice(pI.index + II.length),
-               DI = (0, rI.f)(mI, EI, (0, rI.i)("<>=!"))[0];
-             if (void 0 !== DI && wI.test(PI)) {
-               const pI = DI[1],
-                 rI = eI(JI, mI.length - DI[0].length - 1, -1);
-               if (null !== rI && !uI(rI)) {
-                 const JI = pI.startsWith(">") && kI(II) && xI.test(rI);
-                 return yI(II, `${rI} ${pI} ${II}`, pI.startsWith("<"), JI, rI, iI, hI.test(PI))
- ... (607 more removed lines; see GitHub link above)
+     }
+   }
+ };
+ Object.freeze(modules);
+ for (const OO in modules) Object.freeze(modules[OO]);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/166.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/166.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172)

#### 1. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L4-L6` → after: `L5-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L5-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/166.js#L5-L13) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/166.js#L4-L6)

```diff
-   9612: (II, JI, iI) => {
-     iI.d(JI, {
-       e: () => pI
+   9403: (OO, DO, MO) => {
+     MO.r(DO), MO.d(DO, {
+       Graph: () => rO,
+       debug: () => yM,
+       default: () => YM,
+       graphlib: () => HO,
+       layout: () => zM,
+       util: () => iM,
+       version: () => HD
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L8-L47` → after: `L15-L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L15-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/166.js#L15-L457) · [Before (L8-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/166.js#L8-L47)

```diff
-     const pI = {
-       canChange: !0,
-       blockReach: 6,
-       ezBridging: !0,
-       ezBridgingGrowMs: null,
-       ezTowering: !0,
-       ezToweringGrowMs: null,
-       speedMultiplier: 1,
-       crouchingSpeed: 2,
-       walkingSpeed: 4,
-       runningSpeed: 7,
-       jumpAmount: 8,
-       airJumpCount: 0,
-       jumpHoldThrust: null,
-       bunnyhopMaxMultiplier: 1.3,
-       music: null,
- ... (24 more removed lines; see GitHub link above)
+     var TO = Object.defineProperty,
+       SO = (OO, DO, MO) => ((OO, DO, MO) => DO in OO ? TO(OO, DO, {
+         enumerable: !0,
+         configurable: !0,
+         writable: !0,
+         value: MO
+       }) : OO[DO] = MO)(OO, "symbol" != typeof DO ? DO + "" : DO, MO),
+       HO = {};
+     ((OO, DO) => {
+       for (var MO in DO) TO(OO, MO, {
+         get: DO[MO],
+         enumerable: !0
+       })
+     })(HO, {
+       Graph: () => rO,
+       alg: () => XO
+ ... (427 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L50-L150` → after: `L460-L874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L460-L874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/166.js#L460-L874) · [Before (L50-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/166.js#L50-L150)

```diff
-       canCustomiseChar: !0,
-       defaultBlock: "Block of Gold",
-       cantChangeError: "You cannot modify this block",
-       cantBreakError: null,
-       cantBuildError: null,
-       touchscreenActionButton: null,
-       strictFluidBuckets: !0,
-       strictLavaBuckets: !1,
-       preserveProtectedFluidSources: !1,
-       fillBrokenBlocksWithWater: !1,
-       fluidFlow: !1,
-       canUseZoomKey: !0,
-       canAltAction: !0,
-       canSeeNametagsThroughWalls: !0,
-       showBasicMovementControls: !0,
-       survivalOnboarding: null,
- ... (85 more removed lines; see GitHub link above)
+       KO = () => 1;
+ 
+     function UO(OO, DO, MO, TO) {
+       return function(OO, DO, MO, TO) {
+         let SO, HO, IO = {},
+           uO = new ZO,
+           kO = function(OO) {
+             let DO = OO.v !== SO ? OO.v : OO.w,
+               TO = IO[DO];
+             if (!TO) return;
+             let kO = MO(OO),
+               aO = HO.distance + kO;
+             if (kO < 0) throw new Error("dijkstra does not allow negative edge weights. Bad edge: " + OO + " Weight: " + kO);
+             aO < TO.distance && (TO.distance = aO, TO.predecessor = SO, uO.decrease(DO, aO))
+           };
+         for (OO.nodes().forEach((function(OO) {
+ ... (399 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L152-L205` → after: `L876-L1074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L876-L1074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/166.js#L876-L1074) · [Before (L152-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/166.js#L152-L205)

```diff
-       spectatingPlayer: null,
-       lightingOverride: null,
-       skyLightColourOverride: null,
-       ambientLightColourOverride: null,
-       visionMinLightColour: null,
-       heldLightColourOverride: null,
-       heldLightRangeOverride: null,
-       heldLightConeAngleOverride: null,
-       dayNightSunOpacity: null,
-       dayNightMoonOpacity: null,
-       dayNightStarOpacity: null,
-       hideCoordinates: !1,
-       canRecordReplays: !0,
-       groundArrowPath: null,
-       _aura: 0,
-       _shield: 0,
- ... (38 more removed lines; see GitHub link above)
+       aD = () => 1;
+ 
+     function QD(OO, DO) {
+       if (OO.nodeCount() <= 1) return [];
+       let MO = function(OO, DO) {
+         let MO = new rO,
+           TO = 0,
+           SO = 0;
+         OO.nodes().forEach((OO => {
+           MO.setNode(OO, {
+             v: OO,
+             in: 0,
+             out: 0
+           })
+         })), OO.edges().forEach((OO => {
+           let HO = MO.edge(OO.v, OO.w) || 0,
+ ... (183 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L207-L212` → after: `L1076-L2596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R1076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L1076-L2596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/166.js#L1076-L2596) · [Before (L207-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/166.js#L207-L212)

```diff
-         return II[II.KART = 0] = "KART", II[II.OFF_ROADER = 1] = "OFF_ROADER", II[II.CAR = 2] = "CAR", II[II.GOLD_MINING_DRILL = 3] = "GOLD_MINING_DRILL", II[II.ARMORED_CAR = 4] = "ARMORED_CAR", II[II.IRON_MINING_DRILL = 5] = "IRON_MINING_DRILL", II[II.DIAMOND_MINING_DRILL = 6] = … [truncated]
-       }({});
-     pI.DEFAULT, pI.BOAT, rI.SPEED, pI.GLIDER, mI.DIAMOND, pI.BALLOON, EI.BLACK, pI.SLEEPING, gI.ROTATION_4, pI.RIDING_MOB, pI.CAR, wI.MOONSTONE_MINING_DRILL, pI.HOVERCRAFT;
-     let MI = function(II) {
-       return II[II.NORMAL = 0] = "NORMAL", II[II.GLIDING = 1] = "GLIDING", II[II.FLOATING = 2] = "FLOATING", II
-     }({})
+         let DO = (new rO).setGraph(OO.graph());
+         return OO.nodes().forEach((MO => DO.setNode(MO, OO.node(MO)))), OO.edges().forEach((MO => {
+           let TO = DO.edge(MO.v, MO.w) || {
+               weight: 0,
+               minlen: 1
+             },
+             SO = OO.edge(MO);
+           DO.setEdge(MO.v, MO.w, {
+             weight: TO.weight + SO.weight,
+             minlen: Math.max(TO.minlen, SO.minlen)
+           })
+         })), DO
+       }(OO), PD(OO);
+       let DO, MO, TO = XD(OO);
+       for (jD(TO), AD(TO, OO); DO = yD(TO);) MO = iD(TO, OO, DO), YD(TO, OO, DO, MO)
+     }
+ ... (1505 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/167.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/167.js` (33 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73)

#### 1. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/167.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/167.js#L2)

```diff
- export const ids = [167, 274];
+ export const ids = [167];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L4-L75` → after: `L4-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L4-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/167.js#L4-L28) · [Before (L4-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/167.js#L4-L75)

```diff
-   42489: (II, JI, iI) => {
-     iI.d(JI, {
-       b: () => LI,
-       f: () => cI
-     });
-     iI(38956);
-     var pI = iI(66),
-       rI = iI(2002),
-       mI = iI(2679),
-       EI = iI(2734),
-       gI = iI(12),
-       wI = iI(4376),
-       MI = iI(42491),
-       uI = iI(42500),
-       xI = iI(38920),
-       kI = iI(38948),
- ... (56 more removed lines; see GitHub link above)
+     9441: (OO, DO, MO) => {
+       MO.d(DO, {
+         d: () => NO,
+         f: () => aO,
+         j: () => gO,
+         k: () => RO,
+         l: () => rO,
+         m: () => XO,
+         n: () => LO,
+         p: () => kO,
+         r: () => PO,
+         t: () => iO
+       });
+       var TO = MO(9408),
+         SO = MO(9448);
+       const HO = {
+ ... (9 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L77-L129` → after: `L30-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L30-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/167.js#L30-L46) · [Before (L77-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/167.js#L77-L129)

```diff
-       return (0, DI.jsxs)(DI.Fragment, {
-         children: [jI && (0, DI.jsx)(NI, {
-           custom: oI.forGuns && "shapes" === oI.style ? oI : null,
-           touch: JI,
-           watched: null !== GI
-         }), !jI && (0, DI.jsx)(kI.e, {
-           settings: oI,
-           touch: JI,
-           pressRef: hI,
-           pressed: "shapes" === oI.style ? tI : ZI.current
-         })]
-       })
-     }));
- 
-     function XI() {
-       return mI.gameBridge.lookup("cameraZoom", null)
- ... (37 more removed lines; see GitHub link above)
+ 
+       function kO(OO, DO) {
+         const MO = [];
+         let TO = 0,
+           SO = null,
+           HO = DO;
+         for (let IO = DO; IO < OO.length; IO++) {
+           const DO = OO[IO];
+           if (null !== SO) "\\" === DO ? IO++ : DO === SO && (SO = null);
+           else if ('"' === DO || "'" === DO || "`" === DO) SO = DO;
+           else if ("([{".includes(DO)) TO++;
+           else if (")]}".includes(DO)) {
+             if (0 === TO) return MO.push(OO.slice(HO, IO).trim()), MO;
+             TO--
+           } else "," === DO && 0 === TO && (MO.push(OO.slice(HO, IO).trim()), HO = IO + 1)
+         }
+ ... (1 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L131-L253` → after: `L48-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L48-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/167.js#L48-L92) · [Before (L131-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/167.js#L131-L253)

```diff
-       qI.current && (qI.current.style.filter = `blur(${Math.round(II/10)}px)`)
-     }
- 
-     function NI(II) {
-       let {
-         custom: JI,
-         touch: iI,
-         watched: mI
-       } = II;
-       const EI = (0, rI.h)("aimingOverlay", "none"),
-         gI = "1.2vh",
-         wI = "0.3vh";
-       (0, pI.useEffect)((() => {
-         ZI && !yI && FI(ZI)
-       }), []);
-       const MI = (0, pI.useRef)(null !== JI),
- ... (107 more removed lines; see GitHub link above)
+ 
+       function aO(OO, DO) {
+         var MO, TO, SO, HO;
+         const IO = null !== (MO = null !== (TO = null === (SO = /^\[\s*(.*?)\s*\]$/.exec(null !== OO && void 0 !== OO ? OO : "")) || void 0 === SO ? void 0 : SO[1]) && void 0 !== TO ? TO : OO) && void 0 !== MO ? MO : "",
+           uO = /^(["'`])((?:(?!\1)[^\\$]|\\.)*)\1$/.exec(IO);
+         return null !== uO ? uO[2] : null !== (HO = DO.get(IO)) && void 0 !== HO ? HO : null
+       }
+ 
+       function QO(OO) {
+         const DO = /\bapi\.\w+\s*\(/.exec(OO);
+         return null === DO ? null : kO(OO, DO.index + DO[0].length)
+       }
+ 
+       function LO(OO, DO, MO, TO) {
+         var SO, HO;
+         const IO = null === (SO = QO(DO)) || void 0 === SO ? void 0 : SO[0];
+ ... (29 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L255-L257` → after: `L94-L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L94-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/167.js#L94-L119) · [Before (L255-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/167.js#L255-L257)

```diff
-           null === (JI = rI.turnDamageIndicators.at(-1)) || void 0 === JI || JI.hook(II)
-         },
-         turnSoundCues: II => {
+           const DO = TO[1],
+             gO = kO(OO, TO.index + TO[0].length);
+           if (null === gO) continue;
+           const zO = Object.hasOwn(HO, DO) ? HO[DO] : void 0;
+           if (void 0 !== zO) {
+             var XO;
+             const OO = aO(gO[zO], PO),
+               TO = null === OO ? void 0 : (null !== (XO = MO.messages) && void 0 !== XO ? XO : []).find((MO => {
+                 var TO;
+                 const HO = void 0 === MO.line || null === (TO = /\bapi\.(\w+)/.exec(MO.line)) || void 0 === TO ? void 0 : TO[1];
+                 return (0, SO.j)(MO.where) === EO && !MO.text.includes("\u2026") && uO(MO.text) === uO(OO) && (void 0 === HO || HO === DO)
+               }));
+             var pO;
+             if (void 0 !== TO) return {
+               where: TO.where,
+               line: null !== (pO = TO.line) && void 0 !== pO ? pO : null,
+ ... (10 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L259` → after: `L121-L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L121-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/167.js#L121-L125) · [Before (L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/167.js#L259)

```diff
-           null === (JI = rI.turnSoundCues.at(-1)) || void 0 === JI || JI.hook(II)
+           if (void 0 !== KO) return {
+             where: KO.where,
+             line: null !== (wO = KO.line) && void 0 !== wO ? wO : null,
+             text: KO.strings.join(", ")
+           }
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L261` → after: `L127-L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L127-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/167.js#L127-L130) · [Before (L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/167.js#L261)

```diff
-       };
+         return null
+       }
+       const zO = /^\s*api\.\w+\s*\(/,
+         EO = /^(?:\}\s*)?(?:if|else|for|while|do)\b/;
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L263-L270` → after: `L132-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L132-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/167.js#L132-L151) · [Before (L263-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/167.js#L263-L270)

```diff
-     function EI(II, JI) {
-       const iI = {
-           hook: JI
-         },
-         EI = rI[II];
-       if (EI.push(iI), "crosshairAccuracy" === II && null !== pI) {
-         const II = pI;
-         pI = null, mI.crosshairAccuracy(II)
+       function PO(OO, DO, MO) {
+         if (null === OO || OO.length > TO.x) return null;
+         const SO = OO.split("\n"),
+           HO = [],
+           IO = [];
+         let uO = "";
+         for (const TO of SO) {
+           const OO = xO(TO) && !pO(uO) ? gO(TO, DO, MO) : null;
+           null !== OO && wO(TO, OO, MO) ? HO.push({
+             line: TO.trim(),
+             done: OO
+           }) : IO.push(TO), "" === TO.trim() || /^\s*\/\//.test(TO) || (uO = TO)
+         }
+         const kO = IO.join("\n").trim(),
+           aO = kO.replace(/\/\/.*$/gm, "").replace(/(^|[\n;{}])\s*(?:(?:async\s+)?function\s*[\w$]*\s*\([^()]*\)|[\w$.]+\s*=\s*(?:async\s+)?(?:function\s*[\w$]*\s*\([^()]*\)|\([^()]*\)\s*=>|[\w$]+\s*=>))/g, "$1").replace(/\b(?:if|while|for)\s*\((?:[^()]|\([^()]*\))*\)/g, "").repl … [truncated]
+           QO = /[\w$\]]\s*\(|[^=!<>]=(?!=)|\+\+|--/.test(aO);
+ ... (4 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L272-L273` → after: `L153-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L153-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/167.js#L153-L158) · [Before (L272-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/167.js#L272-L273)

```diff
-       return () => {
-         const II = EI.indexOf(iI); - 1 !== II && EI.splice(II, 1)
+ 
+       function xO(OO) {
+         const DO = zO.exec(OO);
+         if (null === DO) return !1;
+         const MO = XO(OO, DO[0].length);
+         return null !== MO && /^\s*;?\s*(?:\/\/.*)?$/.test(OO.slice(MO + 1))
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L275-L358` → after: `L160-L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L160-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/167.js#L160-L174) · [Before (L275-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/167.js#L275-L358)

```diff
-     }
- 
-     function gI() {
-       return mI
-     }
-   },
-   12418: (II, JI, iI) => {
-     function pI(II, JI) {
-       return 0 === II.length ? 0 : II[Math.min(II.length - 1, Math.floor(JI * II.length))]
-     }
- 
-     function rI(II) {
-       return II.toFixed(1)
-     }
-     iI.d(JI, {
-       c: () => rI,
- ... (68 more removed lines; see GitHub link above)
+ 
+       function XO(OO, DO) {
+         let MO = 0,
+           TO = null;
+         for (let SO = DO; SO < OO.length; SO++) {
+           const DO = OO[SO];
+           if (null !== TO) "\\" === DO ? SO++ : DO === TO && (TO = null);
+           else if ('"' === DO || "'" === DO || "`" === DO) TO = DO;
+           else if ("([{".includes(DO)) MO++;
+           else if (")]}".includes(DO)) {
+             if (0 === MO) return SO;
+             MO--
+           }
+         }
+         return null
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L360-L367` → after: `L176-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L176-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/167.js#L176-L196) · [Before (L360-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/167.js#L360-L367)

```diff
-       play() {
-         let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         const JI = this._howl.play(EI.c);
-         II && this._howl.loop(!0, JI);
-         let iI = 1;
-         (0, EI.g)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), JI);
-         const pI = {
-           stop: () => {
+ 
+       function pO(OO) {
+         const DO = OO.replace(/\/\/.*$/, "").trim();
+         return EO.test(DO) && !/[{;]$/.test(DO)
+       }
+ 
+       function wO(OO, DO, MO) {
+         var TO, SO;
+         if (!IO.has(null !== (TO = lO(OO)) && void 0 !== TO ? TO : "") || null === DO.line) return !0;
+         const HO = QO(OO),
+           uO = cO(null !== (SO = null === MO || void 0 === MO ? void 0 : MO.constants) && void 0 !== SO ? SO : []);
+         return null !== HO && CO(HO, DO.line, uO)
+       }
+ 
+       function CO(OO, DO, MO) {
+         var TO, SO;
+ ... (5 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L369-L371` → after: `L198-L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L198-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/167.js#L198-L230) · [Before (L369-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/167.js#L369-L371)

```diff
-             return null === (II = this.liveHowl()) || void 0 === II || II.stop(JI), pI
-           },
-           fade: (II, iI, rI) => {
+             return null !== (DO = aO(OO, MO)) && void 0 !== DO ? DO : OO.replace(/\s+/g, "").replace(/'/g, '"')
+           };
+         for (let QO = 1; QO < Math.max(OO.length, IO.length); QO++) {
+           var LO, gO;
+           const DO = null !== (LO = OO[QO]) && void 0 !== LO ? LO : uO[QO],
+             TO = null !== (gO = IO[QO]) && void 0 !== gO ? gO : uO[QO];
+           if (void 0 === DO || void 0 === TO) return !1;
+           if ((!HO || null === aO(DO, MO)) && kO(DO) !== kO(TO)) return !1
+         }
+         return !0
+       }
+       const ZO = {
+           giveItem: [void 0, void 0, "1"]
+         },
+         KO = {
+           giveItem: 1,
+ ... (17 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L373-L375` → after: `L232-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L232-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/167.js#L232-L240) · [Before (L373-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/167.js#L373-L375)

```diff
-             return null === (mI = this.liveHowl()) || void 0 === mI || mI.fade(II, iI, rI, JI), pI
-           },
-           rate: II => {
+             const MO = OO[1],
+               LO = Object.hasOwn(KO, MO) ? KO[MO] : void 0,
+               gO = void 0 === LO ? null : kO(QO, OO.index + OO[0].length),
+               zO = null === gO || void 0 === LO ? null : aO(gO[LO], HO);
+             if (null === zO) continue;
+             const EO = (null !== (IO = DO.calls) && void 0 !== IO ? IO : []).find((OO => {
+               var DO;
+               return OO.name === MO && (0, SO.j)(OO.where) === TO && (null === (DO = OO.strings[0]) || void 0 === DO ? void 0 : DO.trim().toLowerCase()) === zO.trim().toLowerCase()
+             }));
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L377-L393` → after: `L242-L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L242-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/167.js#L242-L257) · [Before (L377-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/167.js#L377-L393)

```diff
-             return null === (iI = this.liveHowl()) || void 0 === iI || iI.rate(II, JI), pI
-           },
-           stopsAtOnce: () => this._howl.playing(JI) && !this._howl._playLock,
-           isAlive: () => {
-             const II = this._howl._soundById(JI);
-             return !this._loadFailed && !!II && !II._ended
-           },
-           getDurationMs: () => this._howl._soundById(JI) ? 1e3 * this._howl.duration(JI) / this._howl.rate(JI) : 0,
-           getVolume: () => iI * this._volumeMultiplier.getTotalMultipliedVal(),
-           getRelativeVolume: () => iI,
-           setRelativeVolume: II => {
-             if (II > 1) throw new Error("Volume should be <= 1");
-             iI = DI.d.get("soundOnFromAd") ? II : 0;
-             const rI = this.liveHowl();
-             return rI && (0, EI.g)(rI, Math.min(1, iI * this._volumeMultiplier.getTotalMultipliedVal()), JI), pI
-           },
- ... (1 more removed lines; see GitHub link above)
+             if (void 0 !== EO) return {
+               where: EO.where,
+               line: null !== (uO = EO.line) && void 0 !== uO ? uO : null,
+               text: EO.strings[0]
+             }
+           }
+         return null
+       }
+       const jO = 4,
+         eO = 2,
+         yO = 50;
+ 
+       function iO(OO) {
+         var DO, MO;
+         if (null === OO || void 0 === OO) return null;
+         const TO = (null !== (DO = OO.calls) && void 0 !== DO ? DO : []).flatMap((OO => {
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L395-L402` → after: `L259-L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L259-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/167.js#L259-L261) · [Before (L395-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/167.js#L395-L402)

```diff
-               coneInnerAngle: iI,
-               coneOuterAngle: rI = 360,
-               coneOuterGain: mI,
-               distanceModel: EI,
-               maxDistance: gI,
-               panningModel: wI,
-               refDistance: MI,
-               rolloffFactor: uI
+               name: DO,
+               strings: MO,
+               where: TO
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L404-L425` → after: `L263-L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L263-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/167.js#L263-L278) · [Before (L404-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/167.js#L404-L425)

```diff
-             return this._setPannerAttr({
-               id: JI,
-               coneInnerAngle: iI,
-               coneOuterAngle: rI,
-               coneOuterGain: mI,
-               distanceModel: EI,
-               maxDistance: gI,
-               panningModel: wI,
-               refDistance: MI,
-               rolloffFactor: uI
-             }), pI
-           },
-           setPosition: II => {
-             var iI;
-             return null === (iI = this.liveHowl()) || void 0 === iI || iI.pos(II[2], II[1], II[0], JI), pI
-           },
- ... (6 more removed lines; see GitHub link above)
+             return "onPlayerJoin" !== (0, SO.j)(TO) || void 0 === MO[0] ? [] : "giveItem" === DO ? [MO[0]] : "applyEffect" === DO ? [`the ${MO[0]} effect`] : []
+           })),
+           HO = (null !== (MO = OO.messages) && void 0 !== MO ? MO : []).filter((OO => {
+             let {
+               where: DO
+             } = OO;
+             return "onPlayerJoin" === (0, SO.j)(DO)
+           })).slice(0, eO).map((OO => {
+             let {
+               text: DO
+             } = OO;
+             return JSON.stringify(DO.length > yO ? `${DO.slice(0,yO-1).trimEnd()}\u2026` : DO)
+           })),
+           IO = [...new Set(TO)].slice(0, jO),
+           uO = [...0 === IO.length ? [] : [`gives ${YO(IO)}`], ...0 === HO.length ? [] : [`says ${YO(HO)}`]];
+         return 0 === uO.length ? null : uO.join(", and ")
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L427-L428` → after: `L280-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L280-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/167.js#L280-L283) · [Before (L427-L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/167.js#L427-L428)

```diff
-       liveHowl() {
-         return this._unloaded ? null : this._howl
+ 
+       function YO(OO) {
+         var DO;
+         return OO.length <= 1 ? null !== (DO = OO[0]) && void 0 !== DO ? DO : "" : `${OO.slice(0,-1).join(", ")} and ${OO[OO.length-1]}`
```
