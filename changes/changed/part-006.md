# Changed — Bundle Modifications Report (Part 006 / 083)

- **Updated at**: `2026-12-17T00:52 JST`
- **Part**: `6 / 83` (**303** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 005](part-005.md) · [Part 007 →](part-007.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/146.js` (f5x29.8b65fa83 → kqlyxh.90a31328 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/146.js` (78 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af)

#### 22. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L1074-L1115` → after: `L262-L265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L262-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/146.js#L262-L265) · [Before (L1074-L1115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/146.js#L1074-L1115)

```diff
-             className: "MapVoteHeader",
-             children: [(0, RD.jsx)("span", {
-               className: "MapVoteTitle",
-               children: ED("clientGameLobby:voteTitle")
-             }), (0, RD.jsx)("span", {
-               className: "MapVoteHint",
-               children: ED("clientGameLobby:voteHint")
-             }), aD && (0, RD.jsx)(pD.b, {
-               title: ED("hyperMapVote:popupTitle"),
-               compact: !0,
-               analyticsClick: {
-                 id: "map_vote.get_hyper",
-                 value: "strip"
-               },
-               touchPressOn: "pointerup",
-               onClick: () => {
- ... (26 more removed lines; see GitHub link above)
+             className: "CreateCustomLobbySuccessTitle FullyFancyText AnimFadeInScaleUp",
+             children: [(0, VI.jsx)(CI.d, {
+               name: "check"
+             }), (0, VI.jsx)(qI.c, {})]
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L1117-L1127` → after: `L267-L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L267-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/146.js#L267-L271) · [Before (L1117-L1127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/146.js#L1117-L1127)

```diff
-             className: "MapVoteCards",
-             hidden: GJ.pickerOpen,
-             style: {
-               "--map-cards": LD.length
-             },
-             children: LD.map(((DD, JD) => (0, RD.jsx)(hJ, {
-               map: DD,
-               chance: (0, xD.n)(LD, JD),
-               mine: IJ === DD[0],
-               onVote: DD => {
-                 VD.vote(DD), eJ()
+             className: "CreateCustomLobbySuccessButtons AnimFadeInScaleUp",
+             children: (0, VI.jsx)(eI.p, {
+               padDefaultFocus: !0,
+               onClick: () => {
+                 (0, HI.k)("worldCreation"), fI((0, LI.d)(WI, UI.baseOptions.name))
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L1129-L1191` → after: `L273-L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L273-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/146.js#L273-L275) · [Before (L1129-L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/146.js#L1129-L1191)

```diff
-               showHeads: !wD,
-               imageDir: bD,
-               mutationLabel: TD(DD[3]),
-               addShown: rJ
-             }, DD[0])))
-           })]
-         })
-       })
-     }
- 
-     function hJ(DD) {
-       let {
-         map: JD,
-         chance: FD,
-         mine: sD,
-         onVote: xD,
- ... (47 more removed lines; see GitHub link above)
+               children: oI("homePage:joinLobbyName", {
+                 lobbyName: UI.baseOptions.name
+               })
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L1194-L1202` → after: `L278-L497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L278-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/146.js#L278-L497) · [Before (L1194-L1202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/146.js#L1194-L1202)

```diff
-         }), (0, RD.jsxs)("div", {
-           className: "MapVoteCardInfo",
-           children: [(0, RD.jsx)("span", {
-             className: "MapVoteCardName",
-             children: rD
-           }), (0, RD.jsxs)("span", {
-             className: "MapVoteCardVotes",
-             children: [LD.length, (0, RD.jsx)(uD.e, {
-               name: "user"
+         }), (0, VI.jsx)(NI.e, {
+           locked: rJ,
+           children: (0, VI.jsxs)("div", {
+             className: "CreateCustomLobbyFields",
+             children: [!YI && mJ, YI && (0, VI.jsxs)("div", {
+               className: "BloxdForm",
+               children: [(0, VI.jsx)("div", {
+                 className: "SectionTitle",
+                 children: oI("customLobby:generalOptions")
+               }), (0, VI.jsxs)(pI.d, {
+                 level: 2,
+                 className: "SectionBody",
+                 children: [mJ, (0, VI.jsx)(ZI.g, {
+                   label: "customLobby:visibility",
+                   circleInfoText: oI("customLobby:visibilityDescription"),
+                   disabled: "Enter" !== sI,
+ ... (204 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L1213-L1219` → after: `L501-L531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L501-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/146.js#L501-L531) · [Before (L1213-L1219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/146.js#L1213-L1219)

```diff
-           className: "MapVoteCardFooter",
-           children: [dD && (0, RD.jsx)(rJ, {
-             voters: LD
-           }), (0, RD.jsx)("span", {
-             className: "MapVoteCardChance",
-             children: yD("clientGameLobby:chance", {
-               percent: FD
+           className: "CreateCustomLobbyFooter",
+           children: [(0, VI.jsx)(eI.p, {
+             className: "CreateCustomLobbyButton",
+             padDefaultFocus: !0,
+             loading: "Enter" !== sI,
+             onClick: () => {
+               !async function() {
+                 if ("Enter" === sI) {
+                   tI("Loading"), TI("");
+                   try {
+                     await kI.d.createCustomLobby(UI), tI("Success")
+                   } catch (II) {
+                     TI(II.message), console.error(II.message), tI("Enter")
+                   }
+                 }
+               }()
+ ... (15 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L1228` → after: `L553-L554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L553-L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/146.js#L553-L554) · [Before (L1228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/146.js#L1228)

```diff
-         voters: JD
+         locked: JI,
+         children: iI
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L1230-L1239` → after: `L556-L565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L556-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/146.js#L556-L565) · [Before (L1230-L1239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/146.js#L1230-L1239)

```diff
-       const FD = (0, qD.l)("players");
-       return (0, RD.jsx)("span", {
-         className: "MapVoteCardHeads",
-         children: JD.slice(0, tJ).map((DD => {
-           var JD;
-           const kD = null === (JD = FD.byId[DD]) || void 0 === JD ? void 0 : JD.cosmetics;
-           return kD && (0, RD.jsx)(yD.b, {
-             cosmetics: kD
-           }, DD)
-         }))
+       const pI = (0, mI.useRef)(null),
+         wI = (0, EI.e)(pI, "y");
+       return (0, gI.jsx)("div", {
+         ref: pI,
+         className: rI()("CreateCustomLobbyBody", {
+           CreateCustomLobbyBodyMoreAbove: wI.before,
+           CreateCustomLobbyBodyMoreBelow: wI.after
+         }),
+         "data-pad-ignore": JI || void 0,
+         children: iI
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L1243` → after: `L569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/146.js#L569) · [Before (L1243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/146.js#L1243)

```diff
-   66332: (DD, JD, FD) => {
+   38291: (II, JI, iI) => {
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L1245-L1247` → after: `L571-L572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L571-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/146.js#L571-L572) · [Before (L1245-L1247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/146.js#L1245-L1247)

```diff
-       j: () => eD,
-       e: () => hD,
-       f: () => yD
+       c: () => kI,
+       e: () => PI
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L1249-L1258` → after: `L574-L582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L574-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/146.js#L574-L582) · [Before (L1249-L1258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/146.js#L1249-L1258)

```diff
-     var kD = FD(1319),
-       sD = FD.n(kD),
-       UD = FD(1788),
-       xD = FD(1530),
-       dD = FD(1862),
-       uD = FD(6738),
-       pD = FD(7663),
-       zD = FD(4181),
-       jD = FD(66335),
-       tD = FD(1349);
+     var pI = iI(66),
+       rI = iI(1857),
+       mI = iI(1566),
+       EI = iI(2021),
+       gI = iI(6557),
+       wI = iI(7989),
+       MI = iI(1639),
+       uI = iI(1674),
+       xI = iI(1453);
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L1262-L1268` → after: `L586-L590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L586-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/146.js#L586-L590) · [Before (L1262-L1268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/146.js#L1262-L1268)

```diff
-         titleId: JD,
-         title: FD,
-         meta: kD,
-         leading: pD,
-         className: jD,
-         children: eD,
-         footer: yD
+         loading: JI,
+         schematics: iI,
+         onSchematicPicked: pI,
+         selectedSchematicIdList: rI = [],
+         disableAutoExport: wI
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L1270-L1304` → after: `L592-L617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L592-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/146.js#L592-L617) · [Before (L1270-L1304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/146.js#L1270-L1304)

```diff
-       return (0, tD.jsx)(uD.d, {
-         close: zD.m,
-         togglePointerLock: !1,
-         className: "MatchBoardOverlay",
-         children: (0, tD.jsxs)(xD.e, {
-           as: "section",
-           level: 3,
-           surface: "page",
-           className: sD()("MatchBoard", jD),
-           role: "dialog",
-           "aria-modal": "true",
-           "aria-labelledby": JD,
-           children: [(0, tD.jsxs)("header", {
-             className: "MatchBoardHeader",
-             children: [pD, (0, tD.jsxs)("h2", {
-               id: JD,
- ... (19 more removed lines; see GitHub link above)
+       const {
+         t: MI
+       } = (0, mI.D)();
+       return (0, xI.jsxs)("div", {
+         className: "SchematicList",
+         children: [JI && (0, xI.jsx)(EI.d, {}), !JI && 0 === iI.length && (0, xI.jsx)("div", {
+           className: "NoSchematicsText",
+           children: MI("worldBuilder:noSavedSchematic")
+         }), !JI && iI.map((II => (0, xI.jsx)(gI.f, {
+           source: {
+             type: "schematic",
+             schematic: II
+           },
+           gameWidth: "25%",
+           useLongRatio: !0,
+           onClick: () => {
+ ... (10 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L1310-L1316` → after: `L623-L625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L623-L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/146.js#L623-L625) · [Before (L1310-L1316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/146.js#L1310-L1316)

```diff
-         columns: JD,
-         teamStyle: FD,
-         rows: kD,
-         getRowKey: UD,
-         renderRow: dD,
-         className: uD,
-         card: zD = !1
+         ownedSchematics: JI,
+         currentWorldSchematicId: iI,
+         onClose: rI
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L1318-L1336` → after: `L627-L664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L627-L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/146.js#L627-L664) · [Before (L1318-L1336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/146.js#L1318-L1336)

```diff
-       const jD = (0, tD.jsx)(pD.b, {
-         className: sD()("MatchBoardTable", {
-           Team: void 0 !== FD
-         }),
-         columns: JD,
-         rows: kD,
-         getRowKey: UD,
-         renderRow: dD
-       });
-       return zD ? (0, tD.jsx)(xD.e, {
-         level: 2,
-         surface: "content",
-         className: sD()("MatchBoardColumn", uD),
-         style: FD,
-         children: jD
-       }) : (0, tD.jsx)("div", {
- ... (3 more removed lines; see GitHub link above)
+       const {
+         t: EI
+       } = (0, mI.D)(), [gI, eI] = (0, pI.useState)(null);
+       return (0, xI.jsxs)("div", {
+         className: "SchematicListWindow",
+         children: [null === gI && (0, xI.jsxs)(xI.Fragment, {
+           children: [(0, xI.jsx)(uI.b, {
+             role: "heading",
+             "aria-level": 1,
+             children: EI("worldBuilder:schematicList")
+           }), (0, xI.jsxs)("div", {
+             className: "SchematicPopupBody",
+             children: [(0, xI.jsx)("h2", {
+               className: "SchematicPopupSubtitle",
+               children: EI("worldBuilder:clickSchematicForOptions")
+             }), (0, xI.jsx)(MI.d, {
+ ... (22 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L1342-L1349` → after: `L670-L672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L670-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/146.js#L670-L672) · [Before (L1342-L1349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/146.js#L1342-L1349)

```diff
-         playerId: JD,
-         name: FD,
-         mine: kD,
-         dead: UD,
-         values: xD,
-         lead: dD,
-         note: uD,
-         style: pD
+         ownedSchematics: JI,
+         currentWorldSchematicId: iI,
+         onClose: pI
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L1351-L1354` → after: `L674-L678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L674-L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/146.js#L674-L678) · [Before (L1351-L1354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/146.js#L1351-L1354)

```diff
-       return (0, tD.jsxs)("tr", {
-         className: sD()({
-           Mine: kD,
-           Dead: UD
+       rI.NotificationProvider.showCustomPopup({
+         body: II => (0, xI.jsx)(eI, {
+           ownedSchematics: JI,
+           currentWorldSchematicId: iI,
+           onClose: II
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L1356-L1372` → after: `L680-L682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L680-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/146.js#L680-L682) · [Before (L1356-L1372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/146.js#L1356-L1372)

```diff
-         style: pD,
-         children: [(0, tD.jsx)("td", {
-           children: (0, tD.jsxs)("span", {
-             className: "MatchBoardName",
-             children: [dD, (0, tD.jsx)(jD.c, {
-               playerId: JD
-             }), (0, tD.jsx)("span", {
-               className: "MatchBoardNameText",
-               children: FD
-             }), uD && (0, tD.jsx)("small", {
-               className: "MatchBoardNote",
-               children: uD
-             })]
-           })
-         }), xD.map(((DD, JD) => (0, tD.jsx)("td", {
-           children: DD
- ... (1 more removed lines; see GitHub link above)
+         middleScreenPopupClassName: "SchematicPopup",
+         onClose: pI,
+         unlockPointerKey: "schematicListPopup"
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L1376` → after: `L686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/146.js#L686) · [Before (L1376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/146.js#L1376)

```diff
-   66411: (DD, JD, FD) => {
+   7969: (II, JI, iI) => {
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L1380` → after: `L690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/146.js#L690) · [Before (L1380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/146.js#L1380)

```diff
-     var kD = FD(1319),
+     var pI = iI(1427),
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L1382-L1385` → after: `L692-L698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L692-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/146.js#L692-L698) · [Before (L1382-L1385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/146.js#L1382-L1385)

```diff
-       UD = FD(1788),
-       xD = FD(1349);
-     const dD = 19,
-       uD = 2 * Math.PI * dD;
+       mI = iI(1908),
+       EI = iI(2021),
+       gI = iI(5288),
+       wI = iI(870),
+       MI = iI(5222),
+       uI = iI(6590),
+       xI = iI(1453);
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L1389-L1392` → after: `L702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/146.js#L702) · [Before (L1389-L1392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/146.js#L1389-L1392)

```diff
-         secondsLeft: JD,
-         totalSeconds: FD,
-         done: kD,
-         className: pD
+         game: JI
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L1394` → after: `L704-L707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L704-L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/146.js#L704-L707) · [Before (L1394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/146.js#L1394)

```diff
-       const zD = FD > 0 ? Math.min(1, JD / FD) : 0;
+       const iI = (0, wI.is99NightsCrazyGamesBundle)() ? "large" : "small",
+         pI = (0, MI.e)(JI, iI),
+         kI = (0, gI.c)(pI),
+         eI = void 0 !== kI.blurhash;
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L1396-L1416` → after: `L709-L724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L709-L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/146.js#L709-L724) · [Before (L1396-L1416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/146.js#L1396-L1416)

```diff
-         className: sD()("MatchCountdownRing", pD),
-         children: [(0, xD.jsxs)("svg", {
-           viewBox: "0 0 44 44",
-           children: [(0, xD.jsx)("circle", {
-             className: "MatchCountdownRingTrack",
-             cx: "22",
-             cy: "22",
-             r: dD
-           }), (0, xD.jsx)("circle", {
-             className: "MatchCountdownRingFill",
-             cx: "22",
-             cy: "22",
-             r: dD,
-             strokeDasharray: uD,
-             strokeDashoffset: uD * (1 - (kD ? 0 : zD))
-           })]
- ... (5 more removed lines; see GitHub link above)
+         className: "SchematicImageContainer",
+         children: [kI.isLoading && !eI && (0, xI.jsx)(EI.d, {
+           loaderType: "Secondary"
+         }), !kI.failed && (null !== kI.src || eI) && (0, xI.jsx)("div", {
+           className: rI()("SchematicImage", uI.g, {
+             SchematicImageFadeIn: kI.fadeIn && !eI
+           }),
+           style: (0, uI.e)(kI),
+           children: (0, xI.jsx)(uI.d, {
+             image: kI
+           })
+         }), kI.failed && (0, xI.jsx)("div", {
+           className: "SchematicImageError",
+           children: (0, xI.jsx)(mI.d, {
+             name: "face-dizzy"
+           })
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L1421` → after: `L729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/146.js#L729) · [Before (L1421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/146.js#L1421)

```diff
-   66403: (DD, JD, FD) => {
+   8070: (II, JI, iI) => {
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L1423` → after: `L731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/146.js#L731) · [Before (L1423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/146.js#L1423)

```diff
-       b: () => uD
+       c: () => LI
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L1425-L1429` → after: `L733-L745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L733-L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/146.js#L733-L745) · [Before (L1425-L1429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/146.js#L1425-L1429)

```diff
-     var kD = FD(1788),
-       sD = FD(1530),
-       UD = FD(66411),
-       xD = FD(66335),
-       dD = FD(1349);
+     var pI = iI(66),
+       rI = iI(1427),
+       mI = iI.n(rI),
+       EI = iI(8028),
+       gI = iI(2021),
+       wI = iI(1566),
+       MI = iI(6179),
+       uI = iI(6345),
+       xI = iI(1908),
+       kI = iI(6187),
+       eI = iI(8077),
+       PI = iI(8083),
+       DI = iI(1453);
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L1433-L1437` → after: `L749-L753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L749-L753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/146.js#L749-L753) · [Before (L1433-L1437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/146.js#L1433-L1437)

```diff
-         killerId: JD,
-         eyebrow: FD,
-         title: uD,
-         detail: pD,
-         state: zD
+         folderName: JI,
+         onTexturePackUpdated: rI,
+         disabled: LI = !1,
+         maxFileSizeMb: XI,
+         packOwner: HI
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L1439-L1452` → after: `L755-L823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L755-L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/146.js#L755-L823) · [Before (L1439-L1452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/146.js#L1439-L1452)

```diff
-       return (0, dD.jsxs)(sD.e, {
-         level: 3,
-         surface: "panel",
-         className: "MatchDeathKiller",
-         children: [null !== JD && (0, dD.jsx)("div", {
-           className: "MatchDeathHead",
-           children: (0, dD.jsx)(xD.c, {
-             playerId: JD
-           })
-         }), null === JD && (0, dD.jsx)("div", {
-           className: "MatchDeathHead MatchDeathSkull",
-           children: (0, dD.jsx)(kD.e, {
-             name: "skull"
-           })
+       const {
+         t: qI
+       } = (0, wI.D)(), [hI, ZI] = (0, pI.useState)(!1), [KI, yI] = (0, pI.useState)(null), [cI, nI] = (0, pI.useState)(null), CI = (0, pI.useRef)(null);
+       async function FI(II) {
+         ZI(!0);
+         try {
+           const JI = await (0, MI.n)(II);
+           if ("customGame" === HI && (0, uI.n)(JI)) return void yI(qI(uI.e));
+           if (void 0 !== XI) {
+             const II = JSON.stringify(JI).length / 1048576;
+             if (II > XI) return void yI(qI("customTexturePack:packTooBig", {
+               size: II.toFixed(1),
+               max: XI
+             }))
+           }
+           yI(null), nI(null), rI(JI), CI.current = JI,
+ ... (53 more added lines; see GitHub link above)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L1454-L1460` → after: `L825-L834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L825-L834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/146.js#L825-L834) · [Before (L1454-L1460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/146.js#L1454-L1460)

```diff
-           className: "MatchDeathWho",
-           children: [FD && (0, dD.jsx)("div", {
-             className: "MatchDeathEyebrow SmallTextBold",
-             children: FD
-           }), (0, dD.jsx)("div", {
-             className: "MatchDeathName FullyFancyText",
-             children: uD
+           ...NI({
+             className: mI()("CustomTextureFolderUpload", {
+               ActiveDrag: VI,
+               Disabled: LI
+             })
+           }),
+           children: [(0, DI.jsx)("input", {
+             ...AI({
+               webkitdirectory: "true"
+             })
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L1462-L1463` → after: `L836-L863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L836-L863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/146.js#L836-L863) · [Before (L1462-L1463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/146.js#L1462-L1463)

```diff
-             className: "MatchDeathDetail SmallTextBold",
-             children: pD
+             className: "CustomTextureFolderUploadLoading",
+             children: (0, DI.jsx)(gI.d, {})
+           }), !hI && !VI && JI && (0, DI.jsxs)(DI.Fragment, {
+             children: [(0, DI.jsx)("div", {
+               className: "CustomTextureFolderUploadIcon Active",
+               children: (0, DI.jsx)(xI.d, {
+                 name: "folder-image"
+               })
+             }), (0, DI.jsx)("div", {
+               className: "CustomTextureFolderUploadInstructions Active",
+               children: JI
+             })]
+           }), !hI && (VI || !JI) && (0, DI.jsxs)(DI.Fragment, {
+             children: [(0, DI.jsx)("div", {
+               className: "CustomTextureFolderUploadIcon",
+               children: (0, DI.jsx)(xI.d, {
+ ... (12 more added lines; see GitHub link above)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L1473` → after: `L869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/146.js#L869) · [Before (L1473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/146.js#L1473)

```diff
-   66335: (DD, JD, FD) => {
+   8083: (II, JI, iI) => {
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L1476-L1480` → after: `L872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/146.js#L872) · [Before (L1476-L1480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/146.js#L1476-L1480)

```diff
-       d: () => rD,
-       h: () => hD,
-       i: () => eD,
-       k: () => yD,
-       n: () => jD
+       e: () => MI
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L1483-L1489` → after: `L875-L879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L875-L879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/146.js#L875-L879) · [Before (L1483-L1489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/146.js#L1483-L1489)

```diff
-       sD = FD(1319),
-       UD = FD.n(sD),
-       xD = FD(2772),
-       dD = FD(4108),
-       uD = FD(1530),
-       pD = FD(1508),
-       zD = FD(1349);
+       rI = iI(2008),
+       mI = iI(1566),
+       EI = iI(114),
+       gI = iI(6138),
+       wI = iI(1453);
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L1492-L1493` → after: `L882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/146.js#L882) · [Before (L1492-L1493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/146.js#L1492-L1493)

```diff
-       const DD = (0, xD.l)("hiddenPlayerNames");
-       return (0, kD.useCallback)((JD => "" === JD ? "" : (0, pD.f)(JD, DD)), [DD])
+       return !(0, EI.isMobile)()
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L1499` → after: `L887-L889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L887-L889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/146.js#L887-L889) · [Before (L1499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/146.js#L1499)

```diff
-         playerId: FD
+         disabled: JI,
+         openFolderPicker: iI,
+         onFiles: EI
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L1501-L1503` → after: `L891-L916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L891-L916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/146.js#L891-L916) · [Before (L1501-L1503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/146.js#L1501-L1503)

```diff
-       const kD = null === (JD = (0, xD.l)("players").byId[FD]) || void 0 === JD ? void 0 : JD.cosmetics;
-       return (0, zD.jsx)(dD.b, {
-         cosmetics: null !== kD && void 0 !== kD ? kD : {}
+       const {
+         t: uI
+       } = (0, mI.D)(), xI = (0, pI.useRef)(null);
+       return (0, wI.jsxs)("div", {
+         className: "PackPickButtons",
+         "data-pad-mouse-only": !0,
+         children: [(0, wI.jsx)("input", {
+           ref: xI,
+           type: "file",
+           accept: ".zip,application/zip",
+           hidden: !0,
+           onChange: function(II) {
+             const JI = Array.from(II.target.files);
+             II.target.value = "", EI(JI)
+           }
+         }), MI() && (0, wI.jsx)(rI.g, {
+ ... (10 more added lines; see GitHub link above)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L1508-L1512` → after: `L939-L987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L939-L987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/146.js#L939-L987) · [Before (L1508-L1512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/146.js#L1508-L1512)

```diff
-       return (0, xD.h)("players", (DD => DD.localId))
-     }
- 
-     function yD() {
-       return (0, xD.h)("connectedGame", (DD => DD.replay))
+       var II;
+       const [, JI] = (0, mI.useReducer)((II => II + 1), 0);
+ 
+       function iI(II) {
+         uI.c.setFromJson(II, "player");
+         const iI = uI.c.saveTexturePack(),
+           pI = uI.c.toJson();
+         iI.then((II => {
+           II && (0, eI.c)(pI)
+         })), JI()
+       }
+       async function EI(II) {
+         if (uI.c.getId() !== II.metaData.id) {
+           if (uI.c.getId() === rI.o.CUSTOM && uI.c.getFromFolderName()) {
+             const II = xI.NotificationProvider.showPromptPopup({
+               title: "settingsMenu:loseChangesTitle",
+ ... (33 more added lines; see GitHub link above)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L1517-L1521` → after: `L992-L995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L992-L995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/146.js#L992-L995) · [Before (L1517-L1521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/146.js#L1517-L1521)

```diff
-         icon: JD,
-         value: FD,
-         label: kD,
-         gold: sD = !1,
-         surface: xD
+         id: JI,
+         isSelected: iI,
+         setSelected: EI,
+         disabled: uI = !1
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L1523-L1533` → after: `L997-L1029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L997-L1029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/146.js#L997-L1029) · [Before (L1523-L1533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/146.js#L1523-L1533)

```diff
-       return (0, zD.jsxs)(uD.e, {
-         level: 2,
-         surface: xD,
-         className: "MatchStat",
-         children: [(0, zD.jsxs)("b", {
-           className: UD()("FullyFancyText", {
-             Gold: sD
-           }),
-           children: [JD, FD]
-         }), (0, zD.jsx)("span", {
-           className: "SmallTextBold",
+       const [xI, kI] = (0, mI.useState)(!0), [eI, DI] = (0, mI.useState)(""), [LI, XI] = (0, mI.useState)(""), [HI, qI] = (0, mI.useState)(""), hI = (0, mI.useRef)({});
+       return (0, mI.useEffect)((() => {
+         (0, pI.l)(JI).then((II => {
+           var JI;
+           II && (hI.current = II, kI(!1), DI(hI.current.metaData.name), XI(hI.current.metaData.author), qI(null !== (JI = hI.current.metaData.previewImage) && void 0 !== JI ? JI : ""))
+         })).catch((II => {
+           console.warn(`Failed to fetch texture pack ${JI}`, II)
+         }))
+       }), [JI]), (0, PI.jsxs)(wI.d, {
+         level: 3,
+         "data-pad-focusable": !0,
+         "aria-disabled": uI || void 0,
+         className: gI()("TexturePack", {
+           Selected: iI,
+           Custom: JI === rI.o.CUSTOM,
+           Disabled: uI
+ ... (17 more added lines; see GitHub link above)
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L1549` → after: `L1035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR1035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L1035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/146.js#L1035) · [Before (L1549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/146.js#L1549)

```diff
-   66395: (DD, JD, FD) => {
+   8077: (II, JI, iI) => {
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L1551` → after: `L1037-L1039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR1037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L1037-L1039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/146.js#L1037-L1039) · [Before (L1551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/146.js#L1551)

```diff
-       e: () => UD
+       c: () => gI,
+       g: () => EI,
+       j: () => mI
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L1553-L1554` → after: `L1041-L1049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR1041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L1041-L1049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/146.js#L1041-L1049) · [Before (L1553-L1554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/146.js#L1553-L1554)

```diff
-     var kD = FD(66),
-       sD = FD(4181);
+     var pI = iI(5837);
+     const rI = [II => II.strict ? "strict" : "nonStrict", II => II.program];
+ 
+     function mI(II, JI) {
+       let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+       const pI = {};
+       for (const rI in iI) pI[rI] = `\0${rI}\0`;
+       return II(JI, pI).replace(/\0(\w+)\0/g, ((II, JI) => iI[JI]))
+     }
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L1557-L1563` → after: `L1052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR1052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L1052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/146.js#L1052) · [Before (L1557-L1563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/146.js#L1557-L1563)

```diff
-       (0, kD.useEffect)((() => {
-         if (!DD) return;
-         const JD = (0, sD.E)(sD.B);
-         return () => {
-           JD(), (0, sD.k)()
-         }
-       }), [DD])
+       return null === II.file ? null : II.line > 0 ? `${II.file}:${II.line}` : II.file
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L1574-L1575` → after: `L1055-L1059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR1055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L1055-L1059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/146.js#L1055-L1059) · [Before (L1574-L1575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/146.js#L1574-L1575)

```diff
-     function UD(DD, JD) {
-       return DD >= JD - sD
+     function gI(II) {
+       const JI = new Map(II.map((II => [wI(II).join("."), II])));
+       if (0 === JI.size) return [];
+       const iI = uI([...JI.values()]);
+       return 0 === iI[0].length ? [] : iI
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L1578-L1587` → after: `L1062-L1078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR1062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L1062-L1078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/146.js#L1062-L1078) · [Before (L1578-L1587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/146.js#L1578-L1587)

```diff
-     function xD(DD, JD) {
-       var FD;
-       const sD = (0, kD.useRef)(performance.now()),
-         xD = (0, kD.useRef)(JD);
-       !JD && xD.current && (sD.current = performance.now()), xD.current = JD;
-       const dD = (0, kD.useRef)(null);
-       return DD && UD(DD.at, sD.current) && (dD.current = {
-         diedAt: sD.current,
-         wire: DD.wire
-       }), (null === (FD = dD.current) || void 0 === FD ? void 0 : FD.diedAt) === sD.current ? dD.current.wire : null
+     function wI(II) {
+       return rI.map((JI => JI(II)))
+     }
+     const MI = rI.map((II => new Set(pI.g.map(II)).size));
+ 
+     function uI(II) {
+       const JI = rI.map((JI => new Set(II.map(JI)))),
+         iI = JI.reduce(((II, JI) => II * JI.size), 1),
+         pI = JI.every(((II, JI) => 1 === II.size || II.size === MI[JI]));
+       if (iI === II.length && pI) return [rI.filter(((II, iI) => 1 === JI[iI].size)).map((JI => JI(II[0])))];
+       let mI = null;
+       for (let EI = 0; EI < rI.length; EI++) {
+         if (1 === JI[EI].size) continue;
+         const iI = xI(II, rI[EI]).flatMap(uI);
+         (null === mI || iI.length < mI.length) && (mI = iI)
+       }
+ ... (1 more added lines; see GitHub link above)
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L1602` → after: `L1082-L1088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR1082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L1082-L1088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/146.js#L1082-L1088) · [Before (L1602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/146.js#L1602)

```diff
-       (0, kD.e)(null === JD ? null : DD, JD, sD)
+       const iI = new Map;
+       for (const rI of II) {
+         var pI;
+         const II = JI(rI);
+         iI.set(II, [...null !== (pI = iI.get(II)) && void 0 !== pI ? pI : [], rI])
+       }
+       return [...iI.values()]
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L1605` → after: `L1091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR1091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L1091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/146.js#L1091) · [Before (L1605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/146.js#L1605)

```diff
-   66364: (DD, JD, FD) => {
+   38295: (II, JI, iI) => {
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L1607` → after: `L1093-L1094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR1093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L1093-L1094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/146.js#L1093-L1094) · [Before (L1607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/146.js#L1607)

```diff
-       e: () => dD
+       d: () => uI,
+       h: () => xI
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L1609-L1612` → after: `L1096-L1102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR1096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L1096-L1102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/146.js#L1096-L1102) · [Before (L1609-L1612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/146.js#L1609-L1612)

```diff
-     var kD = FD(66),
-       sD = FD(39071),
-       UD = FD(22),
-       xD = FD(2481);
+     var pI = iI(1639),
+       rI = (iI(66), iI(1427)),
+       mI = iI.n(rI),
+       EI = iI(7172),
+       gI = iI(453),
+       wI = iI(1566),
+       MI = iI(1453);
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L1614-L1653` → after: `L1104-L1139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR1104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L1104-L1139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/146.js#L1104-L1139) · [Before (L1614-L1653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/146.js#L1614-L1653)

```diff
-     function dD(DD, JD, FD, dD) {
-       const uD = (0, kD.useRef)(dD);
-       uD.current = dD, (0, kD.useLayoutEffect)((() => {
-         if (!DD) return;
-         const {
-           offsetVar: JD,
-           gapRem: kD,
-           find: dD,
-           watch: pD
-         } = FD, zD = DD => {
-           const FD = null === DD ? "" : `${DD}px`;
-           document.body.style.getPropertyValue(JD) !== FD && (document.body.style.setProperty(JD, FD), UD.h.zj(sD.e))
-         }, jD = new ResizeObserver((() => {
-           eD()
-         }));
-         jD.observe(DD);
- ... (24 more removed lines; see GitHub link above)
+     function uI(II) {
+       let {
+         value: JI,
+         onChange: iI,
+         showAll: rI,
+         disabled: uI = !1
+       } = II;
+       const {
+         t: xI
+       } = (0, wI.D)();
+       return (0, MI.jsxs)("div", {
+         className: mI()("BloxdForm GamemodeForm", {
+           BasicOptions: !rI
+         }),
+         children: [(0, MI.jsx)("div", {
+           className: "SectionTitle",
+ ... (20 more added lines; see GitHub link above)
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L1663-L1671` → after: `L1143-L1179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR1143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L1143-L1179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/146.js#L1143-L1179) · [Before (L1663-L1671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/146.js#L1663-L1671)

```diff
-       const [JD, FD] = (0, kD.useReducer)((DD => DD + 1), 0);
-       (0, kD.useEffect)((() => {
-         const JD = DD - performance.now();
-         if (0 === DD || JD <= 0) return;
-         const kD = window.setTimeout(FD, Math.ceil(JD));
-         return () => {
-           window.clearTimeout(kD)
-         }
-       }), [DD, JD])
+       let {
+         mapTypes: JI,
+         value: iI,
+         onChange: rI,
+         showAll: uI,
+         disabled: xI = !1,
+         children: kI
+       } = II;
+       const {
+         t: eI
+       } = (0, wI.D)();
+       return (0, MI.jsxs)("div", {
+         className: mI()("BloxdForm MapTypeForm", {
+           BasicOptions: !uI
+         }),
+         children: [(0, MI.jsx)("div", {
+ ... (21 more added lines; see GitHub link above)
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L1674-L1688` → after: `L1182-L1203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR1182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L1182-L1203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/146.js#L1182-L1203) · [Before (L1674-L1688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/146.js#L1674-L1688)

```diff
-   66356: (DD, JD, FD) => {
-     FD.d(JD, {
-       c: () => xD
-     });
-     var kD = FD(39071),
-       sD = FD(66364);
-     const UD = {
-       offsetVar: "--clientGameToastsOffset",
-       gapRem: .6,
-       find: DD => {
-         const JD = document.querySelector(kD.h);
-         return JD && (0, kD.z)(JD, DD) ? JD : null
-       },
-       watch: kD.h
-     };
+   8096: (II, JI, iI) => {
+     function pI(II, JI) {
+       return EI(II, JI)
+     }
+ 
+     function rI(II, JI) {
+       return EI(mI(II), mI(JI))
+     }
+ 
+     function mI(II) {
+       var JI, iI, pI, rI, mI;
+       return {
+         textureOverrides: null !== (JI = II.textureOverrides) && void 0 !== JI ? JI : {},
+         modelOverrides: null !== (iI = II.modelOverrides) && void 0 !== iI ? iI : {},
+         skyBoxes: null !== (pI = II.skyBoxes) && void 0 !== pI ? pI : {},
+         customCss: null !== (rI = II.customCss) && void 0 !== rI ? rI : {
+ ... (6 more added lines; see GitHub link above)
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L1690-L1693` → after: `L1205-L1211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR1205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L1205-L1211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/146.js#L1205-L1211) · [Before (L1690-L1693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/146.js#L1690-L1693)

```diff
-     function xD(DD, JD, FD) {
-       (0, sD.e)(DD, JD, UD, FD && (DD => {
-         FD(null !== DD && (0, kD.C)(DD.part, DD.rect))
-       }))
+     function EI(II, JI) {
+       if (II === JI) return !0;
+       if ("object" !== typeof II || "object" !== typeof JI || null === II || null === JI || Array.isArray(II) !== Array.isArray(JI)) return !1;
+       const iI = II,
+         pI = JI,
+         rI = Object.keys(iI);
+       return rI.length === Object.keys(pI).length && rI.every((II => Object.prototype.hasOwnProperty.call(pI, II) && EI(iI[II], pI[II])))
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L1696` → after: `L1218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR1218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L1218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/146.js#L1218) · [Before (L1696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/146.js#L1696)

```diff
-   41707: (DD, JD, FD) => {
+   8092: (II, JI, iI) => {
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L1701-L1723` → after: `L1223-L1229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR1223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L1223-L1229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/146.js#L1223-L1229) · [Before (L1701-L1723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/146.js#L1701-L1723)

```diff
-     var kD = FD(66);
-     class sD {
-       constructor() {
-         this.value = null, this.listeners = new Set
-       }
-       set(DD) {
-         if (DD !== this.value) {
-           this.value = DD;
-           for (const DD of this.listeners) DD()
-         }
-       }
-       claim(DD) {
-         return this.set(DD), () => {
-           this.value === DD && this.set(null)
-         }
-       }
- ... (7 more removed lines; see GitHub link above)
+     var pI = iI(3070),
+       rI = iI(8096);
+     let mI = null;
+ 
+     function EI(II) {
+       mI = {
+         pack: II.metaData.id === pI.b ? null : II
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L1728-L1731` → after: `L1234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR1234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L1234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/146.js#L1234) · [Before (L1728-L1731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/146.js#L1728-L1731)

```diff
-       const [JD, FD] = (0, kD.useState)((() => DD.get()));
-       return (0, kD.useEffect)((() => (FD(DD.get()), DD.subscribe((() => {
-         FD(DD.get())
-       })))), [DD]), JD
+       return !(null === mI || !(0, rI.f)(mI.pack, II)) && (mI = null, !0)
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L1734-L1751` → after: `L1237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR1237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L1237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/146.js#L1237) · [Before (L1734-L1751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/146.js#L1734-L1751)

```diff
-   66328: (DD, JD, FD) => {
-     FD.d(JD, {
-       c: () => dD,
-       f: () => UD,
-       i: () => xD,
-       l: () => kD,
-       n: () => sD
-     });
-     const kD = "lobbyMapVote";
- 
-     function sD(DD, JD) {
-       const FD = DD.reduce(((DD, JD) => DD + JD[5]), 0);
-       return 0 === FD ? 0 === DD.length ? 0 : Math.round(100 / DD.length) : Math.round(DD[JD][5] / FD * 100)
-     }
-     const UD = "lobbyMapAdd",
-       xD = "lobbyMapAddShown",
- ... (2 more removed lines; see GitHub link above)
+   38283: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/147.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/147.js` (61 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39)

#### 1. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/147.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/147.js#L2)

```diff
- export const ids = [90, 147];
+ export const ids = [147];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L4-L27` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/147.js#L4-L5) · [Before (L4-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/147.js#L4-L27)

```diff
-   42408: (DD, JD, FD) => {
-     FD.d(JD, {
-       c: () => BD,
-       d: () => qD,
-       e: () => nD,
-       f: () => GD,
-       j: () => fD
-     });
-     var kD = FD(66),
-       sD = FD(84),
-       UD = FD(3945),
-       xD = FD(41990),
-       dD = FD(12054),
-       uD = FD(2711),
-       pD = FD(4764),
-       zD = FD(1633),
- ... (8 more removed lines; see GitHub link above)
+   8038: (II, JI, iI) => {
+     var pI = iI(8047);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L29-L31` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/147.js#L7) · [Before (L29-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/147.js#L29-L31)

```diff
-     function LD() {
-       return null === uD.gameBridge.untilState("players") ? uD.gameBridge.latest("players") : null
-     }
+     function rI() {}
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L33-L43` → after: `L9-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L9-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/147.js#L9-L15) · [Before (L33-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/147.js#L33-L43)

```diff
-     function SD(DD) {
-       let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : LD();
-       if ("all" === DD || uD.gameBridge.latest("connectedGame").replay) return GD.map((DD => {
-         let [JD] = DD;
-         return JD
-       }));
-       if (null === JD) return [];
-       const FD = new Set;
-       for (const UD of JD.ids) {
-         var kD, sD;
-         FD.add(null === (kD = JD.byId[UD]) || void 0 === kD || null === (sD = kD.cosmetics) || void 0 === sD ? void 0 : sD.profileEffect)
+     function mI() {}
+     mI.resetWarningCache = rI, II.exports = function() {
+       function II(II, JI, iI, rI, mI, EI) {
+         if (EI !== pI) {
+           var gI = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
+           throw gI.name = "Invariant Violation", gI
+         }
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L148-L171` → after: `L18-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L18-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/147.js#L18-L45) · [Before (L148-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/147.js#L148-L171)

```diff
-     function qD(DD) {
-       let {
-         index: JD
-       } = DD;
-       const FD = GD[JD];
-       if (void 0 === FD) return null;
-       const [, kD] = FD;
-       return (0, sD.createPortal)((0, rD.jsx)("div", {
-         className: "ChatMessages ChatEffectPrewarm",
-         "aria-hidden": !0,
-         children: (0, rD.jsxs)("div", {
-           className: "MessageWrapper ChatMsgSelectWrapper Still",
-           children: [(0, rD.jsx)(kD, {
-             className: "ChatMessageBackground",
-             simple: !0
-           }), (0, rD.jsx)("div", {
- ... (8 more removed lines; see GitHub link above)
+       function JI() {
+         return II
+       }
+       II.isRequired = II;
+       var iI = {
+         array: II,
+         bigint: II,
+         bool: II,
+         func: II,
+         number: II,
+         object: II,
+         string: II,
+         symbol: II,
+         any: II,
+         arrayOf: JI,
+         element: II,
+ ... (12 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L174` → after: `L48-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L48-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/147.js#L48-L54) · [Before (L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/147.js#L174)

```diff
-   42121: (DD, JD, FD) => {
+   8036: (II, JI, iI) => {
+     II.exports = iI(8038)()
+   },
+   8047: II => {
+     II.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
+   },
+   38291: (II, JI, iI) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L178-L182` → after: `L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/147.js#L57) · [Before (L178-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/147.js#L178-L182)

```diff
-       g: () => eD,
-       k: () => SD,
-       o: () => tD,
-       r: () => LD,
-       s: () => GD
+       e: () => PI
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L184-L199` → after: `L59-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L59-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/147.js#L59-L67) · [Before (L184-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/147.js#L184-L199)

```diff
-     var kD = FD(38704),
-       sD = FD(4181),
-       UD = FD(4184),
-       xD = FD(11924),
-       dD = FD(1855),
-       uD = FD(41707),
-       pD = FD(66),
-       zD = FD(84),
-       jD = FD(1349);
- 
-     function tD() {
-       var DD;
-       return (0, dD.i)(sD.e, (0, sD.y)()), (0, jD.jsx)(jD.Fragment, {
-         children: null === (DD = (0, sD.y)()) || void 0 === DD ? void 0 : DD.content
-       })
-     }
+     var pI = iI(66),
+       rI = iI(1857),
+       mI = iI(1566),
+       EI = iI(2021),
+       gI = iI(6557),
+       wI = iI(7989),
+       MI = iI(1639),
+       uI = iI(1674),
+       xI = iI(1453);
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L204` → after: `L71-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L71-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/147.js#L71-L75) · [Before (L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/147.js#L204)

```diff
-         show: FD
+         loading: JI,
+         schematics: iI,
+         onSchematicPicked: pI,
+         selectedSchematicIdList: rI = [],
+         disableAutoExport: wI
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L206-L214` → after: `L77-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L77-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/147.js#L77-L102) · [Before (L206-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/147.js#L206-L214)

```diff
-       (0, dD.i)(sD.e, (0, sD.y)());
-       const uD = null === (JD = (0, sD.y)()) || void 0 === JD ? void 0 : JD.menu;
-       return (0, pD.useEffect)((() => {
-         var DD;
-         FD || (null === uD || void 0 === uD || null === (DD = uD.onClose) || void 0 === DD || DD.call(uD), (0, UD.q)())
-       }), [FD, uD]), (0, pD.useEffect)((() => FD ? (0, xD.h)(UD.x, UD.e) : void 0), [FD]), (0, jD.jsx)(kD.d, {
-         showing: FD,
-         globallyUniqueKey: "clientGameMenu",
-         children: null === uD || void 0 === uD ? void 0 : uD.content
+       const {
+         t: MI
+       } = (0, mI.D)();
+       return (0, xI.jsxs)("div", {
+         className: "SchematicList",
+         children: [JI && (0, xI.jsx)(EI.d, {}), !JI && 0 === iI.length && (0, xI.jsx)("div", {
+           className: "NoSchematicsText",
+           children: MI("worldBuilder:noSavedSchematic")
+         }), !JI && iI.map((II => (0, xI.jsx)(gI.f, {
+           source: {
+             type: "schematic",
+             schematic: II
+           },
+           gameWidth: "25%",
+           useLongRatio: !0,
+           onClick: () => {
+ ... (10 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L226` → after: `L108-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L108-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/147.js#L108-L110) · [Before (L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/147.js#L226)

```diff
-         placement: JD = "bottom"
+         ownedSchematics: JI,
+         currentWorldSchematicId: iI,
+         onClose: rI
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L228-L234` → after: `L112-L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L112-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/147.js#L112-L149) · [Before (L228-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/147.js#L228-L234)

```diff
-       const FD = (0, pD.useRef)(null);
-       return (0, pD.useLayoutEffect)((() => hD(JD).claim(FD.current)), [JD]), (0, jD.jsx)("div", {
-         ref: FD,
-         id: `clientGameHud-${JD}`,
-         style: {
-           display: "contents"
-         }
+       const {
+         t: EI
+       } = (0, mI.D)(), [gI, eI] = (0, pI.useState)(null);
+       return (0, xI.jsxs)("div", {
+         className: "SchematicListWindow",
+         children: [null === gI && (0, xI.jsxs)(xI.Fragment, {
+           children: [(0, xI.jsx)(uI.b, {
+             role: "heading",
+             "aria-level": 1,
+             children: EI("worldBuilder:schematicList")
+           }), (0, xI.jsxs)("div", {
+             className: "SchematicPopupBody",
+             children: [(0, xI.jsx)("h2", {
+               className: "SchematicPopupSubtitle",
+               children: EI("worldBuilder:clickSchematicForOptions")
+             }), (0, xI.jsx)(MI.d, {
+ ... (22 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L239` → after: `L154-L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L154-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/147.js#L154-L168) · [Before (L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/147.js#L239)

```diff
-       return (0, uD.e)(hD(DD))
+       let {
+         ownedSchematics: JI,
+         currentWorldSchematicId: iI,
+         onClose: pI
+       } = II;
+       rI.NotificationProvider.showCustomPopup({
+         body: II => (0, xI.jsx)(eI, {
+           ownedSchematics: JI,
+           currentWorldSchematicId: iI,
+           onClose: II
+         }),
+         middleScreenPopupClassName: "SchematicPopup",
+         onClose: pI,
+         unlockPointerKey: "schematicListPopup"
+       })
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L244-L245` → after: `L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/147.js#L187) · [Before (L244-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/147.js#L244-L245)

```diff
-         children: JD,
-         placement: FD = "bottom"
+         game: JI
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L247-L261` → after: `L189-L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L189-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/147.js#L189-L210) · [Before (L247-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/147.js#L247-L261)

```diff
-       const kD = GD(FD);
-       return kD ? (0, zD.createPortal)(JD, kD) : null
-     }
-     const LD = new uD.c;
- 
-     function SD() {
-       const DD = (0, uD.e)(LD);
-       return (0, jD.jsx)("div", {
-         className: "ClientGameTopCentre",
-         style: null === DD ? void 0 : {
-           "--top-hud-floor": `${DD}px`
-         },
-         children: (0, jD.jsx)(rD, {
-           placement: "topCentre"
-         })
+       const iI = (0, wI.is99NightsCrazyGamesBundle)() ? "large" : "small",
+         pI = (0, MI.e)(JI, iI),
+         kI = (0, gI.c)(pI),
+         eI = void 0 !== kI.blurhash;
+       return (0, xI.jsxs)("div", {
+         className: "SchematicImageContainer",
+         children: [kI.isLoading && !eI && (0, xI.jsx)(EI.d, {
+           loaderType: "Secondary"
+         }), !kI.failed && (null !== kI.src || eI) && (0, xI.jsx)("div", {
+           className: rI()("SchematicImage", uI.g, {
+             SchematicImageFadeIn: kI.fadeIn && !eI
+           }),
+           style: (0, uI.e)(kI),
+           children: (0, xI.jsx)(uI.d, {
+             image: kI
+           })
+ ... (6 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L265` → after: `L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/147.js#L214) · [Before (L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/147.js#L265)

```diff
-   41901: (DD, JD, FD) => {
+   8070: (II, JI, iI) => {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L267-L271` → after: `L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/147.js#L216) · [Before (L267-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/147.js#L267-L271)

```diff
-       e: () => VD,
-       g: () => cD,
-       h: () => CD,
-       l: () => qD,
-       p: () => ID
+       c: () => LI
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L274` → after: `L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/147.js#L219) · [Before (L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/147.js#L274)

```diff
-       sD = FD(1319),
+       rI = iI(1427),
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L276-L292` → after: `L221-L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L221-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/147.js#L221-L230) · [Before (L276-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/147.js#L276-L292)

```diff
-       xD = FD(4812),
-       dD = FD(414),
-       uD = FD(4150),
-       pD = FD(6215),
-       zD = FD(22),
-       jD = FD(2742),
-       tD = FD(27),
-       eD = FD(2772),
-       yD = FD(18),
-       hD = FD(2679),
-       rD = FD(1812),
-       GD = FD(12082),
-       BD = FD(2698),
-       LD = FD(1447),
-       SD = FD(41906),
-       fD = FD(1349);
- ... (1 more removed lines; see GitHub link above)
+       EI = iI(8028),
+       gI = iI(2021),
+       wI = iI(1566),
+       MI = iI(6179),
+       uI = iI(6345),
+       xI = iI(1908),
+       kI = iI(6187),
+       eI = iI(8077),
+       PI = iI(8083),
+       DI = iI(1453);
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L294` → after: `L232-L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L232-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/147.js#L232-L239) · [Before (L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/147.js#L294)

```diff
-     function qD() {
+     function LI(II) {
+       let {
+         folderName: JI,
+         onTexturePackUpdated: rI,
+         disabled: LI = !1,
+         maxFileSizeMb: XI,
+         packOwner: HI
+       } = II;
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L296-L321` → after: `L241-L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L241-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/147.js#L241-L278) · [Before (L296-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/147.js#L296-L321)

```diff
-         loadingOverlayVisible: DD,
-         menuStack: JD
-       } = (0, yD.p)(["loadingOverlayVisible", "menuStack"]), FD = (0, pD.f)();
-       return DD || JD.length > 0 || FD
-     }
- 
-     function ID(DD, JD, FD) {
-       const sD = (0, kD.useRef)(FD);
-       sD.current = FD;
-       const UD = (0, kD.useRef)({
-         card: DD,
-         ms: 0
-       });
-       (0, kD.useEffect)((() => {
-         if (JD || null === DD) return;
-         UD.current.card !== DD && (UD.current = {
- ... (10 more removed lines; see GitHub link above)
+         t: qI
+       } = (0, wI.D)(), [hI, ZI] = (0, pI.useState)(!1), [KI, yI] = (0, pI.useState)(null), [cI, nI] = (0, pI.useState)(null), CI = (0, pI.useRef)(null);
+       async function FI(II) {
+         ZI(!0);
+         try {
+           const JI = await (0, MI.n)(II);
+           if ("customGame" === HI && (0, uI.n)(JI)) return void yI(qI(uI.e));
+           if (void 0 !== XI) {
+             const II = JSON.stringify(JI).length / 1048576;
+             if (II > XI) return void yI(qI("customTexturePack:packTooBig", {
+               size: II.toFixed(1),
+               max: XI
+             }))
+           }
+           yI(null), nI(null), rI(JI), CI.current = JI,
+             function(II, JI) {
+ ... (22 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L323-L325` → after: `L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/147.js#L280) · [Before (L323-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/147.js#L323-L325)

```diff
-       }), [JD, DD])
-     }
-     const cD = (0, kD.memo)((function() {
+       }
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L327-L373` → after: `L282-L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L282-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/147.js#L282-L292) · [Before (L327-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/147.js#L327-L373)

```diff
-         isTouchScreen: DD
-       } = (0, yD.p)(["isTouchScreen"]), JD = (0, rD.w)();
-       (0, xD.b)();
-       const FD = (0, uD.n)("showBasicMovementControls"),
-         [sD, pD] = (0, kD.useState)("movement"),
-         jD = "movement" === sD,
-         eD = JD && !1 !== FD;
-       (0, kD.useEffect)((() => {
-         "padActions" !== sD || eD || pD("done")
-       }), [sD, eD]);
-       const hD = qD();
-       ID("done" === sD ? null : sD, hD, (() => {
-         pD("movement" === sD && (0, rD.j)() ? "padActions" : "done")
-       }));
-       const GD = tD.h.getItem(dD.Nb) > 2,
-         BD = (!DD || JD) && jD && !1 !== FD,
- ... (31 more removed lines; see GitHub link above)
+         getRootProps: NI,
+         getInputProps: AI,
+         isDragActive: VI,
+         open: bI
+       } = (0, EI.d)({
+         onDrop: FI,
+         noClick: !0,
+         noKeyboard: !0,
+         useFsAccessApi: !1,
+         disabled: LI
+       });
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L375-L385` → after: `L294-L313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L294-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/147.js#L294-L313) · [Before (L375-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/147.js#L375-L385)

```diff
-         className: "KeyControlDiv",
-         children: [(0, fD.jsx)("div", {
-           className: "KeyHeader",
-           children: "Move"
-         }), DD && (0, fD.jsx)(hD.c, {
-           noaAction: "forward"
-         }), !DD && (0, fD.jsxs)(fD.Fragment, {
-           children: [(0, fD.jsx)("div", {
-             className: "WasdKeysTopRow",
-             children: (0, fD.jsx)(hD.c, {
-               noaAction: "forward"
+         className: "CustomTexturePackContainer",
+         children: [(0, DI.jsxs)("div", {
+           className: "CustomTextureWarning",
+           children: [qI("settingsMenu:customTextureWarning"), ".", (0, DI.jsx)("br", {}), qI("settingsMenu:viewDocumentation"), ":", " ", (0, DI.jsx)("a", {
+             href: "https://github.com/Bloxdy/texturePacks",
+             target: "_blank",
+             rel: "noreferrer",
+             children: "github.com/Bloxdy/texturePacks"
+           })]
+         }), KI && (0, DI.jsxs)("div", {
+           className: "CustomTextureError",
+           children: [qI("general:error"), ": ", KI]
+         }), cI && (0, DI.jsx)("div", {
+           className: "CustomTextureError",
+           children: cI
+         }), (0, DI.jsxs)("div", {
+ ... (4 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L387-L394` → after: `L315-L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L315-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/147.js#L315-L341) · [Before (L387-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/147.js#L387-L394)

```diff
-           }), (0, fD.jsxs)("div", {
-             className: "WasdKeysBottomRow",
-             children: [(0, fD.jsx)(hD.c, {
-               noaAction: "left"
-             }), (0, fD.jsx)(hD.c, {
-               noaAction: "backward"
-             }), (0, fD.jsx)(hD.c, {
-               noaAction: "right"
+           }),
+           children: [(0, DI.jsx)("input", {
+             ...AI({
+               webkitdirectory: "true"
+             })
+           }), hI && (0, DI.jsx)("div", {
+             className: "CustomTextureFolderUploadLoading",
+             children: (0, DI.jsx)(gI.d, {})
+           }), !hI && !VI && JI && (0, DI.jsxs)(DI.Fragment, {
+             children: [(0, DI.jsx)("div", {
+               className: "CustomTextureFolderUploadIcon Active",
+               children: (0, DI.jsx)(xI.d, {
+                 name: "folder-image"
+               })
+             }), (0, DI.jsx)("div", {
+               className: "CustomTextureFolderUploadInstructions Active",
+ ... (11 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L403` → after: `L372-L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L372-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/147.js#L372-L374) · [Before (L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/147.js#L403)

```diff
-         covered: JD
+         disabled: JI,
+         openFolderPicker: iI,
+         onFiles: EI
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L407` → after: `L378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/147.js#L378) · [Before (L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/147.js#L407)

```diff
-       } = (0, LD.I)(), kD = (0, uD.n)("useInventory");
+       } = (0, mI.D)(), xI = (0, pI.useRef)(null);
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L409-L423` → after: `L380-L400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L380-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/147.js#L380-L400) · [Before (L409-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/147.js#L409-L423)

```diff
-         className: UD()("ControlsTutorialDiv", {
-           Covered: JD
-         }),
-         children: [(0, fD.jsx)(VD, {
-           header: FD("controller:tutorialMine"),
-           noaAction: "primary-fire"
-         }), (0, fD.jsx)(VD, {
-           header: FD("controller:tutorialPlace"),
-           noaAction: "alt-fire"
-         }), !1 !== kD && (0, fD.jsx)(VD, {
-           header: FD("controller:tutorialInventory"),
-           noaAction: "OpenInventory"
-         }), (0, fD.jsx)(VD, {
-           header: FD("controller:tutorialPause"),
-           noaAction: "OpenSettings"
+         className: "PackPickButtons",
+         "data-pad-mouse-only": !0,
+         children: [(0, wI.jsx)("input", {
+           ref: xI,
+           type: "file",
+           accept: ".zip,application/zip",
+           hidden: !0,
+           onChange: function(II) {
+             const JI = Array.from(II.target.files);
+             II.target.value = "", EI(JI)
+           }
+         }), MI() && (0, wI.jsx)(rI.g, {
+           disabled: JI,
+           onClick: iI,
+           children: uI("general:chooseFolder")
+         }), (0, wI.jsx)(rI.g, {
+ ... (5 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L428-L440` → after: `L423-L471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L423-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/147.js#L423-L471) · [Before (L428-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/147.js#L428-L440)

```diff
-     function VD(DD) {
-       let {
-         header: JD,
-         noaAction: FD
-       } = DD;
-       return (0, fD.jsxs)("div", {
-         className: "KeyControlDiv",
-         children: [(0, fD.jsx)("div", {
-           className: "KeyHeader",
-           children: JD
-         }), (0, fD.jsx)(hD.c, {
-           noaAction: FD
-         })]
+     function DI() {
+       var II;
+       const [, JI] = (0, mI.useReducer)((II => II + 1), 0);
+ 
+       function iI(II) {
+         uI.c.setFromJson(II, "player");
+         const iI = uI.c.saveTexturePack(),
+           pI = uI.c.toJson();
+         iI.then((II => {
+           II && (0, eI.c)(pI)
+         })), JI()
+       }
+       async function EI(II) {
+         if (uI.c.getId() !== II.metaData.id) {
+           if (uI.c.getId() === rI.o.CUSTOM && uI.c.getFromFolderName()) {
+             const II = xI.NotificationProvider.showPromptPopup({
+ ... (33 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L446` → after: `L477-L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L477-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/147.js#L477-L480) · [Before (L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/147.js#L446)

```diff
-         showingMovementControls: JD
+         id: JI,
+         isSelected: iI,
+         setSelected: EI,
+         disabled: uI = !1
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L448-L476` → after: `L482-L505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L482-L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/147.js#L482-L505) · [Before (L448-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/147.js#L448-L476)

```diff
-       const {
-         isTouchScreen: FD
-       } = (0, yD.p)(["isTouchScreen"]), sD = (0, rD.w)(), UD = (0, BD.c)("OpenShop"), [xD, dD] = (0, kD.useState)(!1), pD = `SeenShopControls|${(0,eD.h)("connectedGame",(DD=>DD.gameNameWithVariation))}`, hD = () => (!(0, rD.j)() || null !== (0, GD.e)("OpenShop")) && !tD.h.getItem … [truncated]
-         dD(!1)
-       }), 7e3));
-       (0, kD.useEffect)((() => {
-         let DD;
-         const JD = zD.h.subscribe("showShopTutorial", (() => {
-           hD() && (DD = LD())
-         }));
-         return () => {
-           clearTimeout(DD), zD.h.unsubscribe(JD)
-         }
-       }), [JD]);
-       const SD = (0, kD.useRef)();
-       return (0, uD.j)("currencyAmounts", (DD => {
- ... (13 more removed lines; see GitHub link above)
+       const [xI, kI] = (0, mI.useState)(!0), [eI, DI] = (0, mI.useState)(""), [LI, XI] = (0, mI.useState)(""), [HI, qI] = (0, mI.useState)(""), hI = (0, mI.useRef)({});
+       return (0, mI.useEffect)((() => {
+         (0, pI.l)(JI).then((II => {
+           var JI;
+           II && (hI.current = II, kI(!1), DI(hI.current.metaData.name), XI(hI.current.metaData.author), qI(null !== (JI = hI.current.metaData.previewImage) && void 0 !== JI ? JI : ""))
+         })).catch((II => {
+           console.warn(`Failed to fetch texture pack ${JI}`, II)
+         }))
+       }), [JI]), (0, PI.jsxs)(wI.d, {
+         level: 3,
+         "data-pad-focusable": !0,
+         "aria-disabled": uI || void 0,
+         className: gI()("TexturePack", {
+           Selected: iI,
+           Custom: JI === rI.o.CUSTOM,
+           Disabled: uI
+ ... (8 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L478-L487` → after: `L507-L516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L507-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/147.js#L507-L516) · [Before (L478-L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/147.js#L478-L487)

```diff
-           FD && (SD.current = LD())
-         }
-       })), (0, kD.useEffect)((() => () => {
-         clearTimeout(SD.current)
-       }), [JD]), !xD || sD && !UD ? null : (0, fD.jsx)("div", {
-         className: "ControlsTutorialDiv",
-         children: FD && !sD ? null : (0, fD.jsx)(VD, {
-           header: "Shop",
-           noaAction: "OpenShop"
-         })
+         }), xI && (0, PI.jsx)("div", {
+           className: "TexturePackName",
+           children: (0, PI.jsx)(MI.d, {})
+         }), !xI && eI && (0, PI.jsx)("div", {
+           className: "TexturePackName",
+           children: eI
+         }), !xI && LI && (0, PI.jsx)("div", {
+           className: "TexturePackAuthor",
+           children: LI
+         })]
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L491` → after: `L520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/147.js#L520) · [Before (L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/147.js#L491)

```diff
-   41990: (DD, JD, FD) => {
+   8077: (II, JI, iI) => {
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L494` → after: `L523-L524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L523-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/147.js#L523-L524) · [Before (L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/147.js#L494)

```diff
-       g: () => CD
+       g: () => EI,
+       j: () => mI
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L496-L538` → after: `L526-L527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L526-L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/147.js#L526-L527) · [Before (L496-L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/147.js#L496-L538)

```diff
-     var kD = FD(66);
-     const sD = FD.p + "static/media/aurora-cyan.ec10744a9576b86dd038.webp",
-       UD = FD.p + "static/media/aurora-green.0b41aab0b7e9678f0336.webp",
-       xD = FD.p + "static/media/aurora-ridge.12dfd899e33ef0a49cb4.webp",
-       dD = FD.p + "static/media/aurora-violet.f36766b37636be583b9b.webp",
-       uD = FD.p + "static/media/bee-comb.7ca584cc243d65315fda.webp",
-       pD = FD.p + "static/media/candy-cane.6a2cb77dba454db36370.webp",
-       zD = FD.p + "static/media/halloween-bat-body.c7f8ffdc73eac142abf1.webp",
-       jD = FD.p + "static/media/halloween-bat-wing.5fad5ac68a247a29cde5.webp",
-       tD = FD.p + "static/media/halloween-bat-wing-right.e368a95cf9a625d68f64.webp",
-       eD = FD.p + "static/media/halloween-hills-far.2a9db4b21c8e60356203.webp",
-       yD = FD.p + "static/media/halloween-hills-near.443ece8fd230d5e58b49.webp",
-       hD = FD.p + "static/media/halloween-manor.1e8ae22e6cf85dde79ba.webp",
-       rD = FD.p + "static/media/halloween-manor-windows.8bf88979cc65bdb11fd8.webp",
-       GD = FD.p + "static/media/halloween-tree.b09fcecbb3f005e2c89b.webp",
-       BD = FD.p + "static/media/jingle-bell.d1f586c0008cb19f7204.webp",
- ... (27 more removed lines; see GitHub link above)
+     var pI = iI(5837);
+     const rI = [II => II.strict ? "strict" : "nonStrict", II => II.program];
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L540-L545` → after: `L529-L533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L529-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/147.js#L529-L533) · [Before (L540-L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/147.js#L540-L545)

```diff
-     function CD() {
-       (0, kD.useEffect)((() => {
-         (0, ID.f)((() => {
-           for (const DD of Object.values(cD))(0, qD.f)(DD)
-         }))
-       }), [])
+     function mI(II, JI) {
+       let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+       const pI = {};
+       for (const rI in iI) pI[rI] = `\0${rI}\0`;
+       return II(JI, pI).replace(/\0(\w+)\0/g, ((II, JI) => iI[JI]))
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L562-L594` → after: `L536-L537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L536-L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/147.js#L536-L537) · [Before (L562-L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/147.js#L562-L594)

```diff
-     function jD() {
-       const DD = 2e3,
-         [JD, FD] = (0, sD.useState)(null),
-         [kD, UD] = (0, sD.useState)(null),
-         jD = (0, sD.useRef)(null);
-       (0, uD.f)("showBottomMessage", (JD => {
-         let {
-           message: FD,
-           timeoutLength: kD = DD,
-           type: sD
-         } = JD;
-         UD({
-           message: FD,
-           type: sD
-         }), clearTimeout(jD.current), jD.current = setTimeout((() => {
-           UD(null)
- ... (17 more removed lines; see GitHub link above)
+     function EI(II) {
+       return null === II.file ? null : II.line > 0 ? `${II.file}:${II.line}` : II.file
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L602-L20138` → after: `L540-L544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L540-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/147.js#L540-L544) · [Before (L602-L20138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/147.js#L602-L20138)

```diff
-     function GD() {
-       let DD;
-       const JD = () => {
-           clearTimeout(DD), DD = setTimeout((() => {
-             yD.gameBridge.latest("connectedGame").replay || (eD.h.zj("kickedForAfk"), yD.gameBridge.send("leaveGame", {
-               reloadPath: "/"
-             }), (0, hD.navigatePreserveSearch)("/"))
-           }), 3e5)
-         },
-         FD = () => {
-           clearTimeout(DD)
-         };
-       return window.addEventListener("focus", FD), window.addEventListener("blur", JD), () => {
-         window.removeEventListener("blur", JD), window.removeEventListener("focus", FD), clearTimeout(DD)
-       }
-     }
- ... (19521 more removed lines; see GitHub link above)
+     function gI(II) {
+       const JI = new Map(II.map((II => [wI(II).join("."), II])));
+       if (0 === JI.size) return [];
+       const iI = uI([...JI.values()]);
+       return 0 === iI[0].length ? [] : iI
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L20141-L20150` → after: `L547-L548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L547-L548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/147.js#L547-L548) · [Before (L20141-L20150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/147.js#L20141-L20150)

```diff
-     function eD() {
-       let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : sD;
-       xD + dD.length === 0 && (uD = !1);
-       const JD = {
-         fps: DD
-       };
-       return dD.push(JD), () => {
-         const DD = dD.indexOf(JD);
-         DD >= 0 && dD.splice(DD, 1)
-       }
+     function wI(II) {
+       return rI.map((JI => JI(II)))
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L20154` → after: `L553-L563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L553-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/147.js#L553-L563) · [Before (L20154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/147.js#L20154)

```diff
-       DD && (pD = !0)
+       const JI = rI.map((JI => new Set(II.map(JI)))),
+         iI = JI.reduce(((II, JI) => II * JI.size), 1),
+         pI = JI.every(((II, JI) => 1 === II.size || II.size === MI[JI]));
+       if (iI === II.length && pI) return [rI.filter(((II, iI) => 1 === JI[iI].size)).map((JI => JI(II[0])))];
+       let mI = null;
+       for (let EI = 0; EI < rI.length; EI++) {
+         if (1 === JI[EI].size) continue;
+         const iI = xI(II, rI[EI]).flatMap(uI);
+         (null === mI || iI.length < mI.length) && (mI = iI)
+       }
+       return mI
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L20157-L20158` → after: `L566-L573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L566-L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/147.js#L566-L573) · [Before (L20157-L20158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/147.js#L20157-L20158)

```diff
-     function hD() {
-       return pD
+     function xI(II, JI) {
+       const iI = new Map;
+       for (const rI of II) {
+         var pI;
+         const II = JI(rI);
+         iI.set(II, [...null !== (pI = iI.get(II)) && void 0 !== pI ? pI : [], rI])
+       }
+       return [...iI.values()]
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L20162` → after: `L599-L659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L599-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/147.js#L599-L659) · [Before (L20162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/147.js#L20162)

```diff
-       uD = DD
+       let {
+         onFilePicked: JI
+       } = II;
+       const {
+         t: iI
+       } = (0, DI.D)(), [pI, rI] = (0, xI.useState)(null), {
+         getRootProps: mI,
+         getInputProps: EI,
+         isDragActive: gI
+       } = (0, wI.d)({
+         onDrop: II => {
+           II.length > 0 && rI(II[0])
+         },
+         useFsAccessApi: !1
+       }), MI = pI && pI.size > 1024 * PI.$c;
+       return (0, qI.jsxs)("div", {
+ ... (45 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L20165-L20166` → after: `L662-L708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L662-L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/147.js#L662-L708) · [Before (L20165-L20166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/147.js#L20165-L20166)

```diff
-     function GD() {
-       return xD > 0
+     function ZI(II) {
+       let {
+         ownedSchematics: JI,
+         onClose: iI,
+         onChosenPreset: pI,
+         onChosenFile: rI
+       } = II;
+       const {
+         t: mI
+       } = (0, DI.D)();
+       return (0, qI.jsxs)(qI.Fragment, {
+         children: [(0, qI.jsx)(HI.b, {
+           role: "heading",
+           "aria-level": 1,
+           children: mI("worldBuilder:loadSchematic")
+         }), (0, qI.jsxs)("div", {
+ ... (31 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L20170` → after: `L716-L780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L716-L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/147.js#L716-L780) · [Before (L20170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/147.js#L20170)

```diff
-       return (0, kD.d)(DD), !(xD + dD.length > 0 && (uD || DD - zD < 1e3 / Math.min(xD > 0 ? sD : 1 / 0, ...dD.map((DD => DD.fps))) - UD)) && (zD = DD, !0)
+       var JI;
+       let {
+         ownedSchematics: iI,
+         onClose: pI,
+         onChosenEdit: rI,
+         onChosenNew: mI,
+         onChosenDownload: EI
+       } = II;
+       const {
+         t: wI
+       } = (0, DI.D)(), [MI, uI] = (0, xI.useState)("choose"), [kI, PI] = (0, xI.useState)(null), [LI, hI] = (0, xI.useState)(null);
+       return (0, qI.jsxs)(qI.Fragment, {
+         children: [(0, qI.jsx)(HI.b, {
+           role: "heading",
+           "aria-level": 1,
+           children: wI("worldBuilder:saveSchematic")
+ ... (49 more added lines; see GitHub link above)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L20174-L20176` → after: `L784-L864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L784-L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/147.js#L784-L864) · [Before (L20174-L20176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/147.js#L20174-L20176)

```diff
-       return jD.push(DD), () => {
-         jD = jD.filter((JD => JD !== DD))
-       }
+       let {
+         type: JI,
+         prepopName: iI,
+         ownedSchematics: pI,
+         onSubmit: rI,
+         onBack: mI
+       } = II;
+       const {
+         t: EI
+       } = (0, DI.D)(), [gI, wI] = (0, xI.useState)(""), [MI, kI] = (0, xI.useState)(""), [PI, LI] = (0, xI.useState)(null), [XI, HI] = (0, xI.useState)(!0), hI = II => {
+         var rI;
+         II = null !== (rI = II) && void 0 !== rI ? rI : gI;
+         const mI = (0, nI.eb)(II, "new" === JI || "existing" === JI && II !== iI);
+         return mI ? (LI(EI(mI.translationKey, mI.params)), !1) : "new" === JI && pI.find((JI => JI.name === II)) ? (LI(EI("worldBuilder:schematicAlreadyExists")), !1) : (LI(null), !0)
+       };
+       return (0, qI.jsxs)("div", {
+ ... (65 more added lines; see GitHub link above)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L20178-L20184` → after: `L866-L876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L866-L876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/147.js#L866-L876) · [Before (L20178-L20184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/147.js#L20178-L20184)

```diff
- 
-     function SD() {
-       if (0 === jD.length) return;
-       const DD = jD;
-       jD = [];
-       for (const FD of DD) try {
-         FD()
+     var NI = iI(2066),
+       AI = iI(1612),
+       VI = iI(1488);
+     async function bI(II) {
+       var JI;
+       let iI;
+       try {
+         const JI = await VI.userContextManager.getCurrentUserContext();
+         iI = await NI.e.makeSocialApiRequest("/social/get-custom-game-live-counts", JI, {
+           schematicId: II
+         })
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L20186` → after: `L878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/147.js#L878) · [Before (L20186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/147.js#L20186)

```diff
-         console.warn("[bloxd-previews] an after-draw callback threw", JD)
+         return console.warn("Couldn't count a custom game's players before saving over it", mI), !0
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L20188-L20190` → after: `L880-L910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L880-L910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/147.js#L880-L910) · [Before (L20188-L20190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/147.js#L20188-L20190)

```diff
-     }
-   },
-   41618: (DD, JD, FD) => {
+       if (!((null === (JI = iI) || void 0 === JI ? void 0 : JI.players) >= 1)) return !0;
+       const pI = function(II) {
+           let {
+             lobbies: JI,
+             players: iI
+           } = II;
+           return JI > 1 ? "worldBuilder:gameUpdateRestartsLobbies" : iI > 1 ? "worldBuilder:gameUpdateRestartsOneLobby" : "worldBuilder:gameUpdateRestartsOneLobbyOnePlayer"
+         }(iI),
+         rI = (0, DI.m)(AI.i.get().getCurrentLanguageCode(), pI);
+       return !0 === await kI.NotificationProvider.showPromptPopup({
+         icon: "rocket-launch",
+         title: pI,
+         textOpts: {
+           title: {
+             lobbies: iI.lobbies.toLocaleString(rI),
+             players: iI.players.toLocaleString(rI)
+ ... (15 more added lines; see GitHub link above)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L20192` → after: `L912-L915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L912-L915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/147.js#L912-L915) · [Before (L20192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/147.js#L20192)

```diff
-       return "fetch" === DD || "timeout" === DD || "integrity" === DD ? "download" : "browser"
+       WI.gameBridge.send("sendChatMessage", {
+         ME: `//export ${II}`,
+         channelName: null
+       })
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L20207-L20230` → after: `L919-L1085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L919-L1085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/147.js#L919-L1085) · [Before (L20207-L20230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/147.js#L20207-L20230)

```diff
-       return "download" === DD ? {
-         icon: "wifi",
-         title: "wasmScreens:downloadFailedTitle",
-         help: "wasmScreens:downloadFailedHelp",
-         helpValues: {},
-         discordLink: !1,
-         confirm: "general:tryAgain",
-         cancel: "general:back"
-       } : "memory" === DD || "noContext" === DD || "graphicsLost" === DD ? {
-         icon: "face-dizzy",
-         title: `wasmUnsupported:${DD}Title`,
-         help: `wasmUnsupported:${DD}Help${JD?"App":""}`,
-         helpValues: {},
-         discordLink: !1,
-         confirm: "general:tryAgain",
-         cancel: "general:back"
- ... (8 more removed lines; see GitHub link above)
+       if ("devDownloadJson" !== II) ! function(II, JI) {
+         const iI = GI.clientSideServerUrls.getHttpUrlFromWebSocketUrl((0, EI.c)().websocketUrl);
+         let wI = !1;
+         const MI = async (II, JI) => {
+           if (wI) return;
+           wI = !0;
+           const {
+             gameNameWithVariation: pI,
+             lobbyName: rI
+           } = (0, EI.c)(), gI = {
+             gameNameWithVariation: pI,
+             lobbyName: rI
+           };
+           return await (0, VI.postJsonWithMetricsCookiesAndJsonResponse)(`${iI}/schematic/${II}`, mI.m[II].toBuffer({
+             ...gI,
+             ...JI
+ ... (151 more added lines; see GitHub link above)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L20233` → after: `L1088-L1089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R1088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L1088-L1089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/147.js#L1088-L1089) · [Before (L20233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/147.js#L20233)

```diff
- 
+   },
+   8096: (II, JI, iI) => {
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L20235-L20250` → after: `L1091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R1091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L1091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/147.js#L1091) · [Before (L20235-L20250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/147.js#L20235-L20250)

```diff
-       return {
-         ...UD(DD, JD),
-         help: JD ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${DD}StillHelp`
-       }
-     }
- 
-     function dD(DD) {
-       return {
-         icon: "face-dizzy",
-         title: `wasmUnsupported:${DD}Title`,
-         help: "wasmScreens:noContextHelp",
-         helpValues: {},
-         discordLink: !1,
-         confirm: "general:tryAgain",
-         cancel: "general:back"
-       }
+       return EI(II, JI)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L20254-L20264` → after: `L1095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R1095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L1095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/147.js#L1095) · [Before (L20254-L20264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/147.js#L20254-L20264)

```diff
-       return {
-         icon: "face-dizzy",
-         title: "wasmScreens:crashTitle",
-         help: JD ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
-         helpValues: {
-           code: DD.code
-         },
-         discordLink: JD,
-         confirm: "general:reload",
-         cancel: "general:back"
-       }
+       return EI(mI(II), mI(JI))
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L20267` → after: `L1098-L1099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R1098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L1098-L1099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/147.js#L1098-L1099) · [Before (L20267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/147.js#L20267)

```diff
-     function pD() {
+     function mI(II) {
+       var JI, iI, pI, rI, mI;
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L20269-L20275` → after: `L1101-L1108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R1101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L1101-L1108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/147.js#L1101-L1108) · [Before (L20269-L20275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/147.js#L20269-L20275)

```diff
-         icon: "face-dizzy",
-         title: "wasmScreens:turnstilePageTitle",
-         help: "wasmScreens:turnstilePageHelp",
-         helpValues: {},
-         discordLink: !1,
-         confirm: "general:ok",
-         cancel: null
+         textureOverrides: null !== (JI = II.textureOverrides) && void 0 !== JI ? JI : {},
+         modelOverrides: null !== (iI = II.modelOverrides) && void 0 !== iI ? iI : {},
+         skyBoxes: null !== (pI = II.skyBoxes) && void 0 !== pI ? pI : {},
+         customCss: null !== (rI = II.customCss) && void 0 !== rI ? rI : {
+           fontFaces: [],
+           classStyles: {}
+         },
+         animations: null !== (mI = II.animations) && void 0 !== mI ? mI : {}
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L20279-L20290` → after: `L1112-L1118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R1112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L1112-L1118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/147.js#L1112-L1118) · [Before (L20279-L20290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/147.js#L20279-L20290)

```diff
-     function zD(DD, JD, FD) {
-       return {
-         icon: "wifi",
-         title: "wasmScreens:disconnectedTitle",
-         help: FD ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
-         helpValues: {
-           reason: DD.reason
-         },
-         discordLink: null === DD.name,
-         confirm: JD ? "general:reconnect" : DD.requiresRefresh ? "general:reload" : "general:ok",
-         cancel: null
-       }
+     function EI(II, JI) {
+       if (II === JI) return !0;
+       if ("object" !== typeof II || "object" !== typeof JI || null === II || null === JI || Array.isArray(II) !== Array.isArray(JI)) return !1;
+       const iI = II,
+         pI = JI,
+         rI = Object.keys(iI);
+       return rI.length === Object.keys(pI).length && rI.every((II => Object.prototype.hasOwnProperty.call(pI, II) && EI(iI[II], pI[II])))
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L20293` → after: `L1125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R1125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L1125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/147.js#L1125) · [Before (L20293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/147.js#L20293)

```diff
-   41158: (DD, JD, FD) => {
+   8092: (II, JI, iI) => {
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L20296-L20297` → after: `L1128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R1128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L1128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/147.js#L1128) · [Before (L20296-L20297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/147.js#L20296-L20297)

```diff
-       e: () => UD,
-       i: () => pD
+       e: () => gI
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L20299-L20307` → after: `L1130-L1132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R1130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L1130-L1132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/147.js#L1130-L1132) · [Before (L20299-L20307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/147.js#L20299-L20307)

```diff
-     var kD = FD(10);
-     const sD = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;
- 
-     function UD(DD) {
-       if (DD instanceof WebAssembly.RuntimeError) return !0;
-       const JD = DD instanceof Error ? DD.stack : void 0;
-       return "string" === typeof JD && sD.test(JD)
-     }
-     const xD = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;
+     var pI = iI(3070),
+       rI = iI(8096);
+     let mI = null;
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L20310-L20317` → after: `L1135-L1136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R1135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L1135-L1136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/147.js#L1135-L1136) · [Before (L20310-L20317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/147.js#L20310-L20317)

```diff
-       var JD;
-       let FD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
-       if (!(DD instanceof Error) || !xD.test(DD.message)) return {};
-       if (!("detached" in FD)) return {
-         arrayBufferDetached: "absent"
-       };
-       return {
-         arrayBufferDetached: (0, kD.T)(null === (JD = (0, kD.M)(FD, "detached")) || void 0 === JD ? void 0 : JD.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
+       mI = {
+         pack: II.metaData.id === pI.b ? null : II
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L20323-L20333` → after: `L1141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R1141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L1141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/147.js#L1141) · [Before (L20323-L20333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/147.js#L20323-L20333)

```diff
-       let JD = "[object Object]";
-       try {
-         JD = String(DD)
-       } catch {}
-       if ("[object Object]" !== JD) return JD;
-       try {
-         var FD, kD;
-         return null !== (FD = null === (kD = JSON.stringify(DD)) || void 0 === kD ? void 0 : kD.slice(0, uD)) && void 0 !== FD ? FD : JD
-       } catch {
-         return JD
-       }
+       return !(null === mI || !(0, rI.f)(mI.pack, II)) && (mI = null, !0)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/148.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/148.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L4` → after: `L4-L395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L4-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/148.js#L4-L395) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/148.js#L4)

```diff
-   41935: (DD, JD, FD) => {
+   39471: (II, JI, iI) => {
+     iI.d(JI, {
+       e: () => LI,
+       h: () => XI,
+       j: () => wI,
+       m: () => uI,
+       p: () => kI,
+       t: () => DI
+     });
+     var pI = iI(66),
+       rI = iI(1683),
+       mI = iI(12);
+     let EI = !1;
+     const gI = new rI.b;
+ 
+     function wI() {
+ ... (376 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L8-L12` → after: `L399-L488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L399-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/148.js#L399-L488) · [Before (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/148.js#L8-L12)

```diff
-     var kD = FD(1530),
-       sD = FD(66),
-       UD = FD(84),
-       xD = FD(1447),
-       dD = FD(1319),
+     var pI = iI(2734),
+       rI = iI(6684);
+ 
+     function mI() {
+       const II = (0, rI.l)(),
+         JI = (0, pI.l)("replay", (II => null !== II));
+       return II || JI
+     }
+   },
+   39431: (II, JI, iI) => {
+     iI.d(JI, {
+       d: () => PI,
+       h: () => DI,
+       i: () => LI
+     });
+     var pI = iI(2679),
+ ... (74 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L14-L21` → after: `L490-L496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L490-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/148.js#L490-L496) · [Before (L14-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/148.js#L14-L21)

```diff
-       pD = FD(2481),
-       zD = FD(1788),
-       jD = FD(1536),
-       tD = FD(1902),
-       eD = FD(2192),
-       yD = FD(1896),
-       hD = FD(1349);
-     const rD = 14;
+       mI = iI(1908),
+       EI = iI(2021),
+       gI = iI(5288),
+       wI = iI(870),
+       MI = iI(5222),
+       uI = iI(6590),
+       xI = iI(1453);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L25-L27` → after: `L500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/148.js#L500) · [Before (L25-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/148.js#L25-L27)

```diff
-         className: JD,
-         triggerElementRef: FD,
-         options: dD
+         game: JI
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L29-L217` → after: `L502-L516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L502-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/148.js#L502-L516) · [Before (L29-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/148.js#L29-L217)

```diff
-       const {
-         t: GD
-       } = (0, xD.I)(), [BD, LD] = (0, sD.useState)(!1), [SD, fD] = (0, sD.useState)({
-         x: 0,
-         y: 0
-       }), nD = (0, sD.useRef)(null);
-       (0, sD.useEffect)((() => {
-         let DD = null;
-         const JD = JD => {
-             DD = {
-               x: JD.clientX,
-               y: JD.clientY
-             }
-           },
-           kD = JD => {
-             if (null === DD || !(0, yD.e)(DD, JD)) return;
- ... (173 more removed lines; see GitHub link above)
+       const iI = (0, wI.is99NightsCrazyGamesBundle)() ? "large" : "small",
+         pI = (0, MI.e)(JI, iI),
+         kI = (0, gI.c)(pI),
+         eI = void 0 !== kI.blurhash;
+       return (0, xI.jsxs)("div", {
+         className: "SchematicImageContainer",
+         children: [kI.isLoading && !eI && (0, xI.jsx)(EI.d, {
+           loaderType: "Secondary"
+         }), !kI.failed && (null !== kI.src || eI) && (0, xI.jsx)("div", {
+           className: rI()("SchematicImage", uI.g, {
+             SchematicImageFadeIn: kI.fadeIn && !eI
+           }),
+           style: (0, uI.e)(kI),
+           children: (0, xI.jsx)(uI.d, {
+             image: kI
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L219-L443` → after: `L518-L521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L518-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/148.js#L518-L521) · [Before (L219-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/148.js#L219-L443)

```diff
-         }
-       }), FD
-     }
- 
-     function jD(DD) {
-       var JD;
-       return zD(null !== (JD = kD.e.get("lobbyManage")) && void 0 !== JD ? JD : null, DD)
-     }
-   },
-   41951: (DD, JD, FD) => {
-     FD.d(JD, {
-       c: () => zD,
-       g: () => uD
-     });
-     var kD = FD(1902),
-       sD = FD(2742),
- ... (209 more removed lines; see GitHub link above)
+         }), kI.failed && (0, xI.jsx)("div", {
+           className: "SchematicImageError",
+           children: (0, xI.jsx)(mI.d, {
+             name: "face-dizzy"
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L453-L458` → after: `L527-L563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L527-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/148.js#L527-L563) · [Before (L453-L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/148.js#L453-L458)

```diff
-   42447: (DD, JD, FD) => {
-     FD.d(JD, {
-       c: () => UD
-     });
-     var kD = FD(66),
-       sD = FD(4150);
+   39038: (II, JI, iI) => {
+     iI.d(JI, {
+       e: () => mI
+     });
+     var pI = iI(7082),
+       rI = iI(7064);
+ 
+     function mI(II) {
+       let {
+         children: JI,
+         showing: iI,
+         globallyUniqueKey: mI,
+         alwaysMountChildren: EI = !1,
+         doGameplayStartStopOnShow: gI = !0,
+         keepsMovement: wI = !1
+       } = II;
+ ... (21 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L461-L605` → after: `L566-L594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L566-L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/148.js#L566-L594) · [Before (L461-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/148.js#L461-L605)

```diff
-       const DD = (0, sD.n)("lobbyLeaderboardInfo");
-       return (0, kD.useMemo)((() => function(DD) {
-         if (null === DD) return null;
-         const JD = Object.entries(DD),
-           FD = JD.filter((DD => {
-             let [, JD] = DD;
-             return void 0 !== JD
-           }));
-         if (FD.length === JD.length) return DD;
-         const kD = Object.fromEntries(FD),
-           sD = Object.keys(DD).filter((DD => !Object.hasOwn(kD, DD)));
-         return console.warn(`lobbyLeaderboardInfo left out its undefined columns: ${sD.join(", ")}`), kD
-       }(DD)), [DD])
-     }
-   },
-   45798: (DD, JD, FD) => {
- ... (129 more removed lines; see GitHub link above)
+       const II = MI.currentUrl.getSearchParam(MI.MATCH_REPLAY_PARAM);
+       return null === II ? null : (MI.currentUrl.removeSearchParam(MI.MATCH_REPLAY_PARAM), function(II) {
+         return "string" === typeof II && EI.test(II)
+       }(II) ? II : null)
+     }
+ 
+     function eI() {
+       return MI.currentUrl.getSearchParam(MI.MATCH_REPLAY_PARAM)
+     }
+ 
+     function PI(II) {
+       let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : eI();
+       if (null === JI) return II;
+       const iI = new URL(II, window.location.origin);
+       return iI.searchParams.set(MI.MATCH_REPLAY_PARAM, JI), iI.pathname + iI.search + iI.hash
+     }
+ ... (13 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L607-L683` → after: `L596-L679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L596-L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/148.js#L596-L679) · [Before (L607-L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/148.js#L607-L683)

```diff
-       })
-     }));
- 
-     function CD(DD) {
-       let {
-         playerId: JD,
-         playerName: FD,
-         isOtherPlayer: sD,
-         opensProfileCard: UD,
-         lobbyLeaderboardInfo: xD,
-         getPlayerValue: uD,
-         playerColors: BD
-       } = DD;
-       const LD = (0, kD.useRef)(null);
-       (0, kD.useEffect)((() => () => {
-         jD.c.closeIfOwner(LD)
- ... (61 more removed lines; see GitHub link above)
+       } finally {
+         (0, xI.f)(xI.b.matchDownloading)
+       }
+       var JI
+     }
+   },
+   12451: (II, JI, iI) => {
+     iI.d(JI, {
+       b: () => wI
+     });
+     var pI = iI(12),
+       rI = iI(3044),
+       mI = iI(1857),
+       EI = iI(1928),
+       gI = iI(6744);
+     const wI = async () => {
+ ... (68 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/149.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/149.js` (128 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6)

#### 1. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/149.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/149.js#L2)

```diff
- export const ids = [149];
+ export const ids = [92, 149];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/149.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/149.js#L4)

```diff
-   7679: (DD, JD, FD) => {
+   42757: (II, JI, iI) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/149.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/149.js#L6)

```diff
-       c: () => tD,
+       d: () => HI,
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L8` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/149.js#L8-L10) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/149.js#L8)

```diff
-       j: () => eD
+       j: () => KI,
+       l: () => XI,
+       o: () => ZI
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L10-L17` → after: `L12-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L12-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/149.js#L12-L31) · [Before (L10-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/149.js#L10-L17)

```diff
-     var kD = FD(1530),
-       sD = (FD(7683), FD(1447)),
-       UD = FD(1319),
-       xD = FD.n(UD),
-       dD = FD(1761),
-       uD = (FD(66), FD(6565)),
-       pD = FD(1788),
-       zD = FD(1349);
+     var pI = iI(66),
+       rI = iI(88),
+       mI = iI(4122),
+       EI = iI(42328),
+       gI = iI(12401),
+       wI = iI(2679),
+       MI = iI(5064),
+       uI = iI(1746),
+       xI = iI(12),
+       kI = iI(453),
+       eI = iI(1441),
+       PI = iI(2002),
+       DI = iI(12410),
+       LI = (iI(42311), iI(1453));
+     const XI = Object.entries(mI.g),
+       HI = 3e4;
+ ... (4 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L20-L53` → after: `L34-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L34-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/149.js#L34-L48) · [Before (L20-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/149.js#L20-L53)

```diff
-       let {
-         children: JD,
-         label: FD,
-         className: UD,
-         circleInfoText: uD,
-         disabled: jD,
-         onLabelClick: tD
-       } = DD;
-       const {
-         t: eD
-       } = (0, sD.I)(), yD = (0, zD.jsxs)(kD.e, {
-         level: 2,
-         surface: "panel",
-         className: xD()("Label", {
-           ClickableLabel: void 0 !== tD
-         }),
- ... (18 more removed lines; see GitHub link above)
+       let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : qI();
+       if ("all" === II || wI.gameBridge.latest("connectedGame").replay) return XI.map((II => {
+         let [JI] = II;
+         return JI
+       }));
+       if (null === JI) return [];
+       const iI = new Set;
+       for (const mI of JI.ids) {
+         var pI, rI;
+         iI.add(null === (pI = JI.byId[mI]) || void 0 === pI || null === (rI = pI.cosmetics) || void 0 === rI ? void 0 : rI.profileEffect)
+       }
+       return XI.flatMap((II => {
+         let [JI] = II;
+         return iI.has(JI) ? [JI] : []
+       }))
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L57-L75` → after: `L52-L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L52-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/149.js#L52-L84) · [Before (L57-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/149.js#L57-L75)

```diff
-       let {
-         checked: JD,
-         setChecked: FD,
-         disabled: sD = !1,
-         ariaLabel: UD
-       } = DD;
-       return (0, zD.jsx)(kD.e, {
-         level: 2,
-         surface: "panel",
-         className: "OtherInput ClickableOtherInput",
-         "data-pad-focusable": !0,
-         "aria-disabled": sD || void 0,
-         onClick: DD => {
-           sD || FD(!JD)
-         },
-         children: (0, zD.jsx)(uD.d, {
- ... (3 more removed lines; see GitHub link above)
+       var JI;
+       const iI = qI(),
+         pI = hI(II, iI).filter((II => !(0, MI.k)((0, MI.c)(II)))),
+         rI = null === iI ? void 0 : function(II) {
+           var JI, iI, pI;
+           return null === II.localId ? void 0 : null !== (JI = null === (iI = II.byId[II.localId]) || void 0 === iI || null === (pI = iI.cosmetics) || void 0 === pI ? void 0 : pI.profileEffect) && void 0 !== JI ? JI : void 0
+         }(iI),
+         mI = null !== (JI = pI.find((II => II === rI))) && void 0 !== JI ? JI : pI[0];
+       return void 0 === mI ? void 0 : XI.findIndex((II => {
+         let [JI] = II;
+         return JI === mI
+       }))
+     }
+ 
+     function KI() {
+       const [II, JI] = (0, pI.useState)(null), iI = (0, pI.useRef)((() => {})), rI = (0, gI.k)("chat effect", (II => {
+ ... (17 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L77-L80` → after: `L86-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L86-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/149.js#L86-L145) · [Before (L77-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/149.js#L77-L80)

```diff
-           disabled: sD,
-           ariaLabel: UD
-         })
-       })
+           nI = () => {
+             qI = !1, cI()
+           },
+           CI = () => {
+             const II = ZI(pI);
+             if (void 0 !== II) return {
+               index: II,
+               why: "worn"
+             };
+             const JI = function() {
+               const II = (0, eI.r)(xI.d.get("menuStack"));
+               return II === kI.r.CUSTOMISATION || II === kI.r.COSMETIC_SHOP || II === kI.r.SEASON_PASS
+             }() ? function() {
+               const II = XI.findIndex((II => {
+                 let [JI] = II;
+                 return !(0, MI.k)((0, MI.c)(JI)) && !(0, MI.k)((0, MI.h)(JI))
+ ... (44 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L85-L87` → after: `L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/149.js#L150) · [Before (L85-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/149.js#L85-L87)

```diff
-         checked: JD,
-         setChecked: FD,
-         disabled: kD
+         index: JI
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L89-L101` → after: `L152-L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L152-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/149.js#L152-L169) · [Before (L89-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/149.js#L89-L101)

```diff
-       return (0, zD.jsx)("div", {
-         className: xD()("SwitchContainer", {
-           SwitchContainerDisabled: kD
-         }),
-         onClick: () => {
-           kD || FD(!JD)
-         },
-         children: (0, zD.jsx)(uD.d, {
-           checked: JD,
-           onChange: DD => {
-             FD(DD.target.checked)
-           },
-           disabled: !!kD
+       const iI = XI[JI];
+       if (void 0 === iI) return null;
+       const [, pI] = iI;
+       return (0, rI.createPortal)((0, LI.jsx)("div", {
+         className: "ChatMessages ChatEffectPrewarm",
+         "aria-hidden": !0,
+         children: (0, LI.jsxs)("div", {
+           className: "MessageWrapper ChatMsgSelectWrapper Still",
+           children: [(0, LI.jsx)(pI, {
+             className: "ChatMessageBackground",
+             simple: !0
+           }), (0, LI.jsx)("div", {
+             className: "TextFromServer",
+             children: (0, LI.jsx)("div", {
+               className: "IndividualText",
+               children: "Bloxd: gg"
+ ... (2 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L103` → after: `L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/149.js#L171) · [Before (L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/149.js#L103)

```diff
-       })
+       }), document.body)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L106` → after: `L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/149.js#L174) · [Before (L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/149.js#L106)

```diff
-   7691: (DD, JD, FD) => {
+   42328: (II, JI, iI) => {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L108` → after: `L176-L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L176-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/149.js#L176-L233) · [Before (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/149.js#L108)

```diff
-       e: () => zD
+       e: () => nI,
+       i: () => CI
+     });
+     var pI = iI(66);
+     const rI = iI.p + "static/media/aurora-cyan.ec10744a9576b86dd038.webp",
+       mI = iI.p + "static/media/aurora-green.0b41aab0b7e9678f0336.webp",
+       EI = iI.p + "static/media/aurora-ridge.12dfd899e33ef0a49cb4.webp",
+       gI = iI.p + "static/media/aurora-violet.f36766b37636be583b9b.webp",
+       wI = iI.p + "static/media/bee-comb.7ca584cc243d65315fda.webp",
+       MI = iI.p + "static/media/candy-cane.6a2cb77dba454db36370.webp",
+       uI = iI.p + "static/media/halloween-bat-body.c7f8ffdc73eac142abf1.webp",
+       xI = iI.p + "static/media/halloween-bat-wing.5fad5ac68a247a29cde5.webp",
+       kI = iI.p + "static/media/halloween-bat-wing-right.e368a95cf9a625d68f64.webp",
+       eI = iI.p + "static/media/halloween-hills-far.2a9db4b21c8e60356203.webp",
+       PI = iI.p + "static/media/halloween-hills-near.443ece8fd230d5e58b49.webp",
+       DI = iI.p + "static/media/halloween-manor.1e8ae22e6cf85dde79ba.webp",
+ ... (42 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L110` → after: `L235-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L235-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/149.js#L235-L238) · [Before (L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/149.js#L110)

```diff
-     var kD = FD(1319),
+     iI(42238);
+     var pI = iI(2536),
+       rI = iI(66),
+       mI = iI(1427),
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L112-L116` → after: `L240-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L240-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/149.js#L240-L243) · [Before (L112-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/149.js#L112-L116)

```diff
-       UD = FD(6837),
-       xD = FD(1447),
-       dD = FD(1530),
-       uD = FD(1349);
-     const pD = [...UD.i, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];
+       gI = iI(3487),
+       wI = iI(2002),
+       MI = iI(2640),
+       uI = iI(1453);
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L118` → after: `L245-L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L245-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/149.js#L245-L321) · [Before (L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/149.js#L118)

```diff
-     function zD(DD) {
+     function xI() {
+       const II = 2e3,
+         [JI, iI] = (0, rI.useState)(null),
+         [pI, mI] = (0, rI.useState)(null),
+         xI = (0, rI.useRef)(null);
+       (0, wI.d)("showBottomMessage", (JI => {
+         let {
+           message: iI,
+           timeoutLength: pI = II,
+           type: rI
+         } = JI;
+         mI({
+           message: iI,
+           type: rI
+         }), clearTimeout(xI.current), xI.current = setTimeout((() => {
+           mI(null)
+ ... (61 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L124-L144` → after: `L324-L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L324-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/149.js#L324-L359) · [Before (L124-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/149.js#L124-L144)

```diff
-       } = (0, xD.I)(), sD = (DD.advancedMode ? pD.map((JD => [JD, DD.callbacks[JD]])) : UD.i.map((JD => [JD, DD.callbacks[JD]]))).map((DD => {
-         let [FD, kD] = DD;
-         return (0, uD.jsx)(jD, {
-           plugin: FD,
-           callbacks: kD,
-           disabled: JD
-         }, FD)
-       }));
-       return FD ? (0, uD.jsx)("div", {
-         className: "PluginsGrid",
-         children: sD
-       }) : (0, uD.jsxs)("div", {
-         className: "BloxdForm",
-         children: [(0, uD.jsx)("div", {
-           className: "SectionTitle",
-           children: kD("worldBuilder:pluginsSection")
- ... (5 more removed lines; see GitHub link above)
+       } = (0, yI.D)(), JI = (0, qI.l)(), [iI, pI] = (0, rI.useState)((() => !KI.g.getItem(cI))), mI = (0, rI.useRef)(0);
+       if ((0, rI.useEffect)((() => {
+           if (!iI || JI) return;
+           KI.g.setItem(cI, !0);
+           const II = performance.now(),
+             rI = setTimeout((() => {
+               pI(!1)
+             }), 9e3 - mI.current);
+           return () => {
+             clearTimeout(rI), mI.current += performance.now() - II
+           }
+         }), [iI, JI]), !iI) return null;
+       const gI = [
+         ["Stick", II("controls:touchCardMove")],
+         ["Swipe", II("controls:touchCardLook")],
+         ["Hold", II("controls:touchCardBreak")],
+ ... (20 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L150-L155` → after: `L499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/149.js#L499) · [Before (L150-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/149.js#L150-L155)

```diff
-         plugin: JD,
-         callbacks: {
-           isEnabled: FD,
-           pI: kD
-         },
-         disabled: UD
+         goals: JI
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L159-L164` → after: `L503-L509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L503-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/149.js#L503-L509) · [Before (L159-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/149.js#L159-L164)

```diff
-       } = (0, xD.I)(), zD = FD();
-       return (0, uD.jsxs)(dD.e, {
-         level: 2,
-         className: sD()("PluginCard", {
-           PluginCardEnabled: zD,
-           PluginCardDisabledForm: UD
+       } = (0, yI.D)(), {
+         steps: pI,
+         current: rI
+       } = JI, mI = pI.filter((II => II.done)).length, gI = pI[rI];
+       return (0, uI.jsxs)("div", {
+         className: EI()("StarterGoalsCard", {
+           AllDone: void 0 === gI
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L166-L178` → after: `L511-L519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L511-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/149.js#L511-L519) · [Before (L166-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/149.js#L166-L178)

```diff
-         "data-pad-focusable": !0,
-         "aria-disabled": UD || void 0,
-         onClick: () => {
-           UD || kD(!zD)
-         },
-         children: [(0, uD.jsx)("div", {
-           className: "PluginCardIcon",
-           children: (0, uD.jsx)("img", {
-             src: `/textures/games/classic/customGames/${JD}.png`,
-             alt: JD
-           })
-         }), (0, uD.jsxs)("div", {
-           className: "PluginCardBody",
+         children: [(0, uI.jsxs)("div", {
+           className: "StarterGoalsHeader",
+           children: [(0, uI.jsx)("span", {
+             children: iI("classicGame:starterGoalsTitle")
+           }), (0, uI.jsxs)("span", {
+             children: [mI, "/", pI.length]
+           })]
+         }), gI && (0, uI.jsxs)("div", {
+           className: "StarterGoalsStep",
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L180-L184` → after: `L521-L533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L521-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/149.js#L521-L533) · [Before (L180-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/149.js#L180-L184)

```diff
-             className: "PluginCardTitle",
-             children: pD(tD[JD])
-           }), (0, uD.jsx)("div", {
-             className: "PluginCardDescription",
-             children: pD(eD[JD])
+             className: "StarterGoalsIcon",
+             children: (0, uI.jsx)(GI.e, {
+               itemName: gI.icon,
+               amount: 0
+             })
+           }), (0, uI.jsxs)("div", {
+             className: "StarterGoalsText",
+             children: [(0, uI.jsx)("div", {
+               children: iI(gI.textKey)
+             }), (0, uI.jsx)("div", {
+               className: "StarterGoalsHint",
+               children: iI(gI.hintKey)
+             })]
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L186-L189` → after: `L535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/149.js#L535) · [Before (L186-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/149.js#L186-L189)

```diff
-         }), (0, uD.jsx)("span", {
-           className: "PluginCardToggleLabel",
-           children: pD(zD ? "general:on" : "general:off")
-         })]
+         }, gI.textKey)]
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L192-L208` → after: `L538-L548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L538-L548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/149.js#L538-L548) · [Before (L192-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/149.js#L192-L208)

```diff
-     const tD = {
-         fallDamage: "classic:enableFallDamage",
-         tpRequests: "classic:enableTpRequests",
-         spawnProtection: "classic:enableSpawnProtection",
-         spawnReset: "classic:enableSpawnReset",
-         smpMarketplace: "classic:enableSmpMarketplace",
-         survivalGuns: "classic:enableSurvivalGuns",
-         dayNight: "classic:enableDayNight"
-       },
-       eD = {
-         fallDamage: "classic:enableFallDamageDescription",
-         tpRequests: "classic:enableTpRequestsDescription",
-         spawnProtection: "classic:enableSpawnProtectionDescription",
-         spawnReset: "classic:enableSpawnResetDescription",
-         smpMarketplace: "classic:enableSmpMarketplaceDescription",
-         survivalGuns: "classic:enableSurvivalGunsDescription",
- ... (1 more removed lines; see GitHub link above)
+     var oI = iI(1868),
+       fI = iI(1908);
+     const sI = (0, rI.memo)((function() {
+       return (0, FI.e)(), (0, uI.jsx)(tI, {})
+     }));
+     class tI extends rI.Component {
+       constructor(II) {
+         super(II), this.showQueue = [], this.slideDuration = 1, this.state = {
+           showQueue: [],
+           currState: null
+         }, this.currMessage = null, this.justShowed = !1
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L210-L221` → after: `L550-L637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L550-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/149.js#L550-L637) · [Before (L210-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/149.js#L210-L221)

```diff
-   },
-   7708: (DD, JD, FD) => {
-     FD.d(JD, {
-       b: () => pD
-     });
-     var kD = FD(1319),
-       sD = FD.n(kD),
-       UD = FD(1447),
-       xD = FD(1788),
-       dD = FD(1349);
- 
-     function uD(DD) {
+       componentDidMount() {
+         this.sub = eI.p.subscribe("TopRightHelper", (II => {
+           this.showQueue.push(II), this.setState({
+             showQueue: this.showQueue
+           })
+         }))
+       }
+       componentWillUnmount() {
+         eI.p.unsubscribe(this.sub), clearTimeout(this.slideOutTimeout), clearTimeout(this.hidingMessageTimeout)
+       }
+       componentDidUpdate(II, JI) {
+         this.justShowed && (this.justShowed = !1, this.setState({
+           currState: "slideIn"
+         }), this.slideOutTimeout = setTimeout((() => {
+           this.setState({
+             currState: "slideOut"
+ ... (72 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L223-L224` → after: `L639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/149.js#L639) · [Before (L223-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/149.js#L223-L224)

```diff
-         textKey: JD,
-         allowed: FD
+         idx: JI
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L226-L235` → after: `L641-L643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L641-L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/149.js#L641-L643) · [Before (L226-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/149.js#L226-L235)

```diff
-       const {
-         t: kD
-       } = (0, UD.I)();
-       return (0, dD.jsxs)("li", {
-         className: sD()("PolicyListItem", FD ? "Allowed" : "NotAllowed"),
-         children: [(0, dD.jsx)(xD.e, {
-           name: FD ? "check" : "x"
-         }), (0, dD.jsx)("span", {
-           children: kD(JD)
-         })]
+       return (0, zI.D)() ? null : (0, uI.jsx)("div", {
+         className: "HotbarItemNumber SmallTextBold",
+         children: JI < 9 ? JI + 1 : 0
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L237` → after: `L645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/149.js#L645) · [Before (L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/149.js#L237)

```diff
-     }
+     };
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L241-L242` → after: `L649-L653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L649-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/149.js#L649-L653) · [Before (L241-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/149.js#L241-L242)

```diff
-         allowed: JD,
-         notAllowed: FD
+         idx: JI,
+         draggedInfo: iI,
+         specialItemInfo: pI,
+         craftFlyHoldbackInfo: rI,
+         ...mI
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L244-L276` → after: `L655-L663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L655-L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/149.js#L655-L663) · [Before (L244-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/149.js#L244-L276)

```diff
-       return (0, dD.jsxs)("ul", {
-         className: "PolicyList",
-         children: [JD.map((DD => (0, dD.jsx)(uD, {
-           textKey: DD,
-           allowed: !0
-         }, DD))), FD.map((DD => (0, dD.jsx)(uD, {
-           textKey: DD,
-           allowed: !1
-         }, DD)))]
-       })
-     }
-   },
-   7699: (DD, JD, FD) => {
-     FD.d(JD, {
-       b: () => SD,
-       c: () => fD
- ... (17 more removed lines; see GitHub link above)
+       const EI = JI === lI ? pI : null;
+       return (0, uI.jsx)(pJ, {
+         idx: JI,
+         draggedHeld: BI(iI, JI),
+         specialHeld: BI(pI, JI),
+         craftHeld: BI(rI, JI),
+         specialName: null === EI || void 0 === EI ? void 0 : EI.name,
+         specialAmount: null === EI || void 0 === EI ? void 0 : EI.amount,
+         specialAttributes: null === EI || void 0 === EI ? void 0 : EI.attributes,
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L278` → after: `L665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/149.js#L665) · [Before (L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/149.js#L278)

```diff
-       }), document.body)
+       })
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L280-L283` → after: `L667-L668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L667-L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/149.js#L667-L668) · [Before (L280-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/149.js#L280-L283)

```diff
-     const GD = dD.N.map((DD => `worldBuilder:publishingPolicy_${DD}`)),
-       BD = Object.keys(dD.R).map((DD => `worldBuilder:publishingPolicy_${DD}`));
- 
-     function LD(DD) {
+     const pJ = (0, rI.memo)((function(II) {
+       var JI, iI, pI;
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L285` → after: `L670-L686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L670-L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/149.js#L670-L686) · [Before (L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/149.js#L285)

```diff
-         onScrolledToEnd: JD
+         idx: rI,
+         setHovered: mI,
+         pointerDown: gI,
+         pointerUp: wI,
+         draggedHeld: MI,
+         specialHeld: xI,
+         craftHeld: kI,
+         specialName: eI,
+         specialAmount: DI,
+         specialAttributes: LI,
+         defaultIconB64: XI = null,
+         variation: HI,
+         isSelected: qI = !1,
+         hotbarHighlighted: hI = !1,
+         hoverDisabled: ZI = !1,
+         showNumber: KI = !1,
+ ... (1 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L287` → after: `L688-L696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L688-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/149.js#L688-L696) · [Before (L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/149.js#L287)

```diff
-       const FD = (0, kD.useRef)(null),
+       const cI = (0, UI.l)("inventory", (II => rI === lI ? null : (0, vI.i)(II, rI)));
+       let nI, CI, FI, NI;
+       if (rI === lI) void 0 !== eI && (nI = eI, FI = DI, NI = LI);
+       else if (cI) {
+         var AI;
+         nI = cI.name, CI = cI.icon, FI = null !== (AI = cI.amount) && void 0 !== AI ? AI : 0, NI = cI.attributes
+       }
+       const VI = null === (JI = NI) || void 0 === JI || null === (iI = JI.customAttributes) || void 0 === iI ? void 0 : iI.enchantmentTier,
+         bI = (0, QI.d)(NI),
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L289-L296` → after: `L698-L714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L698-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/149.js#L698-L714) · [Before (L289-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/149.js#L289-L296)

```diff
-           after: sD
-         } = (0, eD.f)(FD, "y");
-       return (0, kD.useEffect)((() => {
-         sD || null === JD || void 0 === JD || JD()
-       }), [sD, JD]), (0, hD.jsx)("div", {
-         ref: FD,
-         className: UD()("PublishingPolicyRows", {
-           PublishingPolicyRowsMoreBelow: sD
+           displayedAmt: WI,
+           shown: jI
+         } = IJ(FI, [MI, xI, kI]),
+         oI = nI && jI,
+         fI = void 0 !== HI && function(II, JI) {
+           const {
+             enchantable: iI,
+             salvageable: pI
+           } = PI.gameBridge.latest("stationItems");
+           return "Enchanting Table" === II ? !0 === iI[JI] : "Salvaging Table" === II && !0 === pI[JI]
+         }(HI, nI);
+       return (0, uI.jsxs)("div", {
+         className: EI()("InvenItem", {
+           Highlighted: oI && fI,
+           Selected: qI,
+           HotbarHighlighted: hI,
+ ... (1 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L298-L303` → after: `L716-L739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L716-L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/149.js#L716-L739) · [Before (L298-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/149.js#L298-L303)

```diff
-         tabIndex: 0,
-         "data-pad-focusable": !0,
-         children: (0, hD.jsx)(yD.b, {
-           allowed: GD,
-           notAllowed: BD
-         })
+         onPointerEnter: () => {
+           null === mI || void 0 === mI || mI(!0)
+         },
+         onPointerLeave: () => {
+           null === mI || void 0 === mI || mI(!1)
+         },
+         onPointerDown: gI,
+         onPointerUp: wI,
+         "data-inven-idx": rI,
+         children: [oI && (0, uI.jsx)(GI.e, {
+           itemName: null !== (pI = CI) && void 0 !== pI ? pI : nI,
+           amount: WI,
+           enchantmentTier: VI,
+           bar: bI
+         }), oI && yI && (0, uI.jsx)("div", {
+           className: "InvenItemNewDot"
+ ... (8 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L305` → after: `L741-L743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L741-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/149.js#L741-L743) · [Before (L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/149.js#L305)

```diff
-     }
+     }));
+     var rJ = iI(12239),
+       mJ = iI(42262);
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L309` → after: `L748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/149.js#L748) · [Before (L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/149.js#L309)

```diff
-         onAnswer: JD
+         slotIdx: gI
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L311-L333` → after: `L750-L796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L750-L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/149.js#L750-L796) · [Before (L311-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/149.js#L311-L333)

```diff
-       const [FD, sD] = (0, kD.useState)(!1), [UD, xD] = (0, kD.useState)(!1), dD = (0, kD.useCallback)((() => {
-         xD(!0)
-       }), []);
-       return (0, hD.jsx)(rD, {
-         close: () => {
-           JD(!1)
-         },
-         disableExitButton: !0,
-         body: (0, hD.jsxs)(jD.g, {
-           className: "PublishingPolicyPopup",
-           title: "worldBuilder:publishingPolicy",
-           padStartsOn: "content",
-           confirm: {
-             text: "worldBuilder:publishAsGame",
-             disabled: !FD,
-             onClick: () => {
- ... (7 more removed lines; see GitHub link above)
+       const xI = (0, UI.l)("hotbar", (II => {
+           var JI;
+           return null !== (JI = II.items[gI]) && void 0 !== JI ? JI : null
+         })),
+         kI = (0, UI.l)("hotbar", (II => II.ammo)),
+         [eI, PI] = (0, rI.useState)(!1),
+         DI = (0, rI.useRef)(null),
+         [LI, XI] = (0, rI.useState)(null),
+         [HI, qI] = (0, rI.useState)(null),
+         hI = (0, ZI.e)("maxAuraLevel"),
+         KI = (0, OI.g)(),
+         yI = (0, SI.b)(),
+         cI = (0, rI.useCallback)((() => {
+           if (clearTimeout(DI.current), xI) {
+             var II, JI, iI, pI;
+             const gI = xI.displayName,
+ ... (31 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L336-L349` → after: `L827-L836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L827-L836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/149.js#L827-L836) · [Before (L336-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/149.js#L336-L349)

```diff
-           children: [(0, hD.jsx)(LD, {
-             onScrolledToEnd: dD
-           }), (0, hD.jsx)(pD.g, {
-             className: "PublishingPolicyAgree",
-             label: UD ? "worldBuilder:agreeToPublishingPolicy" : "worldBuilder:scrollToAgreeToPublishingPolicy",
-             disabled: !UD,
-             onLabelClick: () => {
-               sD(!FD)
-             },
-             children: (0, hD.jsx)(pD.c, {
-               checked: FD,
-               setChecked: sD,
-               disabled: !UD
-             })
+           children: [NI, null === NI && HI && (0, uI.jsxs)("div", {
+             className: "SelectedItemNameGradient",
+             children: [(0, uI.jsx)(MI.c, {
+               text: LI
+             }), CI]
+           }), null === NI && (0, uI.jsxs)("div", {
+             className: "SelectedItemNameNormal",
+             children: [(0, uI.jsx)(MI.c, {
+               text: LI
+             }), CI]
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L351` → after: `L838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/149.js#L838) · [Before (L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/149.js#L351)

```diff
-         })
+         }) : null
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L356-L378` → after: `L844-L853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L844-L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/149.js#L844-L853) · [Before (L356-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/149.js#L356-L378)

```diff
-       const {
-         t: DD
-       } = (0, uD.I)(), [JD, FD] = (0, kD.useState)(!1);
-       return (0, hD.jsxs)(hD.Fragment, {
-         children: [(0, hD.jsxs)(tD.X, {
-           className: "PublishingPolicyLink",
-           onClick: () => {
-             FD(!0)
-           },
-           children: [(0, hD.jsx)(zD.e, {
-             name: "shield-halved"
-           }), " ", DD("worldBuilder:publishingPolicy")]
-         }), JD && (0, hD.jsx)(rD, {
-           close: () => {
-             FD(!1)
-           },
- ... (7 more removed lines; see GitHub link above)
+       return gJ += 1, gJ
+     }
+ 
+     function MJ(II, JI) {
+       let iI = 0;
+       for (const pI of II) "ingredient" !== pI.kind && pI.Du === JI && (iI += pI.amount);
+       return iI > 0 ? {
+         idx: JI,
+         amount: iI
+       } : null
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L410-L413` → after: `L859-L860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L859-L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/149.js#L859-L860) · [Before (L410-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/149.js#L410-L413)

```diff
-         icon: JD,
-         title: FD,
-         disabled: kD,
-         children: sD
+         anim: pI,
+         onComplete: mI
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L415-L419` → after: `L862-L893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L862-L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/149.js#L862-L893) · [Before (L415-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/149.js#L415-L419)

```diff
-       return (0, fD.jsxs)(SD.e, {
-         level: 3,
-         surface: "control",
-         className: eD()("ManageCard", {
-           ManageCardDisabled: kD
+       const gI = null !== (JI = pI.delayMs) && void 0 !== JI ? JI : 0,
+         wI = null !== (iI = pI.durationMs) && void 0 !== iI ? iI : 350,
+         [MI, xI] = (0, rI.useState)(pI.from),
+         [kI, eI] = (0, rI.useState)(0 === gI),
+         [PI, DI] = (0, rI.useState)(!1),
+         LI = (0, rI.useRef)(!1);
+       return (0, rI.useEffect)((() => {
+         let II, JI;
+         const iI = () => {
+             LI.current = !0, eI(!0), II = requestAnimationFrame((() => {
+               JI = requestAnimationFrame((() => {
+                 xI({
+                   x: pI.to.x,
+                   y: pI.to.y
+                 }), DI(!0)
+               }))
+ ... (16 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L421-L439` → after: `L895-L903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L895-L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/149.js#L895-L903) · [Before (L421-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/149.js#L421-L439)

```diff
-         children: [(0, fD.jsxs)("div", {
-           className: "ManageCardHead",
-           children: [(0, fD.jsx)("div", {
-             className: "ManageCardIcon",
-             children: (0, fD.jsx)(zD.e, {
-               name: JD
-             })
-           }), (0, fD.jsx)("div", {
-             children: (0, fD.jsx)("h2", {
-               className: "ManageCardTitle",
-               children: FD
-             })
-           })]
-         }), (0, fD.jsxs)("div", {
-           className: "ManageCardBody",
-           children: [sD, kD && (0, fD.jsx)("div", {
- ... (3 more removed lines; see GitHub link above)
+         style: {
+           left: MI.x,
+           top: MI.y,
+           "--fly-duration": `${wI}ms`
+         },
+         children: (0, uI.jsx)(GI.e, {
+           itemName: pI.itemName,
+           amount: pI.amount
+         })
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L444-L458` → after: `L920-L945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L920-L945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/149.js#L920-L945) · [Before (L444-L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/149.js#L444-L458)

```diff
-       let {
-         label: JD,
-         caption: FD,
-         children: kD
-       } = DD;
-       return (0, fD.jsxs)("div", {
-         className: "ManageStackedField",
-         children: [(0, fD.jsx)("div", {
-           className: "ManageStackedFieldLabel",
-           children: JD
-         }), kD, FD && (0, fD.jsx)("div", {
-           className: "ManageStackedFieldCaption",
-           children: FD
-         })]
-       })
+       var JI, iI, pI;
+       const rI = II.documentElement,
+         mI = rI.classList,
+         EI = null === (JI = II.querySelector(".HotBarContainer.Touch .TouchInventoryKeys")) || void 0 === JI ? void 0 : JI.closest(".BottomMiddleElements"),
+         gI = II.querySelector(".EntireInventoryWrapper"),
+         wI = null === gI || void 0 === gI ? void 0 : gI.querySelector(".Inventory");
+       if (!mI.contains("TouchHotbar") || !mI.contains("TouchHotbarKeysAbove") || !hJ.n.some((II => mI.contains(II))) || null === EI || void 0 === EI || !EI.classList.contains("TouchInventoryOpen") || !gI || !wI || !1 !== (null === (iI = II.defaultView) || void 0 === iI || null == … [truncated]
+       const MI = rI.style.getPropertyValue(KJ);
+       rI.style.setProperty(KJ, "0px");
+       const uI = wI.getBoundingClientRect();
+       if (0 === uI.width) return void("" === MI ? rI.style.removeProperty(KJ) : rI.style.setProperty(KJ, MI));
+       const xI = Array.from(EI.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey")),
+         kI = xI.filter((II => II.hasAttribute("data-pressing"))).map((II => {
+           const JI = II.style.transform;
+           return II.style.transform = "none", {
+             key: II,
+ ... (10 more added lines; see GitHub link above)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L461-L485` → after: `L972-L974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L972-L974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/149.js#L972-L974) · [Before (L461-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/149.js#L461-L485)

```diff
-     function ID(DD) {
-       let {
-         label: JD,
-         caption: FD,
-         disabled: kD,
-         children: sD
-       } = DD;
-       return (0, fD.jsxs)("div", {
-         className: eD()("ManageField", {
-           ManageFieldDisabled: kD
-         }),
-         children: [(0, fD.jsxs)("div", {
-           className: "ManageFieldText",
-           children: [(0, fD.jsx)("div", {
-             className: "ManageFieldLabel",
-             children: JD
- ... (9 more removed lines; see GitHub link above)
+     function oJ() {
+       var II, JI;
+       return null !== (II = null === (JI = jJ) || void 0 === JI ? void 0 : JI.state) && void 0 !== II ? II : null
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L490-L667` → after: `L988-L991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L988-L991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/149.js#L988-L991) · [Before (L490-L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/149.js#L490-L667)

```diff
-       let {
-         schematicData: kD,
-         updateSchematicData: sD,
-         publishFormEnabled: UD,
-         formEnabled: xD
-       } = DD;
-       const {
-         t: uD
-       } = (0, dD.I)(), pD = !UD, zD = {
-         tpRequests: {
-           isEnabled: () => !kD.disableTpRequests,
-           pI: DD => sD("disableTpRequests", !DD)
-         },
-         spawnProtection: {
-           isEnabled: () => !kD.disableSpawnProtection,
-           pI: DD => sD("disableSpawnProtection", !DD)
- ... (162 more removed lines; see GitHub link above)
+       jJ = {
+         state: II,
+         key: JI
+       }, iI && eI.p.Mx("inventoryDraggedItemUpdated", II)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L693-L716` → after: `L994-L995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L994-L995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/149.js#L994-L995) · [Before (L693-L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/149.js#L693-L716)

```diff
-     function wD(DD, JD) {
-       const FD = document.createElement("canvas"),
-         {
-           width: kD,
-           height: sD
-         } = function(DD, JD) {
-           const FD = Math.min(1, oD / Math.max(DD, JD));
-           return {
-             width: Math.max(1, Math.round(DD * FD)),
-             height: Math.max(1, Math.round(JD * FD))
-           }
-         }(DD.naturalWidth, DD.naturalHeight);
-       FD.width = kD, FD.height = sD;
-       const UD = FD.getContext("2d");
-       if (!UD) throw new Error(`No 2d context for a ${kD}x${sD} canvas`);
-       UD.imageSmoothingQuality = "high", UD.drawImage(DD, 0, 0, kD, sD);
- ... (8 more removed lines; see GitHub link above)
+     function sJ() {
+       jJ = null
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L718-L723` → after: `L997-L1029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L997-L1029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/149.js#L997-L1029) · [Before (L718-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/149.js#L718-L723)

```diff
-     async function WD(DD) {
-       const JD = await
-       function(DD) {
-         return new Promise(((JD, FD) => {
-           const kD = new FileReader;
-           kD.onload = () => JD(kD.result), kD.onerror = () => {
+     var tJ = iI(7037);
+     const SJ = (0, rI.memo)((function() {
+         (0, tJ.j)();
+         const [II, JI] = (0, rI.useState)(0), iI = (0, ZI.m)("useFullInventory"), pI = (0, ZI.e)("highlightedHotbarSlots"), {
+           isTouchScreen: mI,
+           deathScreenShown: gI
+         } = (0, hI.o)(["isTouchScreen", "deathScreenShown"]), MI = (0, xJ.g)(), xI = null !== MI && "inventory" !== MI, kI = (0, VJ.e)(), DI = function(II, JI, iI) {
+           return II && !JI && !iI
+         }(gI, kI, (0, AJ.l)()), LI = (0, LJ.h)(kI), XI = mI && "above" === LI;
+         ! function(II, JI, iI) {
+           (0, rI.useLayoutEffect)((() => {
+             const pI = document.documentElement.classList;
+             return II && (pI.add("TouchHotbar"), pI.toggle("TouchHotbarKeysAbove", "above" === JI), pI.toggle("TouchHotbarBagOnly", "bagOnly" === JI), pI.toggle("TouchHotbarHasBag", iI)), (0, PJ.g)(), eI.p.Mx(DJ.e), () => {
+               pI.remove("TouchHotbar", "TouchHotbarKeysAbove", "TouchHotbarBagOnly", "TouchHotbarHasBag"), (0, PJ.g)(), eI.p.Mx(DJ.e)
+             }
+           }), [II, JI, iI])
+ ... (17 more added lines; see GitHub link above)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L725-L805` → after: `L1031-L1036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R1031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L1031-L1036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/149.js#L1031-L1036) · [Before (L725-L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/149.js#L725-L805)

```diff
-             return FD(null !== (DD = kD.error) && void 0 !== DD ? DD : new Error("Couldn't read the file"))
-           }, kD.readAsDataURL(DD)
-         }))
-       }(DD), FD = await
-       function(DD) {
-         return new Promise(((JD, FD) => {
-           const kD = new Image;
-           kD.onload = () => JD(kD), kD.onerror = () => FD(new OD("Failed to load image")), kD.src = DD
-         }))
-       }(JD);
-       if (0 === FD.naturalWidth || 0 === FD.naturalHeight) throw new OD(`Image has no size (${FD.naturalWidth}x${FD.naturalHeight})`);
-       if (FD.naturalHeight > FD.naturalWidth) throw new PD;
-       const kD = 1024 * QD,
-         {
-           dataUrl: sD,
-           finalQuality: UD
- ... (65 more removed lines; see GitHub link above)
+             const pI = II && null !== (iI = JI.amount) && void 0 !== iI ? iI : 1;
+             PI.gameBridge.send("removeInventoryItem", {
+               slot: yI,
+               amount: pI,
+               drop: !0
+             })
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L807-L816` → after: `L1038-L1062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R1038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L1038-L1062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/149.js#L1038-L1062) · [Before (L807-L816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/149.js#L807-L816)

```diff
-         },
-         useFsAccessApi: !1
-       }), QD = rD.length <= 30 ? rD : `${rD.slice(0,27)}...`, XD = null !== (JD = null === yD || void 0 === yD ? void 0 : yD.base64Jpg) && void 0 !== JD ? JD : null, wD = BD.trim(), AD = wD.length >= jD.i && wD.length <= jD.g, DJ = TD && !yD && !CD, JJ = TD && !AD;
-       return (0, fD.jsxs)("div", {
-         className: "ThumbnailUploadContainer",
-         children: [(0, fD.jsxs)("div", {
-           ...MD({
-             className: eD()("ThumbnailUploadDropzone", {
-               ActiveDrag: oD,
-               ValidationError: DJ
+         }));
+         const NI = II => {
+             PI.gameBridge.send("selectHotbarSlot", II), JI(II)
+           },
+           AI = II => {
+             cI || NI((yI + II + eJ.j) % eJ.j)
+           };
+         let VI, bI = null,
+           WI = null,
+           GI = II => II => {},
+           jI = II => JI => {
+             cI || NI(II)
+           },
+           oI = II => II => {},
+           fI = [];
+         if (kI) {
+ ... (9 more added lines; see GitHub link above)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L819-L835` → after: `L1073-L1105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R1073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L1073-L1105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/149.js#L1073-L1105) · [Before (L819-L835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/149.js#L819-L835)

```diff
-           children: [(0, fD.jsx)("input", {
-             ...ND()
-           }), !oD && XD ? (0, fD.jsxs)(fD.Fragment, {
-             children: [(0, fD.jsxs)("div", {
-               className: "ThumbnailAspectPreviews",
-               children: [(0, fD.jsxs)("div", {
-                 className: "ThumbnailAspectPreview",
-                 children: [(0, fD.jsx)("div", {
-                   className: "ThumbnailAspectLabel",
-                   children: "1:1"
-                 }), (0, fD.jsx)("div", {
-                   className: "ThumbnailAspectFrame Square",
-                   children: (0, fD.jsx)("img", {
-                     src: XD,
-                     alt: "1:1 preview"
-                   })
- ... (1 more removed lines; see GitHub link above)
+           children: [(0, uI.jsxs)("div", {
+             className: EI()("HotBar", {
+               HoverDisabled: FI
+             }),
+             children: [mI && (0, uI.jsx)(TJ, {
+               useFullInventory: iI,
+               inventoryOpen: kI,
+               bagHidden: DI
+             }), !mI && (0, uI.jsxs)(uI.Fragment, {
+               children: [(0, uI.jsx)("div", {
+                 className: "HotBarEndRoom"
+               }), (0, uI.jsx)("div", {
+                 className: "HotBarFiller"
+               })]
+             }), (0, uI.jsx)("div", {
+               className: "HotBarGameItemsContainer",
+ ... (17 more added lines; see GitHub link above)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L837-L840` → after: `L1107-L1111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R1107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L1107-L1111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/149.js#L1107-L1111) · [Before (L837-L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/149.js#L837-L840)

```diff
-                 className: "ThumbnailAspectPreview",
-                 children: [(0, fD.jsx)("div", {
-                   className: "ThumbnailAspectLabel",
-                   children: "16:9"
+                 className: EI()("HotBarBagStack", {
+                   NoBag: !iI
+                 }),
+                 children: [(0, uI.jsx)(dJ, {
+                   holdingItem: null !== bI
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L842-L846` → after: `L1113-L1119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R1113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L1113-L1119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/149.js#L1113-L1119) · [Before (L842-L846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/149.js#L842-L846)

```diff
-                   className: "ThumbnailAspectFrame Wide",
-                   children: (0, fD.jsx)("img", {
-                     src: XD,
-                     alt: "16:9 preview"
-                   })
+                   className: EI()("HotBarItem ButtonHotBarItem BagButtonHotBarItem", {
+                     HiddenButtonHotBarItem: !iI || DI
+                   }),
+                   onPointerDown: () => {
+                     xJ.b.toggleDialog("inventory")
+                   },
+                   children: (0, uI.jsx)(YJ, {})
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L858-L863` → after: `L1123-L1183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R1123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L1123-L1183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/149.js#L1123-L1183) · [Before (L858-L863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/149.js#L858-L863)

```diff
-           }) : (0, fD.jsxs)(fD.Fragment, {
-             children: [(0, fD.jsx)("div", {
-               className: "ThumbnailUploadIcon",
-               children: (0, fD.jsx)(zD.e, {
-                 name: "image"
-               })
+           }), (0, uI.jsx)(EJ, {
+             slotIdx: yI
+           })]
+         })
+       })),
+       TJ = (0, rI.memo)((function(II) {
+         let {
+           useFullInventory: JI,
+           inventoryOpen: iI,
+           bagHidden: pI
+         } = II;
+         const mI = (0, ZI.e)("maxAuraLevel"),
+           gI = (0, rI.useRef)(null),
+           wI = (0, OI.j)(),
+           MI = (0, aI.c)() && !wI;
+         return function(II, JI, iI) {
+ ... (45 more added lines; see GitHub link above)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L865-L866` → after: `L1185-L1192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R1185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L1185-L1192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/149.js#L1185-L1192) · [Before (L865-L866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/149.js#L865-L866)

```diff
-               className: "ThumbnailUploadInstructions",
-               children: tD("thumbnail:dragImageHere")
+               className: EI()("TouchInventoryKey BagKey", {
+                 Hidden: !JI,
+                 HiddenByDeathScreen: pI
+               }),
+               ...cJ.i,
+               children: (0, uI.jsx)(YJ, {
+                 touchKey: !0
+               })
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L868-L874` → after: `L1194-L1211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R1194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L1194-L1211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/149.js#L1194-L1211) · [Before (L868-L874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/149.js#L868-L874)

```diff
-           })]
-         }), DJ && (0, fD.jsx)("div", {
-           className: "ThumbnailUploadError",
-           children: tD("thumbnail:imageRequired")
-         }), (0, fD.jsx)(xD.b, {
-           className: eD()("ThumbnailUploadNameInput", {
-             ValidationError: JJ
+           })
+       })),
+       dJ = (0, rI.memo)((function(II) {
+         var JI, iI;
+         let {
+           touchKey: pI = !1,
+           holdingItem: rI = !1
+         } = II;
+         const mI = (0, aI.c)(),
+           gI = (0, OI.j)(),
+           wI = (0, nJ.h)(),
+           MI = pI && null !== (JI = null === wI || void 0 === wI ? void 0 : wI.opens) && void 0 !== JI ? JI : null;
+         return (0, uI.jsx)("div", {
+           className: pI ? EI()("TouchInventoryKey ShopKey", {
+             Hidden: !mI || gI,
+             ShopKeyGlow: null !== MI
+ ... (2 more added lines; see GitHub link above)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L876-L886` → after: `L1213-L1224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R1213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L1213-L1224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/149.js#L1213-L1224) · [Before (L876-L886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/149.js#L876-L886)

```diff
-           placeholderText: tD("thumbnail:thumbnailName"),
-           defaultValue: BD,
-           onValueChange: DD => {
-             LD(DD)
-           },
-           maxLength: jD.g
-         }), JJ && (0, fD.jsx)("div", {
-           className: "ThumbnailUploadError",
-           children: tD("thumbnail:nameRequired", {
-             min: jD.i,
-             max: jD.g
+           ...pI ? cJ.i : {},
+           children: (0, uI.jsx)(dI.e, {
+             icon: (0, YI.pc)(),
+             noaAction: "OpenShop",
+             touchPressOn: "pointerdown",
+             onClick: () => {
+               rI || (null !== MI ? eI.p.Mx(CJ.k, MI) : mI && xJ.b.openPage(RI.r.SHOP))
+             },
+             showTouchTutorialPubSubId: "showShopTouchTutorial",
+             showRedDotPubSubId: "showShopIconRedDot",
+             goldDot: null !== (iI = null === wI || void 0 === wI ? void 0 : wI.goldDot) && void 0 !== iI ? iI : null,
+             touchIconPosition: "topleft"
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L888-L938` → after: `L1226-L1233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R1226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L1226-L1233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/149.js#L1226-L1233) · [Before (L888-L938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/149.js#L888-L938)

```diff
-         }), (0, fD.jsxs)("label", {
-           className: "ThumbnailUploadCheckbox",
-           children: [(0, fD.jsx)(KD.d, {
-             checked: SD,
-             onChange: DD => {
-               nD(DD.target.checked)
-             }
-           }), tD("thumbnail:setAsThumbnailOnceApproved")]
-         }), VD && (0, fD.jsx)("div", {
-           className: "ThumbnailUploadWarning",
-           children: tD("thumbnail:heavyCompressionWarning")
-         }), CD && (0, fD.jsx)("div", {
-           className: "ThumbnailUploadError",
-           children: CD
-         }), (0, fD.jsx)(UD.q, {
-           disabled: qD,
- ... (35 more removed lines; see GitHub link above)
+         })
+       }));
+ 
+     function aJ(II) {
+       let {
+         player: JI
+       } = II;
+       return JI.some((II => null !== II && YI.Xc.includes(II.name)))
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L944-L947` → after: `L1241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R1241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L1241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/149.js#L1241) · [Before (L944-L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/149.js#L944-L947)

```diff
-         schematicId: JD,
-         ownedThumbnailCount: FD,
-         onClose: sD,
-         onThumbnailReady: UD
+         touchKey: JI = !1
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L949-L1055` → after: `L1243-L1273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R1243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L1243-L1273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/149.js#L1243-L1273) · [Before (L949-L1055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/149.js#L949-L1055)

```diff
-       const {
-         t: xD
-       } = (0, dD.I)(), {
-         userContext: pD
-       } = (0, TD.b)(), [tD, yD] = (0, kD.useState)(!1), [hD, rD] = (0, kD.useState)(!1), [GD, BD] = (0, kD.useState)(!1), LD = (0, kD.useRef)(), {
-         loading: SD,
-         eligibility: nD
-       } = (0, YD.c)(), qD = (0, YD.f)();
-       (0, kD.useEffect)((() => () => {
-         clearTimeout(LD.current)
-       }), []);
-       const ID = [];
-       pD.isLoggedIn() || ID.push(xD("thumbnail:mustBeLoggedInToUpload")), FD >= jD.U && ID.push(xD("thumbnail:thumbnailLimitReachedPleaseDelete", {
-         max: jD.U
-       }));
-       const cD = null === nD || void 0 === nD ? void 0 : nD.thumbnailUploadWait;
- ... (91 more removed lines; see GitHub link above)
+       return (0, rI.useEffect)((() => {
+         (0, OI.d)() || OJ(PI.gameBridge.latest("inventory"))
+       }), []), (0, UI.e)("inventory", (II => {
+         (0, OI.d)() || OJ(II)
+       })), (0, wI.d)("appManagerUpdated|menuStack", (II => {
+         "inventory" === (0, kJ.n)(II) && !(0, OI.d)() && aJ(PI.gameBridge.latest("inventory")) && (KI.g.setItem("LogInInventoryRedDotTutorialComplete", !0), eI.p.Mx("RedDotOpenInventoryIcon", !1), eI.p.Mx("TouchTutorialOpenInventoryIcon", !1))
+       })), JI ? (0, uI.jsx)(dI.e, {
+         icon: "backpack",
+         noaAction: "OpenInventory",
+         touchPressOn: "pointerdown",
+         onClick: () => {
+           xJ.b.toggleDialog("inventory")
+         },
+         showRedDotPubSubId: "RedDotOpenInventoryIcon",
+         showTouchTutorialPubSubId: "TouchTutorialOpenInventoryIcon",
+         touchIconPosition: "topleft"
+ ... (15 more added lines; see GitHub link above)
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L1060-L1100` → after: `L1305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R1305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L1305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/149.js#L1305) · [Before (L1060-L1100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/149.js#L1060-L1100)

```diff
-       let {
-         imageUrl: JD,
-         thumbnailName: FD,
-         onClose: kD
-       } = DD;
-       const {
-         t: sD
-       } = (0, dD.I)();
-       return (0, fD.jsxs)("div", {
-         className: "ThumbnailDeleteConfirm",
-         children: [(0, fD.jsx)(ND.c, {
-           children: sD("thumbnail:deleteThumbnail")
-         }), (0, fD.jsxs)(SD.e, {
-           level: 3,
-           className: "ThumbnailDeleteConfirmImageContainer",
-           children: [null !== JD && (0, fD.jsx)("img", {
- ... (25 more removed lines; see GitHub link above)
+       return Math.min(1, Math.max(0, II))
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L1102-L1138` → after: `L1307-L1337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R1307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L1307-L1337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/149.js#L1307-L1337) · [Before (L1102-L1138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/149.js#L1102-L1138)

```diff
-     var kJ = FD(132);
-     const sJ = ["thumbnail:policyFollowGuidelines"],
-       UJ = {
-         "custom-game-bad-thumbnail": {
-           policyRows: ["thumbnail:rejectionBreaksUploadPolicy"],
-           example: null,
-           fix: "thumbnail:rejectionBadThumbnailFix"
-         },
-         "thumbnail-random-irrelevant-content": {
-           policyRows: ["thumbnail:policyMustReflectGame"],
-           example: "thumbnail:rejectionIrrelevantExample",
-           fix: "thumbnail:rejectionIrrelevantFix"
-         },
-         "thumbnail-copyright-content": {
-           policyRows: ["thumbnail:policyCopyrightContent"],
-           example: "thumbnail:rejectionCopyrightExample",
- ... (21 more removed lines; see GitHub link above)
+ 
+     function zJ(II, JI, iI) {
+       const pI = (1 - Math.abs(2 * iI - 1)) * JI,
+         rI = pI * (1 - Math.abs(II / 60 % 2 - 1)),
+         mI = iI - pI / 2;
+       let EI;
+       return EI = II < 60 ? [pI, rI, 0] : II < 120 ? [rI, pI, 0] : II < 180 ? [0, pI, rI] : II < 240 ? [0, rI, pI] : II < 300 ? [rI, 0, pI] : [pI, 0, rI], "#" + EI.map((II => function(II) {
+         return Math.round(255 * II).toString(16).padStart(2, "0")
+       }(II + mI))).join("")
+     }
+     var BJ = iI(4389),
+       Ii = iI(38968),
+       Ji = iI(38971);
+ 
+     function ii() {
+       (0, rI.useEffect)((() => function(II) {
+ ... (15 more added lines; see GitHub link above)
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L1140` → after: `L1339-L1358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R1339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L1339-L1358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/149.js#L1339-L1358) · [Before (L1140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/149.js#L1140)

```diff
-       };
+       }((II => {
+         PI.gameBridge.send("setServerCookie", {
+           key: BJ.b,
+           value: II
+         })
+       }))), [])
+     }
+     var ri = iI(42269),
+       mi = iI.n(ri),
+       Ei = iI(7064),
+       gi = iI(114),
+       wi = iI(822),
+       Mi = iI(2228),
+       ui = iI(2350),
+       xi = iI(2661),
+       ki = iI(2907),
+ ... (4 more added lines; see GitHub link above)
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L1142-L1164` → after: `L1360-L1363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R1360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L1360-L1363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/149.js#L1360-L1363) · [Before (L1142-L1164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/149.js#L1142-L1164)

```diff
-     function xJ(DD) {
-       let {
-         rejectedThumbnails: JD,
-         isAcknowledging: FD,
-         onAcknowledge: kD
-       } = DD;
-       const {
-         t: sD
-       } = (0, dD.I)();
-       return (0, fD.jsxs)("div", {
-         className: "ManageWarningBanner ThumbnailRejectionNotice",
-         children: [(0, fD.jsx)("div", {
-           className: "ThumbnailRejectionNoticeTitle",
-           children: sD("thumbnail:rejectedByModerators")
-         }), JD.map((DD => (0, fD.jsx)(dJ, {
-           rejected: DD
- ... (7 more removed lines; see GitHub link above)
+     function Xi(II, JI) {
+       for (let iI = 0; iI < II.length; iI++)
+         if (II[iI].identifier === JI) return II[iI];
+       return null
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L1167-L1172` → after: `L1366-L1375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R1366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L1366-L1375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/149.js#L1366-L1375) · [Before (L1167-L1172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/149.js#L1167-L1172)

```diff
-     function dJ(DD) {
-       var JD;
-       let {
-         rejected: {
-           thumbnail: FD,
-           rejection: kD
+     function Hi(II, JI) {
+       return null !== Xi(II, JI)
+     }
+     var qi = iI(6964),
+       Zi = iI(1658);
+     const Ki = ["touchstart", "touchend", "touchcancel"];
+     const yi = new class {
+       constructor() {
+         this.saved = null, this.touchesDown = 0, this.due = !1, this.settled = !1, this.countTouches = II => {
+           this.touchesDown = II.touches.length, this.due && 0 === this.touchesDown && this.putBack()
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L1174` → after: `L1377-L1424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R1377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L1377-L1424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/149.js#L1377-L1424) · [Before (L1174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/149.js#L1174)

```diff
-       } = DD;
+       }
+       keyboardUp() {
+         if (!this.saved) {
+           this.saved = {
+             x: window.scrollX,
+             y: window.scrollY,
+             viewportTop: window.visualViewport.offsetTop,
+             viewportLeft: window.visualViewport.offsetLeft
+           };
+           for (const II of Ki) window.addEventListener(II, this.countTouches, {
+             capture: !0,
+             passive: !0
+           })
+         }
+         this.due = !1, this.settled = !1
+       }
+ ... (32 more added lines; see GitHub link above)
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L1177` → after: `L1427-L1474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R1427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L1427-L1474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/149.js#L1427-L1474) · [Before (L1177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/149.js#L1177)

```diff
-       } = (0, dD.I)(), UD = null !== (JD = (0, kJ.b)(UJ, kD.policyId)) && void 0 !== JD ? JD : UJ["custom-game-bad-thumbnail"], xD = new Date(kD.at).toLocaleDateString();
+       } = (0, yI.D)(), [JI, iI] = (0, rI.useState)(!1), [pI, mI] = (0, rI.useState)(0), [gI, wI] = (0, rI.useState)(null), MI = (0, rI.useRef)(null), xI = (0, rI.useRef)(null), kI = (0, ci.t)(), eI = (0, ci.s)();
+       (0, rI.useEffect)((() => {
+         if (!JI) return;
+         const II = II => {
+           var JI;
+           II.target instanceof Node && null !== (JI = MI.current) && void 0 !== JI && JI.contains(II.target) || iI(!1)
+         };
+         return document.addEventListener("pointerdown", II, {
+           capture: !0,
+           passive: !0
+         }), () => {
+           document.removeEventListener("pointerdown", II, {
+             capture: !0
+           })
+         }
+       }), [JI]), (0, rI.useEffect)((() => {
+ ... (32 more added lines; see GitHub link above)
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L1179-L1200` → after: `L1476-L1515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R1476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L1476-L1515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/149.js#L1476-L1515) · [Before (L1179-L1200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/149.js#L1179-L1200)

```diff
-         className: "RejectedThumbnail",
-         children: [(0, fD.jsxs)("div", {
-           className: "RejectedThumbnailImage",
-           children: [null !== FD.preview && (0, fD.jsx)("img", {
-             src: FD.preview,
-             alt: FD.name
-           }), null === FD.preview && (0, fD.jsx)(zD.e, {
-             name: "image-slash"
-           })]
-         }), (0, fD.jsxs)("div", {
-           className: "RejectedThumbnailDetails",
-           children: [(0, fD.jsx)("div", {
-             className: "RejectedThumbnailName",
-             children: FD.name
-           }), (0, fD.jsx)("div", {
-             children: null !== kD.gameName ? sD("thumbnail:rejectedGameAndDate", {
- ... (6 more removed lines; see GitHub link above)
+         ref: MI,
+         className: "QuickChat",
+         children: [(0, uI.jsx)("button", {
+           type: "button",
+           className: EI()("QuickChatIconWrapper SmallTextLight", {
+             Open: JI
+           }),
+           "aria-label": II("touchKeys:quickChat"),
+           "aria-expanded": JI,
+           ...(0, Li.h)((() => {
+             iI(!JI), mI(ni.j.nextClaimMs())
+           }), "pointerup"),
+           children: (0, uI.jsx)(fI.d, {
+             name: "comment-smile",
+             className: "QuickChatIcon"
+           })
+ ... (24 more added lines; see GitHub link above)
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L1202-L1213` → after: `L1517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R1517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L1517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/149.js#L1517) · [Before (L1202-L1213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/149.js#L1202-L1213)

```diff
-           }), UD.policyRows.length > 0 && (0, fD.jsx)("ul", {
-             className: "RejectedThumbnailPolicyRows",
-             children: UD.policyRows.map((DD => (0, fD.jsxs)("li", {
-               children: [(0, fD.jsx)(zD.e, {
-                 name: "x"
-               }), (0, fD.jsx)("span", {
-                 children: sD(DD)
-               })]
-             }, DD)))
-           }), (0, fD.jsxs)("div", {
-             children: [null !== UD.example && null === kD.reason && `${sD(UD.example)} `, sD(UD.fix)]
-           })]
+           }, ni.h[JI])))
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L1217-L1221` → after: `L1521-L1525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R1521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L1521-L1525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/149.js#L1521-L1525) · [Before (L1217-L1221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/149.js#L1217-L1221)

```diff
-     var uJ = FD(1455);
- 
-     function pJ(DD) {
-       return null !== DD.preview ? DD.preview : DD.approved ? `${uJ.clientSideServerUrls.s3Url}/${(0,ZD.c)(DD.id)}` : null
-     }
+     var Ni = iI(38552),
+       Ai = iI(42328),
+       Vi = iI(4370);
+     const bi = iI(42429),
+       Wi = ["enter", "t", "/"];
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L1223-L1228` → after: `L1527-L1534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R1527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L1527-L1534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/149.js#L1527-L1534) · [Before (L1223-L1228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/149.js#L1223-L1228)

```diff
-     function zJ(DD) {
-       return null !== DD.pendingKey ? {
-         pendingKey: DD.pendingKey
-       } : {
-         thumbnailId: DD.id
-       }
+     function Gi() {
+       var II, JI;
+       (0, ki.d)();
+       const iI = null !== (II = null === (JI = (0, QJ.g)()) || void 0 === JI ? void 0 : JI.getBoundButton("keyboardChannel")) && void 0 !== II ? II : null;
+       return iI ? (0, uI.jsx)(xi.b, {
+         className: "ChatInputChannelGlyph",
+         glyph: iI
+       }) : null
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L1231-L1238` → after: `L1537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R1537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L1537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/149.js#L1537) · [Before (L1231-L1238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/149.js#L1231-L1238)

```diff
-     function jJ(DD) {
-       var JD, FD;
-       let {
-         schematicData: xD,
-         updateSchematicData: pD,
-         publishFormEnabled: jD,
-         onClose: tD
-       } = DD;
+     function ji() {
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L1241-L1270` → after: `L1540-L1574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R1540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L1540-L1574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/149.js#L1540-L1574) · [Before (L1241-L1270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/149.js#L1241-L1270)

```diff
-       } = (0, dD.I)(), {
-         userContext: hD,
-         isUserContextUpdating: rD
-       } = (0, TD.b)(), GD = (0, bD.b)(), [BD, LD] = (0, kD.useState)([]), [nD, qD] = (0, kD.useState)([]), [ID, cD] = (0, kD.useState)(!0), [CD, ZD] = (0, kD.useState)(!1), [mD, KD] = (0, kD.useState)(null !== (JD = xD.customThumbnailId) && void 0 !== JD ? JD : null), [ED, YD] =  … [truncated]
- 
-       function gD(DD, JD) {
-         HD.current && (clearTimeout(HD.current), HD.current = null), YD(DD), null !== DD && JD && (HD.current = setTimeout((() => {
-           YD(null), HD.current = null
-         }), 5e3))
-       }(0, kD.useEffect)((() => () => {
-         clearTimeout(RD.current), clearTimeout(HD.current)
-       }), []);
-       const vD = (0, kD.useCallback)((() => {
-         cD(!0), VD.b.getOwnedThumbnails(hD).then((DD => {
-           const JD = [],
-             FD = [];
- ... (14 more removed lines; see GitHub link above)
+       } = (0, yI.D)(), {
+         isTouchScreen: JI,
+         isChatFoldedByPostMatch: iI
+       } = (0, hI.o)(["isTouchScreen", "isChatFoldedByPostMatch"]), pI = (0, VJ.e)(), mI = JI && pI, gI = (0, zI.D)(), [xI, kI] = (0, rI.useState)(!1), eI = (0, rI.useRef)(xI), DI = (0, rI.useRef)(null), {
+         messages: XI,
+         reportedPlayers: HI,
+         channel: qI
+       } = (0, ei.m)(), ZI = (0, rI.useRef)(0), KI = (0, rI.useRef)(""), cI = (0, rI.useRef)(null);
+       var nI;
+       nI = cI, (0, rI.useEffect)((() => {
+         if (!(0, gi.isIOS)()) return;
+         const II = nI.current;
+         let JI = null;
+         const iI = iI => {
+             const pI = iI.changedTouches[0];
+             JI = "none" === getComputedStyle(II).pointerEvents ? {
+ ... (19 more added lines; see GitHub link above)
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L1272-L1278` → after: `L1576-L1585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R1576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L1576-L1585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/149.js#L1576-L1585) · [Before (L1272-L1278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/149.js#L1272-L1278)

```diff
-       async function PD(DD, JD, FD) {
-         return VD.b.uploadSchematicThumbnail(hD, DD, JD, FD).then((() => {
-           gD({
-             text: yD("thumbnail:uploadedAwaitingModeration"),
-             type: "success"
-           }, !0), vD()
-         }))
+       const [CI, FI] = (0, rI.useState)(!1), [AI, VI] = (0, rI.useState)(!1), bI = (0, rI.useRef)(CI), WI = (0, rI.useRef)(null), GI = (0, rI.useRef)(!1), jI = (0, rI.useRef)(null), oI = (0, rI.useRef)(null), sI = (0, rI.useRef)(null), tI = (0, rI.useRef)(aI);
+       tI.current = aI;
+       const SI = (0, LI.n)();
+ 
+       function TI() {
+         eI.current = !1, kI(!1), oI.current.blur()
+       }
+ 
+       function dI(II) {
+         bI.current = II, FI(II)
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L1282-L1297` → after: `L1589-L1590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R1589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L1589-L1590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/149.js#L1589-L1590) · [Before (L1282-L1297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/149.js#L1282-L1297)

```diff
-         ND.current = Date.now(), RD.current = null;
-         const DD = aD.current;
-         aD.current = null, gD({
-           text: yD("thumbnail:settingThumbnail"),
-           type: "info"
-         }, !1), VD.b.setSchematicThumbnail(hD, xD.schematicId, DD).then((() => {
-           GD.current && (gD({
-             text: yD("thumbnail:thumbnailUpdated"),
-             type: "success"
-           }, !0), MD.current = DD, pD("customThumbnailId", DD), pD("customThumbnailBlurhash", void 0), pD("customThumbnailVariants", void 0))
-         })).catch((DD => {
-           GD.current && (gD({
-             text: DD.errorMessageForUser ? yD(DD.errorMessageForUser, DD.errorMessageTranslationParams) : yD("thumbnail:failedToSetThumbnail"),
-             type: "error"
-           }, !0), KD(MD.current))
-         }))
+         const II = oI.current.value;
+         oI.current.value = "", OI(II)
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L1301-L1308` → after: `L1594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R1594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L1594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/149.js#L1594) · [Before (L1301-L1308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/149.js#L1301-L1308)

```diff
-         KD(DD), aD.current = DD;
-         const JD = Date.now() - ND.current;
-         JD >= 1e3 ? lD() : (gD({
-           text: yD("thumbnail:settingThumbnail"),
-           type: "info"
-         }, !1), RD.current || (RD.current = setTimeout((() => {
-           lD()
-         }), 1e3 - JD)))
+         (0, ei.k)(II), (0, Ni.f)(), ZI.current = 0, dI(!1)
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L1310-L1328` → after: `L1596-L1732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R1596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L1596-L1732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/149.js#L1596-L1732) · [Before (L1310-L1328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/149.js#L1310-L1328)

```diff
-       return (0, kD.useEffect)((() => {
-         !1 === rD && vD()
-       }), [rD, vD]), (0, fD.jsxs)("div", {
-         className: "BloxdForm ThumbnailSection",
-         children: [(0, fD.jsxs)("div", {
-           className: "SectionTitle",
-           children: [yD("thumbnail:gameThumbnail"), ED && (0, fD.jsx)("span", {
-             className: eD()("ThumbnailActionMsg", `ThumbnailActionMsg--${ED.type}`),
-             children: ED.text
-           })]
-         }), (0, fD.jsxs)(SD.e, {
-           level: 2,
-           className: "SectionBody",
-           children: [nD.length > 0 && (0, fD.jsx)(xJ, {
-             rejectedThumbnails: nD,
-             isAcknowledging: CD,
- ... (3 more removed lines; see GitHub link above)
+ 
+       function RI(II, JI) {
+         0 === ZI.current && (KI.current = oI.current.value);
+         const iI = (0, ei.h)(ZI.current + II, JI);
+         ZI.current = iI.stepsBack, oI.current.value = 0 === iI.stepsBack ? KI.current : iI.text, setTimeout((() => {
+           oI.current && oI.current.setSelectionRange(-1, -1)
+         }), 0)
+       }
+ 
+       function QI() {
+         let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         cI.current && (!II && bI.current || (cI.current.scrollTop = 1e5))
+       }
+       return (0, Ei.e)(!0, xI, "ChatComponent", !0), (0, rI.useEffect)((() => ((0, Ni.k)(xI), () => {
+           (0, Ni.k)(!1)
+         })), [xI]), (0, Ai.i)(), (0, wI.d)("appManagerUpdated|menuStack", (() => {
+ ... (121 more added lines; see GitHub link above)
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L1330` → after: `L1734-L1735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R1734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L1734-L1735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/149.js#L1734-L1735) · [Before (L1330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/149.js#L1330)

```diff
-                   thumbnail: JD
+                   top: JI,
+                   height: pI
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L1332-L1340` → after: `L1737-L1740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R1737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L1737-L1740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/149.js#L1737-L1740) · [Before (L1332-L1340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/149.js#L1332-L1340)

```diff
-                 return VD.b.deleteSchematicThumbnail(hD, zJ(JD))
-               })));
-               if (!GD.current) return;
-               ZD(!1);
-               const JD = DD.filter((DD => "rejected" === DD.status));
-               JD.length > 0 && (console.error("Failed to acknowledge some thumbnail rejections:", JD), gD({
-                 text: yD("thumbnail:failedToHideRejections"),
-                 type: "error"
-               }, !0)), vD()
+                 iI.style.setProperty("--keyboard-top", `${JI+pI}px`)
+               }));
+             return () => {
+               pI(), iI.style.removeProperty("--keyboard-top"), qi.e.release(), yi.keyboardDown()
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L1342-L1348` → after: `L1742-L1755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R1742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L1742-L1755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/149.js#L1742-L1755) · [Before (L1342-L1348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/149.js#L1342-L1348)

```diff
-           }), (0, fD.jsxs)("div", {
-             className: "ThumbnailGrid",
-             children: [(0, fD.jsxs)(SD.e, {
-               level: 3,
-               surface: "raised",
-               className: eD()("ThumbnailGridItem ThumbnailGridItemDefault", {
-                 ThumbnailGridItemSelected: null === mD
+           }), [II, JI])
+         }(DI, xI && JI), (0, uI.jsx)(uI.Fragment, {
+           children: (0, uI.jsxs)("div", {
+             ref: DI,
+             className: EI()("Chat", {
+               Chatting: xI,
+               UnderTouchInventory: mI
+             }),
+             "data-camera-keeper": xI ? "" : void 0,
+             children: [(0, uI.jsx)("div", {
+               ref: cI,
+               className: EI()("ChatMessages", {
+                 HideScrollbar: !CI && !xI,
+                 NoScrolling: !(0, gi.isMobile)() && AI
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L1350-L1371` → after: `L1757-L1785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R1757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L1757-L1785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/149.js#L1757-L1785) · [Before (L1350-L1371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/149.js#L1350-L1371)

```diff
-               onClick: () => OD(null),
-               children: [(0, fD.jsx)(iD.b, {
-                 game: {
-                   schematicId: xD.schematicId,
-                   imageBlurhash: xD.imageBlurhash
-                 }
-               }), (0, fD.jsx)("div", {
-                 className: "ThumbnailGridItemLabel ThumbnailDefaultLabel",
-                 children: yD("general:default")
-               })]
-             }), ID && (0, fD.jsx)(uD.c, {}), BD.map((DD => {
-               var JD;
-               const FD = pJ(DD);
-               return (0, fD.jsxs)(SD.e, {
-                 level: 3,
-                 surface: "raised",
- ... (6 more removed lines; see GitHub link above)
+               children: (0, uI.jsx)(Pi.d, {
+                 messages: XI,
+                 reportedPlayers: HI
+               })
+             }), (JI || iI) && !xI && !mI && (0, uI.jsxs)("div", {
+               className: "ChatIcons",
+               children: [(0, uI.jsx)("button", {
+                 type: "button",
+                 className: "ChatIconWrapper SmallTextLight",
+                 "aria-label": II("general:chat"),
+                 ...(0, Li.h)((() => {
+                   kI(!0), sI.current.style.display = "flex", (0, gi.isIOS)() && oI.current.focus()
+                 }), "pointerup"),
+                 children: (0, uI.jsx)(fI.d, {
+                   name: "comment-dots",
+                   className: "ChatIcon"
+ ... (13 more added lines; see GitHub link above)
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L1373-L1444` → after: `L1787-L1793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R1787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L1787-L1793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/149.js#L1787-L1793) · [Before (L1373-L1444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/149.js#L1373-L1444)

```diff
-                 children: [null !== FD && (0, fD.jsx)("img", {
-                   src: FD,
-                   alt: DD.name
-                 }), (0, fD.jsx)(UD.S, {
-                   className: "ThumbnailDeleteButton",
-                   onClick: JD => async function(DD, JD) {
-                     DD.stopPropagation();
-                     const FD = await sD.NotificationProvider.showCustomPopup({
-                         body: DD => (0, fD.jsx)(FJ, {
-                           imageUrl: pJ(JD),
-                           thumbnailName: JD.name,
-                           onClose: JD => {
-                             JD && (oD.current = !0), DD()
-                           }
-                         }),
-                         middleScreenPopupClassName: "ThumbnailDeleteConfirmPopup",
- ... (56 more removed lines; see GitHub link above)
+                 onClick: II => {
+                   ei.c.selectNextChannel(), oI.current.focus()
+                 },
+                 children: (0, uI.jsx)("span", {
+                   className: "SmallTextBold",
+                   children: (0, uI.jsx)(MI.c, {
+                     text: qI.elementContent
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L1452-L1457` → after: `L1796-L1804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R1796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L1796-L1804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/149.js#L1796-L1804) · [Before (L1452-L1457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/149.js#L1452-L1457)

```diff
-               },
-               children: [(0, fD.jsx)(zD.e, {
-                 name: "plus"
-               }), (0, fD.jsx)("div", {
-                 className: "ThumbnailGridItemLabel",
-                 children: yD("thumbnail:uploadThumbnail")
+               }), qI && gI && (0, uI.jsx)(Gi, {}), (0, uI.jsx)("input", {
+                 className: "ChatInput",
+                 maxLength: YI._c,
+                 ref: oI,
+                 spellCheck: "false",
+                 autoComplete: "off",
+                 autoCorrect: "off",
+                 "aria-label": II("general:chat"),
+                 placeholder: qI ? `${qI.channelName} Chat${"touchOnly"===(0,wi.b)()||gI?"":" [Tab]"}` : ""
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L1460-L1461` → after: `L1807-L1830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R1807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L1807-L1830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/149.js#L1807-L1830) · [Before (L1460-L1461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/149.js#L1460-L1461)

```diff
-           })]
-         })]
+           })
+         })
+     }
+     const oi = ["W", "S", "D", "N", "T", "<tab>", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "<page-up>", "<page-down>", "B", "O", "H", "J", "F", "G", "J", "M", "<enter>", "L", "K", "E", "P", "R", "O", "U"];
+     var fi = iI(4343),
+       si = iI(4349),
+       ti = iI(42437),
+       Si = iI(7724);
+     const Ti = "AtFloatingSpot",
+       di = "--floating-stick-size";
+ 
+     function ai(II, JI, iI, pI) {
+       II.style.display = "";
+       const rI = II.offsetWidth,
+         mI = II.offsetHeight,
+         EI = Math.min(Math.max((JI.left + JI.right) / 2 - rI / 2, 8), window.innerWidth - 8 - rI);
+ ... (8 more added lines; see GitHub link above)
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L1470-L1478` → after: `L1835-L1841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R1835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L1835-L1841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/149.js#L1835-L1841) · [Before (L1470-L1478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/149.js#L1470-L1478)

```diff
-       let {
-         schematicData: JD,
-         setTexturePack: FD,
-         initializeTexturePack: sD,
-         publishFormEnabled: UD
-       } = DD;
-       const {
-         t: xD
-       } = (0, dD.I)(), [uD, pD] = (0, kD.useState)(null), [zD, jD] = (0, kD.useState)(null), [tD, yD] = (0, kD.useState)(!1), hD = (0, bD.b)(), rD = UD && !tD, GD = JD.customTexturePackKey;
+       const JI = [];
+       for (const iI of document.querySelectorAll(II)) {
+         const II = iI.getBoundingClientRect();
+         II.width > 0 && "visible" === getComputedStyle(iI).visibility && JI.push(II)
+       }
+       return JI
+     }
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L1480-L1482` → after: `L1843-L1885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R1843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L1843-L1885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/149.js#L1843-L1885) · [Before (L1480-L1482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/149.js#L1480-L1482)

```diff
-       function BD(DD) {
-         var JD;
-         pD(DD.metaData.id), jD(null !== (JD = DD.metaData.fromFolderName) && void 0 !== JD ? JD : null), (DD.metaData.id !== tJ.p.CUSTOM || DD.metaData.fromFolderName) && FD(DD)
+     function Yi(II, JI) {
+       return II.clientX >= JI.left - 8 && II.clientX <= JI.right + 8 && II.clientY >= JI.top - 8 && II.clientY <= JI.bottom + 8
+     }
+     var Ri = iI(12527);
+     const Qi = 1e3;
+     class Ui {
+       constructor(II) {
+         this.deps = II, this.phase = "idle", this.armTimer = null, this.suspended = !1
+       }
+       get locked() {
+         return "locked" === this.phase
+       }
+       get offered() {
+         return "armed" === this.phase || "ready" === this.phase
+       }
+       target(II) {
+ ... (27 more added lines; see GitHub link above)
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L1528` → after: `L1888-L1907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R1888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L1888-L1907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/149.js#L1888-L1907) · [Before (L1528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/149.js#L1528)

```diff
-     var GJ = FD(7795);
+     const li = 25 * Math.PI / 180,
+       vi = 45 * Math.PI / 180;
+     class zi extends Ui {
+       constructor() {
+         super(...arguments), this.speed = 0, this.armedSpeed = 0
+       }
+       get lockedSpeed() {
+         return this.armedSpeed
+       }
+       move(II, JI, iI) {
+         this.speed = iI;
+         const pI = Math.hypot(II, JI),
+           rI = pI > 0 ? Math.acos(Math.min(1, -JI / pI)) : Math.PI;
+         this.hold(pI >= .8 && rI <= li, pI >= .5 && rI <= vi)
+       }
+       onArm() {
+ ... (4 more added lines; see GitHub link above)
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L1531` → after: `L1910-L1920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R1910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L1910-L1920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/149.js#L1910-L1920) · [Before (L1531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/149.js#L1531)

```diff
-       var JD;
+       return II.animate([{
+         strokeDashoffset: 1
+       }, {
+         strokeDashoffset: 0
+       }], {
+         delay: 400,
+         duration: 600,
+         fill: "forwards"
+       })
+     }
+     const Jp = (0, rI.forwardRef)((function(II, JI) {
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L1533-L1535` → after: `L1922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R1922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L1922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/149.js#L1922) · [Before (L1533-L1535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/149.js#L1533-L1535)

```diff
-         gameCategory: FD,
-         setGameCategory: kD,
-         disabled: sD
+         className: iI
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L1537-L1551` → after: `L1924-L2017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R1924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L1924-L2017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/149.js#L1924-L2017) · [Before (L1537-L1551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/149.js#L1537-L1551)

```diff
-       const xD = null !== (JD = (0, yD.jb)(FD)) && void 0 !== JD ? JD : "other";
-       return (0, fD.jsxs)("div", {
-         className: "GameCategoryPicker",
-         children: [(0, fD.jsx)(GD.g, {
-           label: "worldBuilder:gameCategoryGroup",
-           className: "GameCategoryGroup",
-           disabled: sD,
-           children: (0, fD.jsx)(BD.e, {
-             options: yD.Y.map((DD => ({
-               value: DD,
-               label: yD.W[DD]
-             }))),
-             value: xD,
-             onChange: DD => {
-               DD.value !== xD && kD(yD.U[DD.value][0])
+       const pI = "round" === (0, Bi.db)().hudShape;
+       return (0, uI.jsx)("svg", {
+         className: iI,
+         viewBox: "0 0 100 100",
+         preserveAspectRatio: "none",
+         children: (0, uI.jsx)("rect", {
+           ref: JI,
+           x: "2",
+           y: "2",
+           width: "96",
+           height: "96",
+           rx: pI ? 48 : 0,
+           pathLength: 1
+         })
+       })
+     }));
+ ... (78 more added lines; see GitHub link above)
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L1554-L1571` → after: `L2100-L2214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R2100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L2100-L2214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/149.js#L2100-L2214) · [Before (L1554-L1571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/149.js#L1554-L1571)

```diff
-         }), (0, fD.jsx)(GD.g, {
-           label: "worldBuilder:gameCategory",
-           className: "GameCategory",
-           disabled: sD,
-           children: (0, fD.jsx)(SD.e, {
-             level: 2,
-             surface: "panel",
-             className: "GameCategoryOptions",
-             children: yD.U[xD].map((DD => (0, fD.jsx)(UD.X, {
-               active: DD === FD,
-               onClick: () => {
-                 kD(DD)
-               },
-               children: (0, yD.fb)(DD)
-             }, DD)))
-           })
- ... (2 more removed lines; see GitHub link above)
+         }
+         return mI
+       }(II, JI, iI);
+       if (0 === pI.length) return 'path("M0 0Z")';
+       if (1 === pI.length && 0 === pI[0].left && 0 === pI[0].top && pI[0].right === II && pI[0].bottom === JI) return "";
+       const rI = II => Math.round(10 * II) / 10;
+       return `path("${pI.map((II=>`M${rI(II.left)} ${rI(II.top)}H${rI(II.right)}V${rI(II.bottom)}H${rI(II.left)}Z`)).join("")}")`
+     }
+ 
+     function xp(II, JI, iI) {
+       let pI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 16;
+       const rI = [],
+         mI = 2 * iI / pI;
+       for (let EI = 0; EI < pI; EI++) {
+         const pI = JI - iI + EI * mI,
+           gI = pI + mI,
+ ... (99 more added lines; see GitHub link above)
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L1573` → after: `L2216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R2216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L2216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/149.js#L2216) · [Before (L1573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/149.js#L1573)

```diff
-     var LJ = FD(7699);
+     var Lp = iI(6945);
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L1577-L1578` → after: `L2220-L2596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R2220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L2220-L2596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/149.js#L2220-L2596) · [Before (L1577-L1578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/149.js#L1577-L1578)

```diff
-         editor: JD,
-         onClose: FD
+         onMove: JI,
+         mode: iI,
+         speedCurve: pI,
+         autorun: mI = !1,
+         keys: EI
+       } = II;
+       const gI = (0, rI.useRef)(null),
+         wI = (0, rI.useRef)(null),
+         MI = (0, rI.useRef)(null),
+         xI = (0, rI.useRef)(null),
+         kI = (0, rI.useRef)(null),
+         DI = (0, rI.useRef)(null),
+         LI = (0, rI.useRef)(new gp).current,
+         XI = (0, rI.useRef)(null),
+         HI = (0, rI.useRef)(null),
+         qI = (0, rI.useRef)(null),
+ ... (361 more added lines; see GitHub link above)
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L1582-L1611` → after: `L2600-L2705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R2600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L2600-L2705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/149.js#L2600-L2705) · [Before (L1582-L1611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/149.js#L1582-L1611)

```diff
-       } = (0, dD.I)(), {
-         schematicData: sD,
-         updateSchematicData: UD,
-         publishFormEnabled: uD,
-         formEnabled: pD
-       } = JD;
-       return (0, fD.jsxs)(fD.Fragment, {
-         children: [(0, fD.jsxs)(nD, {
-           icon: "pen-to-square",
-           title: kD("worldBuilder:basicsSection"),
-           disabled: !pD,
-           children: [(0, fD.jsx)(qD, {
-             label: kD("general:name"),
-             caption: kD("worldBuilder:schematicNameTagsHint"),
-             children: (0, fD.jsx)(xD.b, {
-               className: "SchematicPageName",
- ... (14 more removed lines; see GitHub link above)
+       } = (0, yI.D)(), pI = (0, rI.useRef)(!1);
+       (0, Zp.n)(fi.r.Jump, pI);
+       const mI = (0, rI.useRef)(null),
+         EI = (0, rI.useRef)(null),
+         gI = (0, rI.useRef)(null),
+         wI = (0, rI.useRef)(null),
+         MI = (0, rI.useRef)(null),
+         xI = (0, rI.useRef)(null),
+         kI = (0, rI.useRef)(!1),
+         eI = (II, JI) => {
+           pI.current = II, (0, si.z)(fi.r.Jump, II, JI)
+         },
+         PI = function() {
+           let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
+             isTrusted: !0,
+             timeStamp: performance.now()
+ ... (90 more added lines; see GitHub link above)
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L1614-L1639` → after: `L2708-L2716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R2708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L2708-L2716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/149.js#L2708-L2716) · [Before (L1614-L1639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/149.js#L1614-L1639)

```diff
-             gameCategory: sD.gameCategory,
-             setGameCategory: DD => UD("gameCategory", DD),
-             disabled: !uD
-           }), !0 === sD.gamePublished && (0, fD.jsx)(jJ, {
-             schematicData: sD,
-             updateSchematicData: UD,
-             publishFormEnabled: uD,
-             onClose: function() {
-               null === FD || void 0 === FD || FD()
-             }
-           }), (0, fD.jsx)(LJ.c, {})]
-         }), (0, fD.jsx)(cD, {
-           schematicData: sD,
-           updateSchematicData: UD,
-           publishFormEnabled: uD,
-           formEnabled: pD
- ... (10 more removed lines; see GitHub link above)
+             ref: EI,
+             className: "JumpLockRing"
+           }), (0, uI.jsxs)("div", {
+             ref: gI,
+             className: "JumpLockTarget",
+             children: [(0, uI.jsx)(fI.d, {
+               name: "lock"
+             }), iI("settingsMenu:jumpLock")]
+           })]
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L1645-L1683` → after: `L18917-L18924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R18917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L18917-L18924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/149.js#L18917-L18924) · [Before (L1645-L1683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/149.js#L1645-L1683)

```diff
-       let {
-         editor: JD
-       } = DD;
-       const {
-         t: FD
-       } = (0, dD.I)(), {
-         schematicData: kD,
-         formEnabled: sD,
-         hasUnsavedChanges: xD,
-         publishSuspendedUntil: jD
-       } = JD, tD = (0, YD.i)(), eD = !0 === kD.gamePublished ? jD : null, yD = sD && xD && null === eD;
-       return (0, fD.jsxs)("footer", {
-         className: "SchematicPageFooter",
-         children: [null !== eD && (0, fD.jsx)("div", {
-           className: "SchematicPageFooterNotice",
-           children: tD(eD)
- ... (23 more removed lines; see GitHub link above)
+       let JI = !0;
+       pI++, 1 === pI && mI();
+       const iI = () => {
+         JI && (JI = !1, null === II || void 0 === II || II.removeEventListener("abort", iI), pI--, 0 === pI && mI())
+       };
+       return null !== II && void 0 !== II && II.aborted ? iI() : null === II || void 0 === II || II.addEventListener("abort", iI, {
+         once: !0
+       }), iI
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L1686-L1696` → after: `L18927-L18930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R18927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L18927-L18930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/149.js#L18927-L18930) · [Before (L1686-L1696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/149.js#L1686-L1696)

```diff
-     function nJ(DD) {
-       let {
-         schematic: JD,
-         onSchematicUpdate: FD,
-         onClose: sD,
-         inSourceWorld: xD,
-         presetGameCategory: uD
-       } = DD;
-       const {
-         t: pD
-       } = (0, dD.I)();
+     function gI(II, JI) {
+       const iI = EI(JI);
+       return II.then(iI, iI), II
+     }
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L1698-L1729` → after: `L18932-L18933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R18932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L18932-L18933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/149.js#L18932-L18933) · [Before (L1698-L1729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/149.js#L1698-L1729)

```diff
-       function zD() {
-         null === sD || void 0 === sD || sD()
-       }
-       const jD = (0, GJ.b)(JD, {
-         onNavigateAway: zD,
-         inSourceWorld: xD,
-         presetGameCategory: uD
-       });
-       return (0, kD.useEffect)((() => {
-         null === FD || void 0 === FD || FD(jD.schematicData)
-       }), [jD.schematicData, FD]), (0, fD.jsxs)("div", {
-         className: "SchematicPage SchematicPagePopupVariant",
-         children: [(0, fD.jsxs)("div", {
-           className: "SchematicPageBody",
-           children: [(0, fD.jsx)(UD.e, {
-             onClick: zD,
- ... (16 more removed lines; see GitHub link above)
+     function wI() {
+       return pI > 0
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L1733-L1751` → after: `L18937-L18939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R18937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L18937-L18939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/149.js#L18937-L18939) · [Before (L1733-L1751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/149.js#L1733-L1751)

```diff
-       let {
-         schematic: JD,
-         onSchematicUpdate: FD,
-         onClose: kD,
-         inSourceWorld: UD,
-         presetGameCategory: xD
-       } = DD;
-       sD.NotificationProvider.showCustomPopup({
-         body: DD => (0, fD.jsx)(nJ, {
-           schematic: JD,
-           onSchematicUpdate: FD,
-           onClose: DD,
-           inSourceWorld: UD,
-           presetGameCategory: xD
-         }),
-         middleScreenPopupClassName: "SchematicPopup",
- ... (3 more removed lines; see GitHub link above)
+       return rI.add(II), () => {
+         rI.delete(II)
+       }
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L1754` → after: `L18942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R18942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L18942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/149.js#L18942) · [Before (L1754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/149.js#L1754)

```diff
-   7697: (DD, JD, FD) => {
+   41669: (II, JI, iI) => {
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L1756` → after: `L18944-L18947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R18944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L18944-L18947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/149.js#L18944-L18947) · [Before (L1756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/149.js#L1756)

```diff
-       c: () => rD
+       d: () => KI,
+       f: () => FI,
+       g: () => NI,
+       h: () => AI
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L1758-L1770` → after: `L18949-L18986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R18949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L18949-L18986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/149.js#L18949-L18986) · [Before (L1758-L1770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/149.js#L1758-L1770)

```diff
-     var kD = FD(66),
-       sD = FD(84),
-       UD = FD(1319),
-       xD = FD.n(UD),
-       dD = FD(1447),
-       uD = FD(1788),
-       pD = FD(1862),
-       zD = FD(1761),
-       jD = FD(1875),
-       tD = FD(7699),
-       eD = FD(1755),
-       yD = FD(7714),
-       hD = FD(1349);
+     var pI = iI(41673),
+       rI = iI(10254),
+       mI = iI(10335),
+       EI = iI(41677),
+       gI = iI(41681),
+       wI = iI(41690),
+       MI = iI(10689),
+       uI = iI(10803),
+       xI = iI(41693),
+       kI = iI(11008),
+       eI = iI(10089),
+       PI = iI(11270),
+       DI = iI(41696),
+       LI = iI(41705),
+       XI = iI(11308),
+       HI = iI(41713),
+ ... (22 more added lines; see GitHub link above)
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L1773-L1852` → after: `L18989-L19003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R18989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L18989-L19003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/149.js#L18989-L19003) · [Before (L1773-L1852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/149.js#L1773-L1852)

```diff
-       let {
-         editor: JD,
-         className: FD,
-         publishRefusal: UD = null
-       } = DD;
-       const {
-         t: rD
-       } = (0, dD.I)(), {
-         schematicData: GD,
-         formEnabled: BD,
-         publishFormEnabled: LD,
-         publishSuspendedUntil: SD
-       } = JD, fD = !BD || !LD, nD = (0, yD.i)(), [qD, ID] = (0, kD.useState)(!1), cD = () => {
-         ID(!1)
-       };
-       return (0, hD.jsxs)("div", {
- ... (64 more removed lines; see GitHub link above)
+       return `team-${II.iconName}`
+     }
+     const cI = new Map;
+     for (const [VI, bI] of Object.entries(ZI)) {
+       const II = yI(bI),
+         JI = hI.D[VI];
+       JI && cI.set(JI.toLowerCase(), {
+         icon: II,
+         mainRGB: "transparent",
+         chatTag: [],
+         nameTag: {
+           iconRGB: "white",
+           iconShadowRGB: "black"
+         },
+         visible: !0
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L1856` → after: `L19027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R19027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L19027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/149.js#L19027) · [Before (L1856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/149.js#L1856)

```diff
-   7748: (DD, JD, FD) => {
+   42596: (II, JI, iI) => {
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L1858-L1859` → after: `L19029-L19030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R19029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L19029-L19030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/149.js#L19029-L19030) · [Before (L1858-L1859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/149.js#L1858-L1859)

```diff
-       b: () => xD,
-       d: () => UD
+       c: () => EI,
+       g: () => mI
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L1861-L1863` → after: `L19032-L19042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R19032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L19032-L19042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/149.js#L19032-L19042) · [Before (L1861-L1863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/149.js#L1861-L1863)

```diff
-     var kD = FD(1455),
-       sD = FD(1927);
-     async function UD(DD, JD) {
+     var pI = iI(41810);
+     let rI = null;
+ 
+     function mI(II) {
+       rI = II
+     }
+ 
+     function EI() {
+       const II = rI;
+       if (void 0 === (null === II || void 0 === II ? void 0 : II.pR)) return null;
+       if ((0, pI.i)(II)) return !1;
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L1865` → after: `L19044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R19044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L19044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/149.js#L19044) · [Before (L1865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/149.js#L1865)

```diff
-         return await sD.b.getGame(DD, JD, !0)
+         return II.pR()
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L1867-L1868` → after: `L19046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R19046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L19046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/149.js#L19046) · [Before (L1867-L1868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/149.js#L1867-L1868)

```diff
-         if ((0, sD.e)(FD)) throw FD;
-         return console.error("Failed to get game, asking again", FD), await sD.b.getGame(DD, JD, !0)
+         return (0, pI.l)(II, JI), !1
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L1871-L1874` → after: `L19049-L19108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R19049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L19049-L19108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/149.js#L19049-L19108) · [Before (L1871-L1874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/149.js#L1871-L1874)

```diff
-     async function xD(DD) {
-       const JD = await fetch(`${kD.clientSideServerUrls.s3Url}/${DD}`, {
-         headers: {
-           Accept: "application/json"
+   },
+   41810: (II, JI, iI) => {
+     iI.d(JI, {
+       c: () => rI,
+       g: () => uI,
+       i: () => EI,
+       l: () => wI
+     });
+     var pI = iI(41570);
+     class rI extends Error {
+       constructor(II, JI) {
+         let iI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         super(`${II}: the module trapped${iI?" in an earlier call":""}: ${String(JI)}`, {
+           cause: JI
+         }), this.site = II, this.trap = JI, this.earlier = iI, this.name = "ModuleTrapError", JI instanceof Error && void 0 !== JI.stack && (this.stack = `${this.name}: ${this.message}\n${JI.stack}`)
+       }
+ ... (44 more added lines; see GitHub link above)
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L1876-L1879` → after: `L19110-L19113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R19110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L19110-L19113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/149.js#L19110-L19113) · [Before (L1876-L1879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/149.js#L1876-L1879)

```diff
-       });
-       if (404 === JD.status || 403 === JD.status) return null;
-       if (!JD.ok) throw new Error(`Failed to download the texture pack (${JD.status})`);
-       return await JD.json()
+         PI.then((II => {
+           eI(), mI(II)
+         }), xI)
+       }))
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L1882` → after: `L19116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R19116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L19116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/149.js#L19116) · [Before (L1882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/149.js#L1882)

```diff
-   7714: (DD, JD, FD) => {
+   41604: (II, JI, iI) => {
```

#### 113. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L1884-L1886` → after: `L19118-L19128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R19118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L19118-L19128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/149.js#L19118-L19128) · [Before (L1884-L1886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/149.js#L1884-L1886)

```diff
-       c: () => dD,
-       f: () => uD,
-       i: () => pD
+       A: () => KI,
+       B: () => XI,
+       C: () => qI,
+       e: () => yI,
+       h: () => PI,
+       j: () => hI,
+       n: () => LI,
+       r: () => HI,
+       t: () => DI,
+       u: () => cI,
+       w: () => ZI
```

#### 114. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L1888-L1891` → after: `L19130-L19140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R19130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L19130-L19140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/149.js#L19130-L19140) · [Before (L1888-L1891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/149.js#L1888-L1891)

```diff
-     var kD = FD(66),
-       sD = FD(1927),
-       UD = FD(1447),
-       xD = FD(1385);
+     var pI = iI(7244);
+     const rI = 30,
+       mI = 4;
+     let EI = 0,
+       gI = [],
+       wI = !1,
+       MI = !1,
+       uI = null,
+       xI = !1,
+       kI = Number.NEGATIVE_INFINITY,
+       eI = [];
```

#### 115. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L1894-L1931` → after: `L19143-L19146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R19143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L19143-L19146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/149.js#L19143-L19146) · [Before (L1894-L1931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/149.js#L1894-L1931)

```diff
-       let DD = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
-       const {
-         userContext: JD
-       } = (0, xD.b)(), [FD, UD] = (0, kD.useState)((() => ({
-         loading: DD && JD.isLoggedIn(),
-         eligibility: null
-       })));
-       if ((0, kD.useEffect)((() => {
-           if (!DD || !JD.isLoggedIn()) return void UD({
-             loading: !1,
-             eligibility: null
-           });
-           let FD = !1;
-           return sD.b.getCreatorEligibility(JD).then((DD => {
-             FD || UD({
-               loading: !1,
- ... (22 more removed lines; see GitHub link above)
+       0 === EI && (wI = !1, MI = !1, uI = null, xI = !1), EI++;
+       let II = !1;
+       return () => {
+         II || (II = !0, EI--)
```

#### 116. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L1936-L1945` → after: `L19151-L19163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R19151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L19151-L19163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/149.js#L19151-L19163) · [Before (L1936-L1945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/149.js#L1936-L1945)

```diff
-       const {
-         t: DD,
-         selectedLanguage: JD
-       } = (0, UD.I)();
-       return (FD, kD) => DD(FD, {
-         date: (0, UD.i)(JD.code, FD, kD, {
-           dateStyle: "medium",
-           timeStyle: "short"
-         })
-       })
+       let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : rI;
+       EI + gI.length === 0 && (wI = !1);
+       const JI = {
+         fps: II
+       };
+       return gI.push(JI), () => {
+         const II = gI.indexOf(JI);
+         II >= 0 && gI.splice(II, 1)
+       }
+     }
+ 
+     function LI(II) {
+       II && !MI && (MI = !0, uI = performance.now())
```

#### 117. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L1949-L1961` → after: `L19167-L19203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R19167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L19167-L19203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/149.js#L19167-L19203) · [Before (L1949-L1961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/149.js#L1949-L1961)

```diff
-       const {
-         t: DD,
-         selectedLanguage: JD
-       } = (0, UD.I)();
-       return FD => {
-         const kD = "worldBuilder:publishSuspended";
-         return DD(kD, {
-           date: (0, UD.i)(JD.code, kD, FD, {
-             dateStyle: "medium",
-             timeStyle: "short",
-             timeZone: "UTC"
-           })
-         })
+       return uI
+     }
+ 
+     function HI(II) {
+       xI = II
+     }
+ 
+     function qI() {
+       return xI
+     }
+ 
+     function hI(II) {
+       wI = II
+     }
+ 
+     function ZI() {
+ ... (21 more added lines; see GitHub link above)
```

#### 118. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L1965` → after: `L19207-L19210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R19207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L19207-L19210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/149.js#L19207-L19210) · [Before (L1965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/149.js#L1965)

```diff
-   7795: (DD, JD, FD) => {
+   42023: (II, JI, iI) => {
+     function pI(II) {
+       return "fetch" === II || "timeout" === II || "integrity" === II ? "download" : "browser"
+     }
```

#### 119. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L1967` → after: `L19212-L19219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R19212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L19212-L19219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/149.js#L19212-L19219) · [Before (L1967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/149.js#L1967)

```diff
-       b: () => LD
+       b: () => rI,
+       e: () => wI,
+       i: () => uI,
+       m: () => gI,
+       o: () => EI,
+       s: () => MI,
+       u: () => pI,
+       x: () => mI
```

#### 120. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L1969-L1983` → after: `L19221-L19249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R19221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L19221-L19249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/149.js#L19221-L19249) · [Before (L1969-L1983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/149.js#L1969-L1983)

```diff
-     var kD = FD(66),
-       sD = FD(123),
-       UD = FD(734),
-       xD = FD(708),
-       dD = FD(3864),
-       uD = FD(1972),
-       pD = FD(18),
-       zD = FD(2711),
-       jD = FD(1927),
-       tD = FD(3095),
-       eD = FD(1748),
-       yD = FD(2114),
-       hD = FD(1385),
-       rD = FD(1942),
-       GD = FD(7714);
+     const rI = "https://discord.gg/playbloxd";
+ 
+     function mI(II, JI) {
+       return "download" === II ? {
+         icon: "wifi",
+         title: "wasmScreens:downloadFailedTitle",
+         help: "wasmScreens:downloadFailedHelp",
+         helpValues: {},
+         discordLink: !1,
+         confirm: "general:tryAgain",
+         cancel: "general:back"
+       } : "memory" === II || "noContext" === II || "graphicsLost" === II ? {
+         icon: "face-dizzy",
+         title: `wasmUnsupported:${II}Title`,
+         help: `wasmUnsupported:${II}Help${JI?"App":""}`,
+         helpValues: {},
+ ... (13 more added lines; see GitHub link above)
```

#### 121. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L1987-L2007` → after: `L19253-L19254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R19253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L19253-L19254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/149.js#L19253-L19254) · [Before (L1987-L2007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/149.js#L1987-L2007)

```diff
-         schematicId: DD.schematicId,
-         name: DD.name,
-         description: DD.description,
-         gamePublished: JD,
-         gameCategory: DD.gameCategory,
-         defaultGamemode: DD.defaultGamemode,
-         voidDeathHeight: DD.voidDeathHeight,
-         disableKeepInventory: DD.disableKeepInventory,
-         disableTpRequests: DD.disableTpRequests,
-         disableLobbySpawn: DD.disableLobbySpawn,
-         disableMobs: DD.disableMobs,
-         disableSpawnProtection: DD.disableSpawnProtection,
-         disableFallDamage: DD.disableFallDamage,
-         worldBorder: DD.worldBorder,
-         hideLobbyCode: DD.hideLobbyCode,
-         enableSmpMarketplace: DD.enableSmpMarketplace,
- ... (5 more removed lines; see GitHub link above)
+         ...mI(II, JI),
+         help: JI ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${II}StillHelp`
```

#### 122. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L2012-L2030` → after: `L19259-L19266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R19259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L19259-L19266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/149.js#L19259-L19266) · [Before (L2012-L2030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/149.js#L2012-L2030)

```diff
-       var JD, FD;
-       let {
-         onNavigateAway: LD,
-         inSourceWorld: SD = !1,
-         canManage: fD = !0,
-         presetGameCategory: nD = null
-       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-       const {
-         userContext: qD
-       } = (0, hD.b)(), ID = (0, rD.useNavigatePreserveSearch)(), [cD, CD] = (0, kD.useState)({
-         ...DD,
-         gameCategory: null !== nD && void 0 !== nD ? nD : DD.gameCategory
-       }), [ZD, VD] = (0, kD.useState)("Enter"), [bD, TD] = (0, kD.useState)(void 0), [iD, mD] = (0, kD.useState)(!1), KD = (0, kD.useRef)(BD(DD, DD.gamePublished)), ED = (0, kD.useRef)(void 0), YD = "Enter" === ZD, MD = null !== (JD = null === (FD = (0, GD.c)(fD).eligibility) ||  … [truncated]
- 
-       function RD(DD, JD) {
-         CD((FD => ({
- ... (3 more removed lines; see GitHub link above)
+       return {
+         icon: "face-dizzy",
+         title: `wasmUnsupported:${II}Title`,
+         help: "wasmScreens:noContextHelp",
+         helpValues: {},
+         discordLink: !1,
+         confirm: "general:tryAgain",
+         cancel: "general:back"
```

#### 123. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L2032-L2034` → after: `L19268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R19268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L19268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/149.js#L19268) · [Before (L2032-L2034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/149.js#L2032-L2034)

```diff
-       const HD = (0, kD.useCallback)((DD => {
-         ED.current = DD, TD(DD)
-       }), []);
+     }
```

#### 124. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L2036-L2037` → after: `L19270-L19280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R19270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L19270-L19280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/149.js#L19270-L19280) · [Before (L2036-L2037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/149.js#L2036-L2037)

```diff
-       function oD() {
-         return (0, uD.t)((0, UD.D)(cD.schematicId), cD)
+     function wI(II, JI) {
+       return {
+         icon: "face-dizzy",
+         title: "wasmScreens:crashTitle",
+         help: JI ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
+         helpValues: {
+           code: II.code
+         },
+         discordLink: JI,
+         confirm: "general:reload",
+         cancel: "general:back"
```

#### 125. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L2040-L2065` → after: `L19284-L19292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R19284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L19284-L19292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/149.js#L19284-L19292) · [Before (L2040-L2065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/149.js#L2040-L2065)

```diff
-       function gD(DD, JD) {
-         VD("Loading");
-         const FD = BD(cD, DD),
-           kD = bD !== ED.current ? bD : void 0;
-         jD.b.updateSchematic(qD, FD, kD, JD).then((JD => {
-           let {
-             customTexturePackKey: kD
-           } = JD;
-           VD("Success"), RD("customTexturePackKey", kD), KD.current = FD, ED.current = void 0, TD(void 0), !DD || cD.gamePublished || LD || yD.h.showGamePublished(cD.name, oD()), setTimeout((() => {
-             RD("gamePublished", DD), VD("Enter")
-           }), 1e3)
-         })).catch((DD => {
-           if (DD instanceof xD.c && DD.errorMessageForUser === dD.T && void 0 === JD) return VD("Enter"), void mD(!0);
-           var FD;
-           (console.error("Failed to save schematic:", DD), VD("Error"), DD instanceof xD.c && DD.errorMessageForUser) && eD.NotificationProvider.showAlertPopup({
-             title: "worldBuilder:changesNotSaved",
- ... (10 more removed lines; see GitHub link above)
+     function MI() {
+       return {
+         icon: "face-dizzy",
+         title: "wasmScreens:turnstilePageTitle",
+         help: "wasmScreens:turnstilePageHelp",
+         helpValues: {},
+         discordLink: !1,
+         confirm: "general:ok",
+         cancel: null
```

#### 126. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L2068-L2090` → after: `L19298-L19302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R19298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L19298-L19302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/149.js#L19298-L19302) · [Before (L2068-L2090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/149.js#L2068-L2090)

```diff
-         schematicData: cD,
-         updateSchematicData: RD,
-         setTexturePack: TD,
-         initializeTexturePack: HD,
-         updateState: ZD,
-         formEnabled: YD,
-         publishFormEnabled: ND,
-         hasUnsavedChanges: aD,
-         publishSuspendedUntil: MD,
-         canEditSourceWorld: !SD,
-         saveSchematic: gD,
-         unpublishSchematic: function() {
-           eD.NotificationProvider.showPromptPopup({
-             icon: "rocket-launch",
-             title: "worldBuilder:unpublishAsGameConfirmTitle",
-             subtitle: "worldBuilder:unpublishAsGameConfirmSubtitle",
- ... (7 more removed lines; see GitHub link above)
+         icon: "wifi",
+         title: "wasmScreens:disconnectedTitle",
+         help: iI ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
+         helpValues: {
+           reason: II.reason
```

#### 127. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L2092-L2111` → after: `L19304-L19349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R19304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L19304-L19349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/149.js#L19304-L19349) · [Before (L2092-L2111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/149.js#L2092-L2111)

```diff
-         askingPublishingPolicy: iD,
-         answerPublishingPolicy: function(DD) {
-           mD(!1), DD && gD(!0, dD.V)
-         },
-         editSourceWorld: function() {
-           VD("Loading"), tD.d.getSourceWorld(cD.schematicId).then((DD => {
-             zD.gameBridge.send("leaveGame", {
-               reloadPath: "/"
-             }), (0, pD.m)("other"), ID((0, sD.c)("classic", DD)), null === LD || void 0 === LD || LD()
-           })).catch((DD => {
-             console.error("Failed to get source world:", DD), VD("Error"), setTimeout((() => {
-               VD("Enter")
-             }), 1e3)
-           }))
-         },
-         playGame: function() {
- ... (4 more removed lines; see GitHub link above)
+         discordLink: null === II.name,
+         confirm: JI ? "general:reconnect" : II.requiresRefresh ? "general:reload" : "general:ok",
+         cancel: null
+       }
+     }
+   },
+   41570: (II, JI, iI) => {
+     iI.d(JI, {
+       d: () => gI,
+       h: () => mI,
+       j: () => MI
+     });
+     var pI = iI(4);
+     const rI = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;
+ 
+     function mI(II) {
+ ... (30 more added lines; see GitHub link above)
```

#### 128. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L2115` → after: `L19353-L19373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R19353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L19353-L19373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/149.js#L19353-L19373) · [Before (L2115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/149.js#L2115)

```diff
-   7683: () => {}
+   13795: II => {
+     II.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAICAYAAADA+m62AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAHklEQVR4nGNY3x/6nxjMQH2Fcyq8/hODaWA11d0IAPvLyX36T0UzAAAAAElFTkSuQmCC"
+   },
+   21850: II => {
+     II.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJUAAAC4CAYAAADqkK6nAAAAAXNSR0IArs4c6QAAAuxJREFUeJzt1jFOFHEchuEfxpqeaGusuYDhCpbewMbEwmNYmNBwA0quYLgAtaGF2HuBtVpEWHBNXnBXnqeanUzxT+bNtzMDsOl21nhm8eCnYBvd2c6zxzwFT8N9S7WYmfn0am9mZl6+2H2M87DhLi5/zMzM5/Pvy1u3GrJU5FYt1WJm … [truncated]
+   },
+   23846: II => {
+     II.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJUlEQVR4nGMwsIpkIAYz0FThfyjGymcgVSFMEJtCsBjJCgcgeABOGmAZtndiFgAAAABJRU5ErkJggg=="
+   },
+   23848: II => {
+     II.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJ0lEQVR4nGMwsIpkIAYzQBn/kTBWMQYsgtgwA+0UMuBTNIgU4g1wAE6xgffL0CuLAAAAAElFTkSuQmCC"
+   },
+   23852: II => {
+     II.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJElEQVR4nGMwsIpkIAYzkKrwPxLGKsZAc4UMaJh8hdQPHoIKAboeZhN3YNlSAAAAAElFTkSuQmCC"
+   },
+   23855: II => {
+ ... (5 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/150.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/150.js` (76 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/150.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/150.js#L4)

```diff
-   7679: (DD, JD, FD) => {
+   39070: (II, JI, iI) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L6-L8` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/150.js#L6) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/150.js#L6-L8)

```diff
-       c: () => tD,
-       g: () => jD,
-       j: () => eD
+       b: () => kI
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L10-L12` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/150.js#L8-L9) · [Before (L10-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/150.js#L10-L12)

```diff
-     var kD = FD(1530),
-       sD = (FD(7683), FD(1447)),
-       UD = FD(1319),
+     var pI = iI(1639),
+       rI = iI(1427),
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L14-L17` → after: `L11-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L11-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/150.js#L11-L15) · [Before (L14-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/150.js#L14-L17)

```diff
-       dD = FD(1761),
-       uD = (FD(66), FD(6565)),
-       pD = FD(1788),
-       zD = FD(1349);
+       EI = iI(2048),
+       gI = iI(2046),
+       wI = iI(2845),
+       MI = iI(2640),
+       uI = iI(1453);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L21-L26` → after: `L31-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L31-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/150.js#L31-L36) · [Before (L21-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/150.js#L21-L26)

```diff
-         children: JD,
-         label: FD,
-         className: UD,
-         circleInfoText: uD,
-         disabled: jD,
-         onLabelClick: tD
+         title: rI,
+         buttonText: kI,
+         onClick: eI,
+         analyticsClick: PI,
+         touchPressOn: DI,
+         compact: LI = !1
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L28-L30` → after: `L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/150.js#L38) · [Before (L28-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/150.js#L28-L30)

```diff
-       const {
-         t: eD
-       } = (0, sD.I)(), yD = (0, zD.jsxs)(kD.e, {
+       return (0, uI.jsxs)(pI.d, {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L32-L34` → after: `L40-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L40-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/150.js#L40-L41) · [Before (L32-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/150.js#L32-L34)

```diff
-         surface: "panel",
-         className: xD()("Label", {
-           ClickableLabel: void 0 !== tD
+         className: mI()("ShopHyperOffer", {
+           Compact: LI
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L36-L38` → after: `L43-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L43-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/150.js#L43-L59) · [Before (L36-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/150.js#L36-L38)

```diff
-         onClick: tD,
-         children: [eD(FD), uD && (0, zD.jsx)(pD.e, {
-           name: "circle-info"
+         "data-pad-focusable": !0,
+         ...(0, EI.getAnalyticsClickAttributes)(PI),
+         ...DI ? (0, gI.h)(eI, DI) : {
+           onClick: eI
+         },
+         children: [(0, uI.jsx)(wI.c, {
+           className: "ShopHyperOfferLogo"
+         }), (0, uI.jsx)("div", {
+           className: "ShopHyperOfferTitle",
+           children: (0, uI.jsx)(MI.c, {
+             text: null !== (JI = xI(rI)) && void 0 !== JI ? JI : ""
+           })
+         }), !LI && void 0 !== kI && (0, uI.jsx)("div", {
+           className: "ShopHyperOfferButton",
+           children: (0, uI.jsx)(MI.c, {
+             text: null !== (iI = xI(kI)) && void 0 !== iI ? iI : ""
+ ... (1 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L58-L61` → after: `L75-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L75-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/150.js#L75-L79) · [Before (L58-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/150.js#L58-L61)

```diff
-         checked: JD,
-         setChecked: FD,
-         disabled: sD = !1,
-         ariaLabel: UD
+         columns: JI,
+         rows: iI,
+         getRowKey: rI,
+         renderRow: gI,
+         className: wI
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L63-L79` → after: `L81-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L81-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/150.js#L81-L93) · [Before (L63-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/150.js#L63-L79)

```diff
-       return (0, zD.jsx)(kD.e, {
-         level: 2,
-         surface: "panel",
-         className: "OtherInput ClickableOtherInput",
-         "data-pad-focusable": !0,
-         "aria-disabled": sD || void 0,
-         onClick: DD => {
-           sD || FD(!JD)
-         },
-         children: (0, zD.jsx)(uD.d, {
-           checked: JD,
-           onChange: DD => {
-             FD(DD.target.checked)
-           },
-           disabled: sD,
-           ariaLabel: UD
- ... (1 more removed lines; see GitHub link above)
+       return (0, EI.jsxs)("table", {
+         className: mI()("Table", wI),
+         children: [(0, EI.jsx)("thead", {
+           children: (0, EI.jsx)("tr", {
+             children: JI.map((II => (0, EI.jsx)("th", {
+               children: II.header
+             }, II.key)))
+           })
+         }), (0, EI.jsx)("tbody", {
+           children: iI.map(((II, JI) => (0, EI.jsx)(pI.Fragment, {
+             children: gI(II, JI)
+           }, rI(II))))
+         })]
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L85-L87` → after: `L179-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L179-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/150.js#L179-L181) · [Before (L85-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/150.js#L85-L87)

```diff
-         checked: JD,
-         setChecked: FD,
-         disabled: kD
+         place: JI,
+         hidden: iI = !1,
+         children: pI
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L89-L91` → after: `L183-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L183-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/150.js#L183-L185) · [Before (L89-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/150.js#L89-L91)

```diff
-       return (0, zD.jsx)("div", {
-         className: xD()("SwitchContainer", {
-           SwitchContainerDisabled: kD
+       return "OverHotbar" !== JI ? (0, EI.jsx)("div", {
+         className: rI()("ClientGameCentreSlot", JI, {
+           Hidden: iI
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L93-L101` → after: `L187-L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L187-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/150.js#L187-L194) · [Before (L93-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/150.js#L93-L101)

```diff
-         onClick: () => {
-           kD || FD(!JD)
-         },
-         children: (0, zD.jsx)(uD.d, {
-           checked: JD,
-           onChange: DD => {
-             FD(DD.target.checked)
-           },
-           disabled: !!kD
+         children: pI
+       }) : (0, EI.jsx)(mI.f, {
+         children: (0, EI.jsx)("div", {
+           className: "ClientGameOverHotbar",
+           children: (0, EI.jsx)("div", {
+             className: "ClientGameCentreSlot OverHotbar",
+             children: pI
+           })
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L106-L108` → after: `L199-L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L199-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/150.js#L199-L202) · [Before (L106-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/150.js#L106-L108)

```diff
-   42467: (DD, JD, FD) => {
-     FD.r(JD), FD.d(JD, {
-       default: () => GJ
+   66808: (II, JI, iI) => {
+     iI.d(JI, {
+       c: () => EI,
+       g: () => wI
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L110-L119` → after: `L204-L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L204-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/150.js#L204-L286) · [Before (L110-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/150.js#L110-L119)

```diff
-     FD(42475);
-     var kD = FD(2053),
-       sD = FD(1447),
-       UD = FD(7034),
-       xD = FD(5907),
-       dD = FD(1942),
-       uD = FD(38879),
-       pD = FD(1530),
-       zD = (FD(4822), FD(66)),
-       jD = FD(1319),
+     var pI = iI(66811),
+       rI = iI(47009),
+       mI = iI(19);
+     const EI = "clientGame:mapVote";
+     class gI {
+       constructor(II, JI) {
+         this.Mx = II, this.api = JI, this.view = {
+           hidden: !1,
+           pending: null
+         }, this.unsent = !1, this.spacingTimer = null, this.cardsKey = "", this.pendingTimer = null, this.vote = II => {
+           this.unsent = !0, this.set({
+             hidden: !0,
+             pending: II
+           }), this.flush()
+         }, this.addMap = (II, JI) => {
+           this.api.sendMessageToServer(pI.g, {
+ ... (67 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L121-L134` → after: `L288-L414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L288-L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/150.js#L288-L414) · [Before (L121-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/150.js#L121-L134)

```diff
-       eD = FD(7679),
-       yD = FD(4832),
-       hD = FD(4841),
-       rD = FD(1862),
-       GD = FD(38446),
-       BD = FD(38478),
-       LD = FD(84),
-       SD = FD(5051),
-       fD = FD(2204),
-       nD = FD(39009),
-       qD = FD(1349);
-     const ID = 40,
-       cD = 200,
-       CD = "GiftCardPrinting";
+       EI = iI(66811),
+       gI = iI(42458),
+       wI = iI(1908),
+       MI = iI(39070),
+       uI = iI(2764),
+       xI = iI(2753),
+       kI = iI(7969),
+       eI = iI(1639),
+       PI = iI(4325),
+       DI = iI(2648),
+       LI = iI(7064),
+       XI = iI(5438),
+       HI = iI(2002),
+       qI = iI(1680),
+       hI = iI(1689),
+       ZI = iI(12),
+ ... (111 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L138-L141` → after: `L418-L419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L418-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/150.js#L418-L419) · [Before (L138-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/150.js#L138-L141)

```diff
-         card: JD,
-         to: FD,
-         from: kD,
-         message: UD
+         name: JI,
+         src: iI
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L145` → after: `L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/150.js#L423) · [Before (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/150.js#L145)

```diff
-       } = (0, sD.I)();
+       } = (0, cI.D)();
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L147-L154` → after: `L425-L428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L425-L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/150.js#L425-L428) · [Before (L147-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/150.js#L147-L154)

```diff
-         className: "GiftCardPrintCard",
-         children: [(0, qD.jsx)("div", {
-           className: "GiftCardPrintCardBrand",
-           children: "bloxd.io"
-         }), "" !== FD && (0, qD.jsx)("div", {
-           children: xD("giftCard:printCardTo", {
-             name: FD
-           })
+         className: "MapAddConfirmCard",
+         children: [(0, SI.jsx)("img", {
+           alt: "",
+           src: iI
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L156-L161` → after: `L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/150.js#L430) · [Before (L156-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/150.js#L156-L161)

```diff
-           className: "GiftCardPrintCardGems",
-           children: xD("giftCard:codeGems", {
-             gems: JD.gems.toLocaleString()
-           })
-         }), "" !== UD && (0, qD.jsx)("p", {
-           className: "GiftCardPrintCardMessage",
+           className: "MapAddConfirmName",
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L171-L172` → after: `L433-L434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L433-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/150.js#L433-L434) · [Before (L171-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/150.js#L171-L172)

```diff
-           className: "GiftCardPrintCardRedeem",
-           children: xD("giftCard:printCardRedeem")
+           className: "MapAddConfirmText",
+           children: pI("mapPick:confirmText")
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L180` → after: `L441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/150.js#L441) · [Before (L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/150.js#L180)

```diff
-         cards: FD
+         price: JI
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L182-L239` → after: `L443-L445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L443-L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/150.js#L443-L445) · [Before (L182-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/150.js#L182-L239)

```diff
-       const {
-         t: kD
-       } = (0, sD.I)(), [UD, xD] = (0, zD.useState)(FD[0].code), [dD, uD] = (0, zD.useState)(""), [pD, jD] = (0, zD.useState)(""), [tD, eD] = (0, zD.useState)(""), yD = null !== (JD = FD.find((DD => DD.code === UD))) && void 0 !== JD ? JD : FD[0];
-       (0, nD.c)(CD, !0);
-       const hD = DD => `${kD("giftCard:codeGems",{gems:DD.gems.toLocaleString()})} \xb7 ${(0,GD.i)(DD.code)}`,
-         BD = {
-           card: yD,
-           to: dD,
-           from: pD,
-           message: tD
-         };
-       return (0, qD.jsxs)("div", {
-         className: "GiftCardPrint",
-         children: [(0, qD.jsx)("h2", {
-           children: kD("giftCard:printTitle")
-         }), (0, qD.jsxs)("div", {
- ... (42 more removed lines; see GitHub link above)
+       return (0, SI.jsxs)("span", {
+         className: "MapAddPrice",
+         children: [(0, SI.jsx)(jI.f, {}), JI]
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L263` → after: `L451-L453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L451-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/150.js#L451-L453) · [Before (L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/150.js#L263)

```diff
-         card: JD
+         adding: JI,
+         price: iI,
+         onOpen: pI
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L267-L284` → after: `L457-L466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L457-L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/150.js#L457-L466) · [Before (L267-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/150.js#L267-L284)

```diff
-       } = (0, sD.I)(), kD = JD.gems.toLocaleString();
-       return (0, qD.jsxs)("li", {
-         className: "GiftCardCode",
-         children: [(0, qD.jsx)("span", {
-           className: "SmallTextBold",
-           children: FD("giftCard:codeGems", {
-             gems: kD
-           })
-         }), "active" === JD.status ? (0, qD.jsx)(BD.c, {
-           text: (0, GD.i)(JD.code)
-         }) : (0, qD.jsx)("span", {
-           className: "GiftCardCodeStatus",
-           children: FD(KD[JD.status])
-         }), "active" === JD.status && JD.redeemableAt > Date.now() && (0, qD.jsx)("span", {
-           className: "GiftCardCodeWait",
-           children: FD("giftCard:redeemableFrom", {
- ... (2 more removed lines; see GitHub link above)
+       } = (0, cI.D)();
+       return (0, SI.jsxs)("button", {
+         type: "button",
+         className: "MapAddHeaderButton",
+         disabled: JI,
+         ...(0, nI.h)(pI, "pointerup"),
+         children: [(0, SI.jsx)(wI.d, {
+           name: "plus"
+         }), rI(JI ? "mapPick:adding" : "mapPick:addMapShort"), !JI && (0, SI.jsx)(QI, {
+           price: iI
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L291` → after: `L473-L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L473-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/150.js#L473-L476) · [Before (L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/150.js#L291)

```diff
-         intentIds: JD
+         maps: JI,
+         imageDir: iI,
+         onPick: pI,
+         onBack: rI
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L295-L349` → after: `L480-L494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L480-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/150.js#L480-L494) · [Before (L295-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/150.js#L295-L349)

```diff
-       } = (0, sD.I)(), [kD, UD] = (0, zD.useState)(null), [xD, dD] = (0, zD.useState)(!1), [uD, pD] = (0, zD.useState)(!0), [jD, tD] = (0, zD.useState)(0), [eD, yD] = (0, zD.useState)(JD);
-       eD !== JD && (yD(JD), tD(0)), (0, zD.useEffect)((() => {
-         let DD, FD = !1;
-         pD(!0);
-         const kD = JD => {
-           pD(!1);
-           const FD = ED[jD];
-           JD || void 0 === FD || (DD = setTimeout((() => {
-             tD(jD + 1)
-           }), FD))
-         };
-         return async function() {
-           return (await (0, mD.postJsonWithMetricsCookiesAndJsonResponse)(`${iD.clientSideServerUrls.indexUrl}${TD.d}`, {}, {
-             retries: 1
-           })).cards
-         }().then((DD => {
- ... (39 more removed lines; see GitHub link above)
+       } = (0, cI.D)();
+       return (0, SI.jsxs)("div", {
+         className: "MapAddPicker",
+         children: [(0, SI.jsxs)("div", {
+           className: "MapVoteHeader MapAddPickerHeader",
+           children: [(0, SI.jsx)("span", {
+             className: "MapVoteTitle",
+             children: mI("mapPick:pickTitle")
+           }), (0, SI.jsxs)("button", {
+             type: "button",
+             className: "MapVoteHide",
+             ...(0, nI.h)(rI, "pointerup"),
+             children: [(0, SI.jsx)(wI.d, {
+               name: "arrow-left"
+             }), mI("mapPick:back")]
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L351-L357` → after: `L496-L507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L496-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/150.js#L496-L507) · [Before (L351-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/150.js#L351-L357)

```diff
-         }), GD.length > 0 && (0, qD.jsx)("ul", {
-           className: "GiftCardCodeList",
-           children: GD.map((DD => (0, qD.jsx)(MD, {
-             card: DD
-           }, DD.code)))
-         }), SD.length > 0 && (0, qD.jsx)(VD, {
-           cards: SD
+         }), (0, SI.jsx)("div", {
+           className: "MapAddPickerMaps",
+           children: JI.map((II => {
+             const [JI, rI, mI] = II;
+             return (0, SI.jsx)(vI, {
+               name: rI,
+               src: `/textures/games/${iI}/${mI}`,
+               onPick: () => {
+                 pI(II)
+               }
+             }, JI)
+           }))
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L417-L419` → after: `L512-L539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L512-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/150.js#L512-L539) · [Before (L417-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/150.js#L417-L419)

```diff
-     function DJ(DD, JD) {
-       const FD = AD[DD];
-       return (Math.floor(JD / FD) + 1) * FD
+     function vI(II) {
+       let {
+         name: JI,
+         src: iI,
+         onPick: rI
+       } = II;
+       const [mI, EI] = (0, pI.useState)(!1);
+       return (0, SI.jsxs)(eI.d, {
+         as: "button",
+         level: 2,
+         surface: "tint",
+         type: "button",
+         className: "MapAddPickerMap",
+         ...(0, nI.h)(rI, "pointerup"),
+         children: [(0, SI.jsx)("span", {
+           className: "MapAddPickerMapImage",
+ ... (12 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L430-L436` → after: `L543-L560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L543-L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/150.js#L543-L560) · [Before (L430-L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/150.js#L430-L436)

```diff
-       return {
-         kind: "info",
-         key: "giftCard:paymentUnconfirmed",
-         values: {
-           reference: DD
-         }
-       }
+       var JI;
+       let {
+         addedBy: iI
+       } = II;
+       const {
+         t: pI
+       } = (0, cI.D)(), rI = null === (JI = (0, yI.n)("players").byId[iI]) || void 0 === JI ? void 0 : JI.name, mI = rI ? pI("mapPick:addedBy", {
+         player: (0, sI.d)(rI, oI.gameBridge.latest("hiddenPlayerNames"))
+       }) : pI("mapPick:addedTag");
+       return (0, SI.jsxs)("span", {
+         className: "MapVoteCardAdded",
+         children: [(0, SI.jsx)(wI.d, {
+           name: "plus"
+         }), (0, SI.jsx)("span", {
+           className: "MapVoteCardAddedText",
+           children: mI
+ ... (2 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L440-L553` → after: `L578-L579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L578-L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/150.js#L578-L579) · [Before (L440-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/150.js#L440-L553)

```diff
-       const DD = (0, kJ.e)(),
-         [JD, FD] = (0, zD.useState)(null),
-         [kD, sD] = (0, zD.useState)([]),
-         [UD, xD] = (0, zD.useState)((() => dJ)),
-         [dD] = (0, zD.useState)((() => new JJ.d(oD.getBillingClient, oD.addPurchaseRecordOrTimerListener))),
-         uD = (0, zD.useRef)(new Set),
-         pD = (0, zD.useRef)(!1);
- 
-       function jD(DD) {
-         sD((JD => JD.includes(DD) ? JD : [...JD, DD]))
-       }(0, zD.useEffect)((() => {
-         pD.current = !0;
-         const DD = dD.listen(),
-           JD = uD.current;
-         return () => {
-           pD.current = !1, DD();
- ... (98 more removed lines; see GitHub link above)
+       const II = (0, qI.p)();
+       return 1 === II.length && II[0] === xJ && ((0, qI.r)(xJ), !0)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L557-L564` → after: `L583-L592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L583-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/150.js#L583-L592) · [Before (L557-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/150.js#L557-L564)

```diff
-       const JD = Math.max(1, DD);
-       return {
-         "--gift-card-columns": JD,
-         "--gift-card-phone-columns": 4 === JD ? 2 : JD
-       }
-     }
- 
-     function jJ() {
+       var JI, iI, rI, kI, PI;
+       let {
+         maps: qI,
+         myVoteWeight: yI,
+         votes: NI,
+         imageDir: AI,
+         mutationLabel: VI,
+         className: bI,
+         mapAdd: GI
+       } = II;
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L567-L581` → after: `L595-L645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L595-L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/150.js#L595-L645) · [Before (L567-L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/150.js#L567-L581)

```diff
-       } = (0, sD.I)(), {
-         onSale: JD,
-         cards: FD,
-         waiverRequired: kD
-       } = function() {
-         var DD, JD;
-         const [FD, kD] = (0, zD.useState)(null), [sD, UD] = (0, zD.useState)(!0), [xD, dD] = (0, zD.useState)(0);
-         (0, zD.useEffect)((() => {
-           let DD, JD = !1;
-           return QD().then((DD => {
-             JD || (kD(DD), UD(!1))
-           }), (FD => {
-             console.warn("Billing: loading the gift card offering failed, so the page shows US list prices until it loads:", FD), JD || (UD(!1), DD = setTimeout((() => {
-               dD((DD => DD + 1))
-             }), PD))
+       } = (0, cI.D)(), oI = yI > 1, sI = (0, uI.i)(), tI = !oI && sI, [TI, RI] = (0, pI.useState)(null), QI = (0, HI.h)(CI.c, NI.getView()), {
+         isTouchScreen: vI,
+         loadingOverlayVisible: zI
+       } = (0, ZI.o)(["isTouchScreen", "loadingOverlayVisible"]), kJ = (0, KI.f)().length > 0, PJ = function(II, JI) {
+         const [iI, rI] = (0, pI.useState)(null);
+         return (0, pI.useLayoutEffect)((() => {
+           if (!II) return;
+           const iI = () => {
+             const iI = II.getBoundingClientRect(),
+               pI = II => [...document.querySelectorAll(II.join(","))].flatMap((II => {
+                 const JI = II.getBoundingClientRect(),
+                   pI = (JI.left + JI.right) / 2,
+                   rI = (0, IJ.e)(II) && !II.closest(".HudPreviewStage");
+                 return JI.width > 0 && JI.height > 0 && pI > iI.left && pI < iI.right && rI ? [JI] : []
+               })),
+               mI = JI && matchMedia("(orientation: portrait)").matches,
+ ... (35 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L583` → after: `L647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/150.js#L647) · [Before (L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/150.js#L583)

```diff
-             JD = !0, clearTimeout(DD)
+             II = !1
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L585-L595` → after: `L649-L674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L649-L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/150.js#L649-L674) · [Before (L585-L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/150.js#L585-L595)

```diff
-         }), [xD]);
-         const uD = null !== (DD = null === FD || void 0 === FD ? void 0 : FD.packages) && void 0 !== DD ? DD : null,
-           pD = null !== uD && uD.size > 0;
-         let jD;
-         return jD = pD ? aD.c.flatMap((DD => {
-           const JD = uD.get(DD.sku);
-           return JD ? [XD(DD, JD, (0, gD.d)(JD))] : []
-         })) : aD.c.map((DD => XD(DD, null, sD ? null : vD.format(DD.usdPrice)))), {
-           onSale: pD,
-           cards: jD,
-           waiverRequired: null === (JD = null === FD || void 0 === FD ? void 0 : FD.waiverRequired) || void 0 === JD || JD
+         }), [II]), JI
+       }(), XJ = YI(GI, NI, AI, LJ), HJ = OI(), qJ = LJ && null !== HJ && (null !== XJ.maps || XJ.adding);
+       ! function(II) {
+         const JI = (0, pI.useRef)(!1);
+         (0, pI.useEffect)((() => {
+           II && !JI.current && (JI.current = !0, (0, WI.c)({
+             id: "map_vote.add_map_shown"
+           }))
+         }), [II])
+       }(qJ && !XJ.adding && !QI.hidden && !zI && !kJ);
+       const hJ = (0, XI.c)(),
+         ZJ = !vI && !QI.hidden && !kJ && !hJ;
+       (0, LI.e)(!0, ZJ, xJ, !0);
+       const KJ = ZJ && !zI;
+       (0, pI.useEffect)((() => {
+         if (!KJ) return;
+ ... (10 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L597-L612` → after: `L676-L716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L676-L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/150.js#L676-L716) · [Before (L597-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/150.js#L597-L612)

```diff
-       }(), {
-         buyHeld: UD,
-         notice: xD,
-         boughtIntentIds: dD,
-         waiverRefused: uD,
-         buy: pD
-       } = pJ(), jD = kD || uD, [GD, BD] = (0, zD.useState)(!1), LD = !jD || GD, [SD, fD] = (0, zD.useState)(0), [nD, ID] = (0, zD.useState)(!1), cD = (0, zD.useRef)(null);
-       if (dD.length > 0) return (0, qD.jsx)(ND, {
-         intentIds: dD
-       });
-       const CD = () => {
-           var DD, JD;
-           null === (DD = cD.current) || void 0 === DD || null === (JD = DD.querySelector(".GiftCardConsent")) || void 0 === JD || JD.scrollIntoView({
-             block: "nearest",
-             behavior: "smooth"
-           }), fD((DD => DD + 1)), ID(!0)
+       }), [KJ, NI]);
+       const yJ = tI && !zI;
+       (0, pI.useEffect)((() => {
+         yJ && (0, xI.h)()
+       }), [yJ]);
+       const cJ = null !== (JI = null !== (iI = QI.pending) && void 0 !== iI ? iI : null === (rI = qI.find((II => II[6]))) || void 0 === rI ? void 0 : rI[0]) && void 0 !== JI ? JI : null,
+         nJ = null !== (kI = null === (PI = qI.find((II => II[0] === cJ))) || void 0 === PI ? void 0 : PI[1]) && void 0 !== kI ? kI : null;
+       return zI ? null : QI.hidden ? (0, SI.jsx)(gI.f, {
+         children: (0, SI.jsxs)(eI.d, {
+           as: "button",
+           level: 3,
+           surface: "hud",
+           type: "button",
+           className: "MapVoteChip",
+           "data-over-keys": "",
+           ...(0, nI.h)((() => {
+ ... (25 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L614-L625` → after: `L718-L723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L718-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/150.js#L718-L723) · [Before (L614-L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/150.js#L614-L625)

```diff
-         ZD = DD => {
-           BD(DD), ID(!1)
-         };
-       return (0, qD.jsxs)("div", {
-         className: "PremiumCurrencyBundles GiftCardPicker",
-         ref: cD,
-         children: [!JD && (0, qD.jsx)("p", {
-           className: "GiftCardComingSoon SmallTextBold",
-           children: DD("giftCard:comingSoon")
-         }), JD && jD && (0, qD.jsx)(eD.g, {
-           className: tD()("GiftCardConsent", {
-             GiftCardConsentReminded: nD
+         children: (0, SI.jsxs)(eI.d, {
+           level: 3,
+           surface: "hud",
+           ref: RI,
+           className: mI()("MapVoteStrip", bI, {
+             Touch: vI
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L627-L653` → after: `L725-L738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L725-L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/150.js#L725-L738) · [Before (L627-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/150.js#L627-L653)

```diff
-           label: "giftCard:consent",
-           onLabelClick: () => {
-             ZD(!GD)
-           },
-           children: (0, qD.jsx)(eD.c, {
-             checked: GD,
-             setChecked: ZD,
-             ariaLabel: DD("giftCard:consent")
-           })
-         }, SD), JD && jD && nD && (0, qD.jsx)("p", {
-           className: "GiftCardConsentNeeded SmallTextBold",
-           role: "alert",
-           children: DD("giftCard:consentNeeded")
-         }, `reminder${SD}`), (0, qD.jsx)(hD.g, {
-           notice: xD,
-           className: "SmallTextBold"
- ... (11 more removed lines; see GitHub link above)
+           children: [(0, SI.jsxs)("div", {
+             className: "MapVoteHeader",
+             children: [(0, SI.jsx)("span", {
+               className: "MapVoteTitle",
+               children: jI("clientGameLobby:voteTitle")
+             }), (0, SI.jsx)("span", {
+               className: "MapVoteHint",
+               children: jI("clientGameLobby:voteHint")
+             }), tI && (0, SI.jsx)(MI.b, {
+               title: jI("hyperMapVote:popupTitle"),
+               compact: !0,
+               analyticsClick: {
+                 id: "map_vote.get_hyper",
+                 value: "strip"
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L655-L677` → after: `L740-L787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L740-L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/150.js#L740-L787) · [Before (L655-L677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/150.js#L655-L677)

```diff
-               bonusPercent: JD.bonusPercent,
-               children: (0, qD.jsx)("div", {
-                 className: "PremiumCurrencyBundleBuyArea",
-                 onClick: null === xD || LD ? void 0 : CD,
-                 children: (0, qD.jsx)(rD.q, {
-                   className: "PremiumCurrencyBundleBuy",
-                   disabled: null === xD || !LD,
-                   loading: UD,
-                   ariaLabel: DD("giftCard:buyLabel", {
-                     amount: sD,
-                     price: null !== (FD = JD.price) && void 0 !== FD ? FD : "\u2026"
-                   }),
-                   onClick: () => {
-                     null !== xD && pD(xD, jD && GD)
-                   },
-                   children: null !== (kD = JD.price) && void 0 !== kD ? kD : (0, qD.jsx)("span", {
- ... (7 more removed lines; see GitHub link above)
+               touchPressOn: "pointerup",
+               onClick: () => {
+                 (0, xI.d)("voteStrip")
+               }
+             }), qJ && (0, SI.jsx)(UI, {
+               adding: XJ.adding,
+               price: HJ,
+               onOpen: () => {
+                 XJ.adding || XJ.pressAdd()
+               }
+             }), (0, SI.jsxs)("button", {
+               type: "button",
+               className: "MapVoteHide",
+               ...(0, nI.h)((() => {
+                 NI.setHidden(!0)
+               }), "pointerup"),
+ ... (32 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L689` → after: `L791-L801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L791-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/150.js#L791-L801) · [Before (L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/150.js#L689)

```diff
-     function GJ() {
+     function DJ(II) {
+       let {
+         map: JI,
+         chance: iI,
+         mine: rI,
+         onVote: EI,
+         showHeads: gI,
+         imageDir: MI,
+         mutationLabel: uI,
+         addShown: xI
+       } = II;
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L692-L774` → after: `L804-L844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L804-L844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/150.js#L804-L844) · [Before (L692-L774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/150.js#L692-L774)

```diff
-       } = (0, sD.I)();
-       return (0, tJ.o)() ? (0, qD.jsxs)(UD.d, {
-         children: [(0, qD.jsxs)("main", {
-           className: "GiftCardPageBody",
-           children: [(0, qD.jsxs)("header", {
-             className: "GiftCardPageHeader",
-             children: [(0, qD.jsx)("h1", {
-               className: "FullyFancyText",
-               children: DD("giftCard:heading")
-             }), (0, qD.jsx)("p", {
-               className: "SmallTextBold",
-               children: DD("giftCard:subline")
-             })]
-           }), (0, qD.jsx)(jJ, {}), (0, qD.jsxs)("div", {
-             className: "GiftCardPageColumns",
-             children: [(0, qD.jsxs)("section", {
- ... (67 more removed lines; see GitHub link above)
+       } = (0, cI.D)(), [DI, LI, XI, , HI, , , qI, hI, ZI] = JI, [KI, yI] = (0, pI.useState)(!1);
+       return (0, SI.jsxs)(eI.d, {
+         as: "button",
+         level: 2,
+         surface: "tint",
+         type: "button",
+         className: mI()("MapVoteCard", {
+           Mine: rI
+         }),
+         "aria-pressed": rI,
+         ...(0, nI.h)((() => {
+           rI || EI(DI)
+         }), "pointerup"),
+         children: [(0, SI.jsxs)("div", {
+           className: "MapVoteCardImage",
+           children: [null !== hI && (0, SI.jsx)(kI.d, {
+ ... (25 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L776-L787` → after: `L846-L854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L846-L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/150.js#L846-L854) · [Before (L776-L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/150.js#L776-L787)

```diff
-         }), (0, qD.jsx)(xD.b, {})]
-       }) : (0, qD.jsx)(UD.d, {
-         children: (0, qD.jsx)("main", {
-           className: "GiftCardPageBody",
-           children: (0, qD.jsxs)("header", {
-             className: "GiftCardPageHeader",
-             children: [(0, qD.jsx)("h1", {
-               className: "FullyFancyText",
-               children: DD("giftCard:heading")
-             }), (0, qD.jsx)("p", {
-               className: "SmallTextBold",
-               children: DD("giftCard:notSoldHere")
+         }), (0, SI.jsxs)("div", {
+           className: "MapVoteCardInfo",
+           children: [(0, SI.jsx)("span", {
+             className: "MapVoteCardName",
+             children: LI
+           }), (0, SI.jsxs)("span", {
+             className: "MapVoteCardVotes",
+             children: [qI.length, (0, SI.jsx)(wI.d, {
+               name: "user"
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L790` → after: `L864-L891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L864-L891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/150.js#L864-L891) · [Before (L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/150.js#L790)

```diff
-         })
+         }), (0, SI.jsxs)("div", {
+           className: "MapVoteCardFooter",
+           children: [gI && (0, SI.jsx)(LJ, {
+             voters: qI
+           }), (0, SI.jsx)("span", {
+             className: "MapVoteCardChance",
+             children: PI("clientGameLobby:chance", {
+               percent: iI
+             })
+           })]
+         })]
+       })
+     }
+ 
+     function LJ(II) {
+       let {
+ ... (12 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L794` → after: `L895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/150.js#L895) · [Before (L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/150.js#L794)

```diff
-   38441: (DD, JD, FD) => {
+   66815: (II, JI, iI) => {
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L796` → after: `L897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/150.js#L897) · [Before (L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/150.js#L796)

```diff
-       b: () => xD,
+       g: () => eI,
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L798` → after: `L899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/150.js#L899) · [Before (L798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/150.js#L798)

```diff
-       d: () => dD
+       f: () => PI
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L800` → after: `L901-L910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L901-L910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/150.js#L901-L910) · [Before (L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/150.js#L800)

```diff
-     var kD = FD(38432);
+     var pI = iI(1427),
+       rI = iI.n(pI),
+       mI = iI(1908),
+       EI = iI(1639),
+       gI = iI(2008),
+       wI = iI(7080),
+       MI = iI(7976),
+       uI = iI(4411),
+       xI = iI(66818),
+       kI = iI(1453);
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L803-L805` → after: `L913-L956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L913-L956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/150.js#L913-L956) · [Before (L803-L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/150.js#L803-L805)

```diff
-       return new Date(DD).toLocaleString(void 0, {
-         dateStyle: "medium",
-         timeStyle: "short"
+       let {
+         titleId: JI,
+         title: iI,
+         meta: pI,
+         leading: MI,
+         className: xI,
+         children: eI,
+         footer: PI
+       } = II;
+       return (0, kI.jsx)(wI.c, {
+         close: uI.p,
+         togglePointerLock: !1,
+         className: "MatchBoardOverlay",
+         children: (0, kI.jsxs)(EI.d, {
+           as: "section",
+           level: 3,
+ ... (28 more added lines; see GitHub link above)
```
