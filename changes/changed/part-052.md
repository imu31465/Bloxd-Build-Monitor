# Changed — Bundle Modifications Report (Part 052 / 133)

- **Updated at**: `2026-12-19T01:24 JST`
- **Part**: `52 / 133` (**340** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 051](part-051.md) · [Part 053 →](part-053.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/266.js` (kq0h7.48001e13 → wnn0nb.b9159c50 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/266.js` (345 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927)

#### 159. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L3798-L3837` → after: `L3290-L3871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R3290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L3290-L3871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L3290-L3871) · [Before (L3798-L3837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L3798-L3837)

```diff
-     let TS = !1;
-     const SS = [],
-       HS = {
-         message: "You do not have permission to view the code.",
-         type: "warning"
-       },
-       IS = (0, TO.memo)((function(OO) {
-         var DO, MO, CO, fO;
-         let {
-           show: hO,
-           onOpen: cO,
-           onClose: JO,
-           isLobbyCode: FO
-         } = OO;
-         const tO = (0, TO.useRef)(""),
-           [oO, vO] = (0, TO.useState)(null),
- ... (24 more removed lines; see GitHub link above)
+     const sY = {
+       textTooShort: "feedback:tooShort",
+       textTooLong: "feedback:invalid",
+       badCategory: "feedback:invalid",
+       badSeverity: "feedback:invalid",
+       tooManyAttachments: "feedback:tooManyFiles",
+       attachmentTooLarge: "feedback:fileTooBig",
+       attachmentTypeNotAllowed: "feedback:fileTypeClips",
+       invalid: "feedback:invalid"
+     };
+ 
+     function QY(ee, Pe) {
+       return "attachmentTypeNotAllowed" !== ee || tY(Pe) ? sY[ee] : "feedback:fileTypeImages"
+     }
+     var xY = Ne(6143);
+     const RY = {
+ ... (566 more added lines; see GitHub link above)
```

#### 160. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L3839` → after: `L3873-L3903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R3873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L3873-L3903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L3873-L3903) · [Before (L3839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L3839)

```diff
-           hO && (RD.current = null)
+           if (Pe && null !== qP) return function(ee) {
+             if (we) return () => {};
+             let Pe = null,
+               Ne = null;
+             const Me = () => {
+                 var ee;
+                 null !== Ne && (clearTimeout(Ne), Ne = null), null === (ee = Pe) || void 0 === ee || ee.disconnect(), Pe = null
+               },
+               qe = () => {
+                 const Pe = ge(ee);
+                 null !== Pe && (we = !0, Me(), (0, ne.reportAnalyticsClick)({
+                   id: "settings.unknown_tab_seen",
+                   value: Ce(window.location.hostname, Be(Pe))
+                 }))
+               };
+             return Ne = setTimeout((() => {
+ ... (15 more added lines; see GitHub link above)
```

#### 161. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L3841-L3858` → after: `L3905-L3934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R3905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L3905-L3934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L3905-L3934) · [Before (L3841-L3858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L3841-L3858)

```diff
-         const {
-           worldPanelHud: eD
-         } = (0, FM.n)(["worldPanelHud"]), YD = (0, lT.n)(), WD = OO => {
-           !hO || "xL" === OO && FO || (RD.current = OO, kM.current = !0)
-         };
-         (0, HO.f)("OpenReportMenu", (() => {
-           WD("xL")
-         })), (0, HO.f)("OpenStoreFromCodeEditor", (() => {
-           WD("store")
-         })), (0, TO.useEffect)((() => {
-           const OO = RD.current,
-             DO = (0, dT.p)(YD);
-           null === OO || "xL" === OO && ("makeReport" === DO || "makeDiscordReport" === DO) || "store" === OO && YD.some((OO => "page" === OO.kind)) || (RD.current = null, YD.every((OO => "pause" === OO.kind)) ? FO ? (jD.current = bM.current, SO.k.kL("EditLobbyCode", {
-             pos: oO
-           })) : SO.k.kL("EditCodeBlock", {
-             pos: oO,
- ... (2 more removed lines; see GitHub link above)
+         const yP = (0, Me.useCallback)((ee => {
+             re((() => ee))
+           }), []),
+           YP = (0, Me.useRef)(!1),
+           tP = (0, Me.useCallback)((async () => {
+             const ee = fe.current;
+             if (null !== ee) {
+               fe.current = null, re(null), YP.current = !0;
+               try {
+                 await ee()
+               } finally {
+                 YP.current = !1
+               }
+             }
+           }), []),
+           lP = (0, Me.useCallback)((async ee => {
+ ... (14 more added lines; see GitHub link above)
```

#### 162. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L3860-L3861` → after: `L3936-L3941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R3936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L3936-L3941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L3936-L3941) · [Before (L3860-L3861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L3860-L3861)

```diff
-           if (hO) return () => {
-             jD.current = null
+           if (!Pe) return;
+           const ee = me.h.registerStepBack((() => !!YP.current || null !== fe.current && (tP().then((() => {
+             (0, he.x)(me.h.stack()) === He.k.SETTINGS && me.h.back()
+           })), !0)));
+           return () => {
+             ee(), tP()
```

#### 163. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L3863-L3866` → after: `L3943-L3954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R3943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L3943-L3954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L3943-L3954) · [Before (L3863-L3866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L3863-L3866)

```diff
-         }), [hO]);
-         const [fD, ND] = function() {
-           const [OO, DO] = (0, TO.useState)(TS);
-           return (0, HO.f)("CodeEditorAiHelperShown", (OO => {
+         }), [Pe, tP]), Pe ? (0, tN.jsx)(bP.d, {
+           tabs: eP.map((ee => ({
+             value: ee,
+             icon: Se.b[ee].icon,
+             label: Ke(Se.b[ee].displayName)
+           }))),
+           value: PP,
+           ariaLabel: Ke("general:settings"),
+           swipeable: !0,
+           tabsRef: Je,
+           tallTabs: !0,
+           onChange: ee => {
```

#### 164. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L3868-L3909` → after: `L3956-L3976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R3956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L3956-L3976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L3956-L3976) · [Before (L3868-L3909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L3868-L3909)

```diff
-           })), [OO, (0, TO.useCallback)((OO => {
-             TS = OO, SO.k.kL("CodeEditorAiHelperShown", OO)
-           }), [])]
-         }(), [lD, dD] = (0, TO.useState)(null), [qD, hD] = (0, TO.useState)([]), [rD, cD] = (0, TO.useState)(0), [JD, BD] = (0, TO.useState)(0), [mD, FD] = (0, TO.useState)(""), tD = (0, TO.useRef)(null), [vD, VD] = (0, TO.useState)(FO ? tT.g : null), bD = FO || null !== oO, GD = … [truncated]
-           [sO.d]: ""
-         }), [RM, jM] = (0, TO.useState)(void 0), fM = `${pM.gameNameWithVariation}/${pM.lobbyName}`;
-         (0, TO.useEffect)((() => {
-           jM(void 0)
-         }), [fM]);
-         const [NM, lM] = (0, TO.useState)({
-           assets: {},
-           revision: 0
-         }), dM = (0, TO.useRef)(NM), hM = (0, TO.useCallback)((OO => {
-           var DO;
-           OO.revision < dM.current.revision || (dM.current = OO, lM(OO), TD(OO.startupError ? `Schematics could not load: ${OO.startupError}` : ""), null === (DO = QT.current) || void 0 === DO || DO.onLobbyFilesChanged({
-             ...MT.current,
- ... (26 more removed lines; see GitHub link above)
+           },
+           children: (0, tN.jsx)("div", {
+             ref: ve,
+             className: "SettingsMenu",
+             children: (0, tN.jsxs)("div", {
+               className: "SettingsMenuRight",
+               children: [(0, tN.jsx)(DY, {
+                 tab: PP,
+                 inGame: Ue,
+                 minChunkAddDist: null !== Ae && void 0 !== Ae ? Ae : pY,
+                 setApplySettingsCallback: yP
+               }, PP), null !== Ge && (0, tN.jsx)("div", {
+                 className: "SettingsMenuRightFooter",
+                 children: (0, tN.jsx)(eN.e, {
+                   className: "SettingsMenuRightFooterButton",
+                   onClick: () => {
+ ... (5 more added lines; see GitHub link above)
```

#### 165. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L3911` → after: `L3978-L10537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R3978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L3978-L10537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L3978-L10537) · [Before (L3911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L3911)

```diff
-           }), 3e3)
+           })
+         }) : null
+       }));
+     var nY = Ne(4883);
+ 
+     function UY() {
+       const {
+         userContext: ee
+       } = (0, ye.d)(), [Pe] = (0, Me.useState)(nY.f);
+       return (0, tN.jsxs)("div", {
+         className: "CharacterCustomisationLoading",
+         children: [(0, tN.jsx)("div", {
+           className: "CharacterCustomisationLoadingItems"
+         }), (0, tN.jsx)("div", {
+           className: MM()("CharacterCustomisationLoadingFigure", {
+             CharacterCustomisationLoadingJsCanvas: Pe
+ ... (6544 more added lines; see GitHub link above)
```

#### 166. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L3913-L4010` → after: `L10539-L10557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R10539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L10539-L10557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L10539-L10557) · [Before (L3913-L4010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L3913-L4010)

```diff
-         const ET = (0, TO.useCallback)((function() {
-             let OO = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-             vM.current && VM.current && (uO.gameBridge.send("sendCodeCollab", {
-               sT: AO.d.Leave,
-               AT: (0, AO.z)(VM.current),
-               sQ: !!OO || null
-             }), vM.current = !1, VM.current = null), UM(null)
-           }), []),
-           PT = (0, TO.useCallback)((OO => {
-             const DO = {
-               kind: "lobby",
-               path: OO
-             };
-             VM.current = DO, cM(OO), tO.current = "", uO.gameBridge.send("sendCodeCollab", {
-               sT: AO.d.Join,
-               AT: (0, AO.z)(DO)
- ... (82 more removed lines; see GitHub link above)
+         qe > 0 && console.info(`Lucky Skin Block's Before: ${qe} stills in ${Math.round(performance.now()-Ne)} ms`)
+       }
+ 
+       function Se(ee) {
+         var Pe, Ne;
+         (null === (Pe = Xe.current) || void 0 === Pe ? void 0 : Pe.pointerId) === ee.pointerId && (Xe.current = null, de.current || (He.current = ZR(He.current, he.current), Ve(), null === (Ne = le.current) || void 0 === Ne || Ne.turnCamera(He.current)))
+       }(0, Me.useEffect)((() => {
+         "stills" === Qe && Ve()
+       }), [Qe, Ve]), (0, Me.useEffect)((() => () => {
+         for (const ee of he.current) ee && zR(ee);
+         he.current = []
+       }), []);
+       const Ze = ye,
+         je = Ze ? {
+           onPointerDown: ee => {
+             null === Xe.current && (ee.currentTarget.setPointerCapture(ee.pointerId), Xe.current = {
+ ... (3 more added lines; see GitHub link above)
```

#### 167. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L4030-L4059` → after: `L10560-L10563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R10560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L10560-L10563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L10560-L10563) · [Before (L4030-L4059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L4030-L4059)

```diff
-           yT = hO && (0, vT.i)(YD);
-         FT(yT, RT), (0, TO.useEffect)((() => {
-           if (TD(""), !hO || !FO) return;
-           let OO = !1;
-           return dM.current = {
-             assets: {},
-             revision: 0
-           }, lM(dM.current), aD({
-             action: "state"
-           }).then((DO => {
-             OO || hM(DO)
-           })).catch((DO => {
-             console.error("Could not load project schematics", DO), OO || TD("Could not load schematics. Reopen the Code Editor to retry.")
-           })), () => {
-             OO = !0
-           }
- ... (14 more removed lines; see GitHub link above)
+           onPointerMove: ee => {
+             const Pe = Xe.current;
+             var Ne;
+             null !== Pe && Pe.pointerId === ee.pointerId && (He.current = Pe.startTurn - (ee.clientX - Pe.startX) * VR, Ve(), de.current || null === (Ne = le.current) || void 0 === Ne || Ne.turnCamera(He.current))
```

#### 168. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L4061-L4078` → after: `L10565-L10602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R10565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L10565-L10602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L10565-L10602) · [Before (L4061-L4078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L4061-L4078)

```diff
-           BT = (0, TO.useCallback)((() => {
-             if (!VM.current || "lobby" !== VM.current.kind) return;
-             const OO = LM.trim();
-             (0, jO.x)(OO) ? (uO.gameBridge.send("sendCodeCollab", {
-               sT: AO.d.ReloadAsVariation,
-               AT: (0, AO.z)(VM.current),
-               yT: OO
-             }), PM(!1)) : zT({
-               message: "Variation must be 1-32 characters: A-Z, a-z, 0-9, _, -",
-               type: "warning"
-             })
-           }), [LM]),
-           oT = (0, TO.useCallback)((OO => {
-             uO.gameBridge.send("sendCodeCollab", {
-               sT: AO.d.SetEngine,
-               AT: (0, AO.z)({
- ... (2 more removed lines; see GitHub link above)
+           onPointerUp: Se,
+           onPointerCancel: Se
+         } : {};
+       return (0, tN.jsxs)("div", {
+         className: MM()("DailyDropRevealFigures", {
+           DailyDropRevealFiguresTurnable: Ze
+         }, Ye),
+         children: [(0, tN.jsxs)("div", {
+           className: "DailyDropRevealFigure",
+           children: [(0, tN.jsxs)(yM.e, {
+             level: 2,
+             surface: "card",
+             className: "DailyDropRevealFigureArt",
+             ...je,
+             children: ["stills" === Qe && (0, tN.jsx)("canvas", {
+               ref: ue,
+ ... (22 more added lines; see GitHub link above)
```

#### 169. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L4080-L4118` → after: `L10604-L10609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R10604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L10604-L10609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L10604-L10609) · [Before (L4080-L4118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L4080-L4118)

```diff
-               yT: OO
-             })
-           }), []),
-           IS = (0, TO.useCallback)((OO => {
-             if (!GM.current && GD && (VO.current || FO)) {
-               if (FO) {
-                 var DO;
-                 const MO = (0, RO.o)(MT.current, bM.current),
-                   TO = (0, eO.o)(OO, MO);
-                 return tO.current = TO, AM((OO => ({
-                   ...OO,
-                   [bM.current]: TO
-                 }))), void(null === (DO = QT.current) || void 0 === DO || DO.onDocTextChanged(bM.current, TO))
-               }
-               tO.current = OO, FD(OO)
-             }
- ... (23 more removed lines; see GitHub link above)
+               children: (0, tN.jsx)(hQ.d, {
+                 ref: le,
+                 loadingCover: !1,
+                 onReady: () => {
+                   var ee, Ne;
+                   null === (ee = le.current) || void 0 === ee || ee.resetCamera(), null === (Ne = le.current) || void 0 === Ne || Ne.setAllCosmetics(Pe)
```

#### 170. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L4120-L4222` → after: `L10611-L10632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R10611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L10611-L10632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L10611-L10632) · [Before (L4120-L4222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L4120-L4222)

```diff
-                 HO = (0, AO.z)(OO);
-               tD.current !== HO && (tD.current = HO, hD([]), BD(rD)), VD((0, tT.c)(HO, [DO[0], DO[1], DO[2]], !!MO)), VM.current = OO, uO.gameBridge.send("sendCodeCollab", {
-                 sT: AO.d.Join,
-                 AT: (0, AO.z)(OO)
-               }), vM.current = !0
-             } else hO && JO()
-         })), (0, HO.f)("codeCollabRejoin", (OO => {
-           const DO = VM.current ? (0, AO.z)(VM.current) : null;
-           DO && OO.docKey === DO && (tO.current = OO.doc, FO || FD(OO.doc), UM((DO => DO ? {
-             ...DO,
-             doc: OO.doc,
-             version: OO.version,
-             clientID: (0, dO.d)()
-           } : DO)))
-         })), (0, HO.f)("codeCollab", (OO => {
-           var DO;
- ... (87 more removed lines; see GitHub link above)
+                 onDrawn: () => {
+                   requestAnimationFrame((() => {
+                     !async function() {
+                       const ee = le.current;
+                       if (!ee) return;
+                       const Pe = ee.getDevTools();
+                       try {
+                         Pe && await Fe(ee, Pe)
+                       } catch (ye) {
+                         console.warn("Couldn't read the character preview for the Lucky Skin Block's Before", ye)
+                       } finally {
+                         de.current = !1
+                       }
+                       if (le.current !== ee) return;
+                       he.current[0] || (console.warn("The character preview gave no front still: the Lucky Skin Block's Before shows the head"), (0, hq.n)("daily_drop.before_head", "no_front_still"), xe("head")), null === Xe.current && (He.current = ZR(He.current, he.current)), e … [truncated]
+                       const Me = new Promise((ee => {
+ ... (6 more added lines; see GitHub link above)
```

#### 171. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L4718-L4725` → after: `L10636-L10640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R10636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L10636-L10640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L10636-L10640) · [Before (L4718-L4725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L4718-L4725)

```diff
-             }), nD && Date.now() < Date.UTC(2027, 0, 1) && (0, NO.jsx)(qM, {
-               onExport: JT
-             }), (0, NO.jsx)(eT, {
-               qL: NS,
-               setWorld: lS,
-               toggleWorld: dS,
-               aiShown: rS,
-               closeAi: jS
+             }), !Re && (0, tN.jsx)(nY.c, {
+               outfit: me
+             }), (0, tN.jsx)("div", {
+               className: "DailyDropRevealTurn",
+               ...je
```

#### 172. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L4728-L4753` → after: `L10742-L10758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R10742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L10742-L10758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L10742-L10758) · [Before (L4728-L4753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L4728-L4753)

```diff
-           kH = GD && (0, NO.jsx)(yM.d, {
-             tooltipInner: QS("codeEditor:helpTooltip"),
-             hideTooltip: "helpButton" === OM,
-             children: (0, NO.jsx)(iM.i, {
-               tutorial: "welcome",
-               step: "helpButton",
-               text: QS("codeEditor:tutorialHelpButton"),
-               placement: "bottom",
-               children: (0, NO.jsx)(xO.f, {
-                 className: "CodeEditorHelpButton",
-                 ariaLabel: QS("codeEditor:helpTooltip"),
-                 onClick: () => {
-                   (0, YM.e)("helpButton"), WO.NotificationProvider.showCustomPopup({
-                     body: OO => (0, NO.jsx)(WM, {
-                       close: OO
-                     }),
- ... (10 more removed lines; see GitHub link above)
+           children: [(0, tN.jsxs)("div", {
+             className: "DailyDropRevealStage",
+             children: [(0, tN.jsx)(vR, {
+               className: "DailyDropRevealStageFigures",
+               worn: Re,
+               KN: he.KN,
+               zN: he.zN,
+               prompting: !pe
+             }), ("closed" === Qe || "opening" === Qe) && (0, tN.jsx)(HR.e, {
+               className: "DailyDropRevealBlock",
+               open: "opening" === Qe
+             }), ve && (0, tN.jsx)("div", {
+               className: "DailyDropRevealPiece",
+               children: (0, tN.jsx)("img", {
+                 src: `/textures/charSkins/previews/${(0,dR.j)(he.KN,he.zN).previewTex}.png`,
+                 alt: De,
+ ... (1 more added lines; see GitHub link above)
```

#### 173. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L4755-L4782` → after: `L10760-L10790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R10760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L10760-L10790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L10760-L10790) · [Before (L4755-L4782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L4755-L4782)

```diff
-             })
-           }),
-           aH = (0, NO.jsxs)(NO.Fragment, {
-             children: [(0, NO.jsx)(iM.e, {
-               tutorial: "welcome",
-               step: "codeBlockIntro",
-               text: QS("codeEditor:tutorialCodeBlockIntro"),
-               enabled: !!GD && !FO
-             }), (0, NO.jsx)(iM.e, {
-               tutorial: "welcome",
-               step: "worldCodeIntro",
-               text: (0, NO.jsxs)(NO.Fragment, {
-                 children: [(0, NO.jsx)("p", {
-                   children: QS("codeEditor:tutorialWorldCodeWelcome")
-                 }), (0, NO.jsxs)("ul", {
-                   className: "TutorialStepList",
- ... (12 more removed lines; see GitHub link above)
+             })]
+           }), pe && (0, tN.jsxs)(tN.Fragment, {
+             children: [(0, tN.jsxs)("div", {
+               className: "DailyDropRevealCaption",
+               children: [(0, tN.jsx)("div", {
+                 className: "DailyDropRevealTitle SmallTextBold",
+                 children: ve ? De : qe("dailyDrop:name")
+               }), "closed" === Qe && (0, tN.jsx)("div", {
+                 className: "DailyDropRevealHint SmallTextLight",
+                 children: qe("dailyDrop:tapToOpen")
+               }), "revealed" === Qe && (0, tN.jsx)("div", {
+                 className: "DailyDropRevealHint SmallTextLight",
+                 children: qe("dailyDrop:tapToContinue")
+               })]
+             }), (0, tN.jsx)("button", {
+               type: "button",
+ ... (15 more added lines; see GitHub link above)
```

#### 174. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L4784-L4811` → after: `L10792-L10798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R10792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L10792-L10798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L10792-L10798) · [Before (L4784-L4811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L4784-L4811)

```diff
-               className: ZO()("CodeEditorMainArea", {
-                 WorldCovers: GS && "expanded" === NS,
-                 WorldCoversWhenNarrow: GS && "shown" === NS
-               }),
-               children: [(0, NO.jsxs)(KM, {
-                 panels: {
-                   chat: vS.chat && {
-                     content: (0, NO.jsx)(mM, {
-                       inputRef: KD
-                     }),
-                     close: hS
-                   },
-                   console: vS.console && {
-                     content: XS.render(),
-                     close: XS.close
-                   },
- ... (12 more removed lines; see GitHub link above)
+               className: "DailyDropRevealButtons",
+               children: [(0, tN.jsx)(eN.e, {
+                 className: "DailyDropRevealButton",
+                 disabled: ue,
+                 touchPressOn: "pointerup",
+                 onClick: () => {
+                   (0, hq.n)("daily_drop.not_now", Pe), We()
```

#### 175. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L4813-L4906` → after: `L10800-L10812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R10800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L10800-L10812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L10800-L10812) · [Before (L4813-L4906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L4813-L4906)

```diff
-                 worldExpanded: "expanded" === NS,
-                 children: [FO && (0, NO.jsx)(mO, {
-                   schematics: NM.assets,
-                   onManageSchematic: OO => {
-                     GD && WO.NotificationProvider.showCustomPopup({
-                       body: DO => (0, NO.jsx)(PD, {
-                         initialPath: OO,
-                         onChanged: hM,
-                         onClose: DO
-                       }),
-                       unlockPointerKey: "worldCodeSchematics",
-                       middleScreenPopupContainerClassName: BO.c
-                     })
-                   },
-                   files: sM,
-                   activePath: rM,
- ... (78 more removed lines; see GitHub link above)
+                 children: qe("dailyDrop:notNow")
+               }), (0, tN.jsx)(eN.e, {
+                 className: "DailyDropRevealButton",
+                 loading: ue,
+                 padDefaultFocus: !0,
+                 touchPressOn: "pointerup",
+                 onClick: () => {
+                   !async function() {
+                     (0, hq.n)("daily_drop.equip", Pe), Xe(!0), Ve(!1);
+                     try {
+                       await (0, hq.e)(Ye, he.KN, he.zN)
+                     } catch (ee) {
+                       return console.error("Failed to equip the Lucky Skin Block's piece", ee), Xe(!1), void Ve(!0)
```

#### 176. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L4908-L5076` → after: `L10814-L10817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R10814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L10814-L10817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L10814-L10817) · [Before (L4908-L5076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L4908-L5076)

```diff
-                   })
-                 })]
-               }), (0, NO.jsx)("div", {
-                 className: ZO()("CodeEditorMessage", {
-                   CodeEditorMessageHidden: !SD.message,
-                   CodeEditorMessageSuccess: "success" === SD.type
-                 }),
-                 children: SD.message && (0, NO.jsx)(zO.b, {
-                   level: 2,
-                   className: "CodeEditorMessageText",
-                   children: SD.message
-                 })
-               })]
-             }), !FO && GD && VO.current && (0, NO.jsx)(XD, {
-               length: mD.length
-             }), FO && GD && !JM && (0, NO.jsx)(XD, {
- ... (153 more removed lines; see GitHub link above)
+                     await We()
+                   }()
+                 },
+                 children: qe("dailyDrop:equip")
```

#### 177. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L5078-L5081` → after: `L10819-L10826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R10819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L10819-L10826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L10819-L10826) · [Before (L5078-L5081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L5078-L5081)

```diff
-             }), zM && (0, NO.jsx)(YO.b, {
-               middleScreenPopupContainerClassName: "CodeEditorMoreOptionsPopup",
-               close: () => {
-                 PM(!1)
+             }), de && (0, tN.jsx)("div", {
+               className: "DailyDropRevealError SmallTextBold",
+               children: qe("dailyDrop:equipFailed")
+             }), !(0, Le.h)(ze) && (0, tN.jsxs)(FM.d, {
+               disabled: ue,
+               onClick: () => {
+                 var ee;
+                 (0, hq.n)("daily_drop.customise", Pe), ee = he.KN, vq.l.Dx(gY, ee), me.h.openPage(He.k.CUSTOMISATION), Ne()
```

#### 178. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L5083-L5096` → after: `L10828-L10834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R10828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L10828-L10834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L10828-L10834) · [Before (L5083-L5096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L5083-L5096)

```diff
-               body: (0, NO.jsx)(eM, {
-                 engine: OT,
-                 onSetEngine: oT,
-                 aiHints: bD ? {
-                   shown: gD,
-                   setShown: zD
-                 } : null,
-                 isWorldCode: FO,
-                 variation: wM ? {
-                   name: LM,
-                   setName: gM,
-                   reload: BT
-                 } : null
-               })
+               children: [qe("dailyDrop:customise"), " ", (0, tN.jsx)(PN.b, {
+                 name: "arrow-right",
+                 className: "DailyDropRevealCustomiseArrow"
+               })]
+             }), Je && (0, tN.jsxs)("div", {
+               className: "DailyDropRevealProgress SmallTextLight",
+               children: [Je, "waiting" === (null === le || void 0 === le ? void 0 : le.kind) && ` \xb7 ${qe("dailyDrop:nextInInline",{count:le.hours})}`]
```

#### 179. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L5098-L5121` → after: `L10836-L10837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R10836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L10836-L10837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L10836-L10837) · [Before (L5098-L5121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L5098-L5121)

```diff
-           });
-         return FO ? hO && (0, NO.jsxs)(qT.b, {
-           className: ZO()("CodeEditorBg", IH),
-           bleed: !0,
-           "data-taps-while-playing": "",
-           children: [(0, NO.jsx)(hT.e, {
-             children: (0, NO.jsxs)("div", {
-               className: "CodeEditorBarControls",
-               children: [uH, kH]
-             })
-           }), aH]
-         }) : (0, NO.jsxs)(EO.b, {
-           className: ZO()("CodeEditorBg", IH),
-           close: RT,
-           escDoesExit: !1,
-           show: hO,
- ... (8 more removed lines; see GitHub link above)
+           }), "remind" === Qe && (0, tN.jsxs)("div", {
+             className: "DailyDropRevealEquip",
```

#### 180. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L5123-L5124` → after: `L10839-L10843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R10839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L10839-L10843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L10839-L10843) · [Before (L5123-L5124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L5123-L5124)

```diff
-               className: "CodeEditorTopLeft",
-               children: uH
+               className: "DailyDropRevealQuestion SmallTextBold",
+               children: qe("dailyDrop:remindTitle")
+             }), (0, tN.jsx)("div", {
+               className: "DailyDropRevealKind SmallTextLight",
+               children: qe("dailyDrop:remindSubtitle")
```

#### 181. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L5126-L5137` → after: `L10845-L10860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R10845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L10845-L10860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L10845-L10860) · [Before (L5126-L5137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L5126-L5137)

```diff
-               className: "CodeEditorTopRight",
-               children: [kH, (0, NO.jsx)(yM.d, {
-                 tooltipInner: QS("codeEditor:closeTooltip"),
-                 children: (0, NO.jsx)("div", {
-                   className: "CodeEditorCloseButtonClickZone",
-                   onClick: () => {
-                     RT()
-                   },
-                   children: (0, NO.jsx)(xO.k, {
-                     className: "CodeEditorCloseButton"
-                   })
-                 })
+               className: "DailyDropRevealButtons",
+               children: [(0, tN.jsx)(eN.e, {
+                 className: "DailyDropRevealButton",
+                 padDefaultFocus: !0,
+                 touchPressOn: "pointerup",
+                 onClick: () => {
+                   ke(!1)
+                 },
+                 children: qe("dailyDrop:remindNo")
+               }), (0, tN.jsx)(eN.m, {
+                 className: "DailyDropRevealButton",
+                 touchPressOn: "pointerup",
+                 onClick: () => {
+                   ke(!0)
+                 },
+                 children: qe("dailyDrop:remindYes")
```

#### 182. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L5140` → after: `L10863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R10863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L10863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L10863) · [Before (L5140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L5140)

```diff
-           }), aH]
+           })]
```

#### 183. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L5142-L5155` → after: `L10865-L10870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R10865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L10865-L10870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L10865-L10870) · [Before (L5142-L5155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L5142-L5155)

```diff
-       }))
-   },
-   42309: (OO, DO, MO) => {
-     MO.d(DO, {
-       b: () => LO,
-       c: () => QO
-     });
-     var TO = MO(63),
-       SO = MO(1348),
-       HO = MO.n(SO),
-       IO = MO(1940),
-       uO = MO(1386);
-     const kO = 200,
-       aO = 160;
+       })
+     }
+ 
+     function UR() {
+       return (0, nN.d)(vP.I, null !== mP.appBridge.appHello && null === (0, CN.appHelloStore)())
+     }
```

#### 184. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L5158` → after: `L10873-L11157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R10873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L10873-L11157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L10873-L11157) · [Before (L5158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L5158)

```diff
-       return window.matchMedia("(max-width: 900px)").matches
+       const {
+         t: ee
+       } = (0, se.D)();
+       return UR() ? (0, tN.jsx)("div", {
+         className: "StoreAppUpdateLine SmallTextLight",
+         children: ee("dailyDrop:updateAppToBuy")
+       }) : null
+     }
+ 
+     function ER(ee, Pe) {
+       const {
+         t: Ne
+       } = (0, se.D)(), qe = function(ee, Pe) {
+         const {
+           state: Ne,
+           view: qe
+ ... (269 more added lines; see GitHub link above)
```

#### 185. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L5163-L5168` → after: `L11181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R11181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L11181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L11181) · [Before (L5163-L5168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L5163-L5168)

```diff
-         side: DO,
-         defaultSize: MO,
-         covers: SO,
-         onClose: QO,
-         className: LO,
-         children: gO
+         show: Ne
```

#### 186. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L5170-L5177` → after: `L11183-L11254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R11183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L11183-L11254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L11183-L11254) · [Before (L5170-L5177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L5170-L5177)

```diff
-       const zO = (0, TO.useRef)(null),
-         [EO, PO] = (0, TO.useState)(null),
-         [xO, XO] = (0, TO.useState)(MO);
-       xO !== MO && (XO(MO), PO(null));
-       const pO = (0, TO.useRef)(null),
-         wO = "top" === DO || "bottom" === DO,
-         CO = OO => wO ? OO.clientY : OO.clientX,
-         ZO = () => {
+       const {
+         t: qe
+       } = (0, se.D)(), {
+         userContext: Ye
+       } = (0, ye.d)(), te = (0, CN.usePurchasesAllowed)(), le = Ye !== YP.NULL_USER_CONTEXT, Qe = (0, Mx.n)(Ye, Ne), [xe, Re] = (0, IQ.d)(), {
+         pageTabs: he
+       } = (0, Me.useContext)(aP.j), {
+         page: ue,
+         urlMode: He,
+         goTo: Xe
+       } = (0, qx.e)(), de = function(ee) {
+         return "superRank" === ee.kind ? "superRank" : "pack" === ee.kind ? ee.pack : null
+       }(ue), {
+         gameState: Ve
+       } = (0, Le.m)(["gameState"]), Fe = (0, me.k)(), Se = "landingPage" === Ve;
+       ! function(ee, Pe) {
+ ... (56 more added lines; see GitHub link above)
```

#### 187. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L5180` → after: `L11330-L11421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R11330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L11330-L11421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L11330-L11421) · [Before (L5180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L5180)

```diff
-       return (0, uO.jsxs)("div", {
+ 
+       function XP(ee, Pe) {
+         (0, ne.reportAnalyticsClick)({
+           id: "store.purchase_done",
+           value: `${Pe?"gift":"self"}:${ee}`
+         }), Pe && (Qe.recordGift(Pe.name, ee), dP(Pe))
+       }
+ 
+       function dP(ee) {
+         (0, Mx.k)({
+           name: ee.name,
+           cosmetics: ee.cosmetics
+         }), Xe(NL), pe((Pe => {
+           var Ne;
+           return {
+             name: ee.name,
+ ... (76 more added lines; see GitHub link above)
```

#### 188. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L5182-L5215` → after: `L11423-L11435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R11423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L11423-L11435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L11423-L11435) · [Before (L5182-L5215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L5182-L5215)

```diff
-         className: HO()("ResizableSidePanel", DO && `ResizableSidePanel-${DO}`, LO, {
-           Covers: "always" === SO,
-           CoversWhenNarrow: "narrow" === SO,
-           Dragged: null !== EO
-         }),
-         style: {
-           [wO ? "height" : "width"]: null !== EO && void 0 !== EO ? EO : MO
-         },
-         children: [gO, DO && (0, uO.jsx)("div", {
-           className: "ResizableSidePanelHandle",
-           role: "separator",
-           "aria-orientation": wO ? "horizontal" : "vertical",
-           onPointerDown: OO => {
-             if (0 !== OO.button) return;
-             OO.preventDefault();
-             const DO = zO.current,
- ... (18 more removed lines; see GitHub link above)
+         className: MM()(FP, "StoreDetailView"),
+         clearFoot: !0,
+         children: (0, tN.jsx)(LR, {
+           state: NP.superRank.state,
+           daysLeft: NP.superRankDaysLeft,
+           wearer: HP,
+           mode: PP,
+           giftName: hP,
+           busy: uP,
+           highlight: "superRank" === Ae,
+           purchaseError: De,
+           onBack: () => {
+             Xe(NL)
```

#### 189. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L5217-L5221` → after: `L11437-L11438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R11437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L11437-L11438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L11437-L11438) · [Before (L5217-L5221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L5217-L5221)

```diff
-           onPointerMove: OO => {
-             const MO = pO.current;
-             if (!MO) return;
-             const TO = "right" === DO || "bottom" === DO ? MO.start - CO(OO) : CO(OO) - MO.start;
-             PO(Math.min(MO.maxSize, Math.max(MO.minSize, MO.startSize + TO)))
+           onChooseRecipient: () => {
+             Xe(NL), Oe()
```

#### 190. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L5223-L5228` → after: `L11440-L11621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R11440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L11440-L11621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L11440-L11621) · [Before (L5223-L5228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L5223-L5228)

```diff
-           onPointerUp: ZO,
-           onPointerCancel: ZO,
-           onLostPointerCapture: ZO
-         }), QO && (0, uO.jsx)(IO.k, {
-           className: "ResizableSidePanelClose",
-           onClick: QO
+           onAct: () => {
+             VP("superRank")
+           }
+         })
+       }));
+       const jP = null === SP;
+       if (jP && !ge && Ge(!0), !jP && !ge) return SP;
+       const KP = (0, tN.jsx)(lx.d, {
+         selfName: le ? Ye.getPlayerName() : "",
+         giftRecipient: Qe,
+         suggestionsVersion: null !== (Pe = null === ve || void 0 === ve ? void 0 : ve.seq) && void 0 !== Pe ? Pe : 0,
+         pulseSignal: jP ? je : 0,
+         focusedSignalRef: ze,
+         disabled: uP || !le,
+         self: Ze ? "menu" : "radio",
+         onAskForName: Oe
+ ... (166 more added lines; see GitHub link above)
```

#### 191. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L5232-L5237` → after: `L11625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R11625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L11625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L11625) · [Before (L5232-L5237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L5232-L5237)

```diff
-   },
-   42320: (OO, DO, MO) => {
-     MO.d(DO, {
-       c: () => SO
-     });
-     var TO = MO(42234);
+     var kL = Ne(5490);
```

#### 192. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L5239-L5254` → after: `L11627-L11631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R11627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L11627-L11631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L11627-L11631) · [Before (L5239-L5254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L5239-L5254)

```diff
-     function SO(OO, DO) {
-       var MO;
-       const TO = HO(OO, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2]),
-         SO = null === (MO = /^([\w$.]+) (?:needs|couldn't|didn't|isn't a function)/.exec(TO)) || void 0 === MO ? void 0 : MO[1],
-         IO = SO && void 0 !== DO ? function(OO, DO) {
-           const MO = DO.replace(/[$.]/g, "\\$&"),
-             TO = new RegExp(`(^|[^\\w$.])${MO}\\s*\\(`),
-             SO = OO.split("\n").flatMap(((OO, DO) => TO.test(OO) ? [DO + 1] : []));
-           return 1 === SO.length ? SO[0] : void 0
-         }(DO, SO) : void 0;
-       return IO ? {
-         text: HO(OO, !1),
-         line: IO
-       } : {
-         text: TO
-       }
+     function DL(ee) {
+       let {
+         show: Pe
+       } = ee;
+       return Pe ? (0, tN.jsx)(JL, {}) : null
```

#### 193. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L5257-L5259` → after: `L11634-L11652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R11634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L11634-L11652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L11634-L11652) · [Before (L5257-L5259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L5257-L5259)

```diff
-     function HO(OO, DO) {
-       const MO = OO.replace(TO.l, ""),
-         [SO, ...HO] = MO.split("\n"),
+     function JL() {
+       const {
+         t: ee
+       } = (0, se.D)(), {
+         followsLeader: Pe,
+         partyInformation: Ne
+       } = (0, lL.l)(), {
+         loading: qe,
+         friends: ye,
+         requests: Ye,
+         invites: te,
+         sameNetwork: le
+       } = (0, iN.q)(), {
+         hideSocialLocationFrom: Qe
+       } = (0, Le.m)(["hideSocialLocationFrom"]), xe = KL.l && (0, KN.n)(Qe), [Re, me] = (0, Me.useState)(jL.l);
+       (0, Me.useEffect)((() => {
+ ... (3 more added lines; see GitHub link above)
```

#### 194. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L5261-L5405` → after: `L11654-L11843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R11654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L11654-L11843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L11654-L11843) · [Before (L5261-L5405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L5261-L5405)

```diff
-           when: IO,
-           rest: uO
-         } = function(OO) {
-           const DO = /^Error in world code init:\s*/.exec(OO);
-           if (DO) return {
-             when: "when your world started",
-             rest: OO.slice(DO[0].length)
-           };
-           const MO = /^World code (?:error|could not start):\s*/.exec(OO);
-           if (MO) return {
-             when: "",
-             rest: OO.slice(MO[0].length)
-           };
-           const TO = /^World code (\w+):\s*/.exec(OO);
-           return TO ? {
-             when: `in ${TO[1]}`,
- ... (129 more removed lines; see GitHub link above)
+           state: ue,
+           recentRequesters: He
+         } = (0, HL.l)(),
+         Xe = new Map([...("loaded" === ue.status ? ue.recentPlayers : []).map((ee => [ee.preview.name, ee])), ...He.map((ee => [ee.name, ee]))]);
+       return (0, tN.jsx)(bP.b, {
+         children: (0, tN.jsxs)("div", {
+           className: "SocialMenu",
+           children: [(0, tN.jsxs)("div", {
+             className: "SocialMenuSide",
+             children: [(0, tN.jsx)(QL.b, {
+               children: !(0, kL.e)() && (0, tN.jsx)(xL.b, {
+                 title: ee("socialBar:inviteFriendsToParty"),
+                 players: (0, xL.g)(ye, Ne),
+                 areFriends: !0,
+                 surface: "party_box",
+                 shownBeforeMore: 3
+ ... (174 more added lines; see GitHub link above)
```

#### 195. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L5407-L5417` → after: `L11845-L11853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R11845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L11845-L11853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L11845-L11853) · [Before (L5407-L5417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L5407-L5417)

```diff
-   },
-   42358: (OO, DO, MO) => {
-     MO.d(DO, {
-       c: () => SO,
-       g: () => TO
-     });
-     const TO = {
-       key: "worldCode",
-       label: "World Code",
-       codeBlock: !1
-     };
+     var vL = Ne(5154),
+       pL = Ne(3228),
+       AL = Ne(5318),
+       nL = Ne(2091);
+     let UL = null,
+       wL = 0;
+     var EL = Ne(39051),
+       TL = Ne(1199),
+       oL = Ne(5113);
```

#### 196. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L5419-L5426` → after: `L11855-L11874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R11855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L11855-L11874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L11855-L11874) · [Before (L5419-L5426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L5419-L5426)

```diff
-     function SO(OO, DO, MO) {
-       return {
-         key: OO,
-         label: `Code block at ${DO.join(", ")}`,
-         codeBlock: !0,
-         pos: DO,
-         canChangePos: MO
-       }
+     function gL(ee) {
+       let {
+         count: Pe,
+         claiming: Ne
+       } = ee;
+       const {
+         t: Me
+       } = (0, se.D)();
+       return 0 === Pe ? null : (0, tN.jsx)(eN.m, {
+         className: "SeasonPassClaimAllButton",
+         loading: Ne,
+         onClick: () => {
+           TY.b.claimAll().catch((ee => {
+             console.error("Failed to claim all season pass rewards", ee)
+           }))
+         },
+ ... (4 more added lines; see GitHub link above)
```

#### 197. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L5440` → after: `L11878-L11993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R11878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L11878-L11993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L11878-L11993) · [Before (L5440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L5440)

```diff
-       return OO.trim().toLowerCase().startsWith(SO.toLowerCase())
+       let {
+         view: Pe,
+         claiming: Ne
+       } = ee;
+       const {
+         t: Me
+       } = (0, se.D)(), {
+         userContext: qe
+       } = (0, ye.d)(), {
+         config: Ye,
+         state: te,
+         tier: le,
+         xpIntoTier: Qe,
+         xpForNextTier: xe,
+         placeholder: Re
+       } = Pe, Le = Date.now(), me = (0, AL.k)(Pe, Le), he = le >= Ye.tierCount, ue = !Re && me && !he && xe > 0, He = xe > 0 && !he ? Math.min(100, Qe / xe * 100) : 100, Xe = (0, AL.f)(Pe, Le);
+ ... (100 more added lines; see GitHub link above)
```

#### 198. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L5444-L5463` → after: `L12002-L12051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R12002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L12002-L12051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L12002-L12051) · [Before (L5444-L5463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L5444-L5463)

```diff
-       return OO.trim().slice(SO.length).replace(/^\.?\//, "")
-     }
-   },
-   42280: (OO, DO, MO) => {
-     MO.d(DO, {
-       b: () => kO,
-       f: () => QO
-     });
-     var TO = MO(63),
-       SO = MO(18),
-       HO = MO(27);
-     let IO = null;
-     async function uO() {
-       var OO, DO;
-       return IO ??= Promise.resolve().then((() => MO(1415))).then((OO => OO.userContextManager)), null !== (OO = null === (DO = (await IO).peekCurrentUserContextOwner()) || void 0 === DO ? void 0 : DO.whamm) && void 0 !== OO ? OO : null
-     }
- ... (4 more removed lines; see GitHub link above)
+       let {
+         view: Pe
+       } = ee;
+       const {
+         t: Ne,
+         selectedLanguage: qe
+       } = (0, se.D)(), {
+         config: ye,
+         state: Ye
+       } = Pe, te = ye.tierCount, le = (0, AL.k)(Pe) ? (0, vL.j)(ye, Ye.xp, te) : null, [Qe, xe] = (0, Me.useState)(null), Re = (0, Me.useRef)(!0);
+       if ((0, Me.useEffect)((() => (Re.current = !0, () => {
+           Re.current = !1
+         })), []), null === le && null === Qe) return null;
+       return (0, tN.jsx)("div", {
+         className: "SeasonPassTrackUnlockAll",
+         children: (0, tN.jsx)(sL.i, {
+ ... (34 more added lines; see GitHub link above)
```

#### 199. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L5465-L5498` → after: `L12053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R12053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L12053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L12053) · [Before (L5465-L5498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L5465-L5498)

```diff
-       }
-       get() {
-         var OO, DO;
-         return null === this.player ? null : null !== (OO = null !== (DO = this.unsaved.get(this.player)) && void 0 !== DO ? DO : this.readAnswers()[this.player]) && void 0 !== OO ? OO : null
-       }
-       getPlayer() {
-         return this.player
-       }
-       async refresh() {
-         this.listen();
-         const OO = this.accountChanges,
-           DO = await uO().catch((OO => (console.error(`AI Helper: couldn't look up the player for ${this.storageKey}`, OO), null)));
-         return null !== DO && DO !== this.player && OO === this.accountChanges && (this.player = DO, this.notify()), this.get()
-       }
-       set(OO) {
-         null !== this.player ? (HO.g.setItem(this.storageKey, {
- ... (18 more removed lines; see GitHub link above)
+       })
```

#### 200. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L5502-L5504` → after: `L12064-L12092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R12064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L12064-L12092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L12064-L12092) · [Before (L5502-L5504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L5502-L5504)

```diff
-       return {
-         answer: OO.get(),
-         hasPlayer: null !== OO.getPlayer()
+       const [Pe, Ne] = (0, Me.useState)({
+         show: ee,
+         key: 0,
+         hiddenKeys: []
+       });
+       Pe.show !== ee && Ne(ee ? {
+         ...Pe,
+         show: ee
+       } : {
+         show: ee,
+         key: Pe.key + 1,
+         hiddenKeys: [...Pe.hiddenKeys, Pe.key]
+       });
+       const qe = Pe.hiddenKeys.length > 0;
+       return (0, Me.useEffect)((() => {
+         if (qe) return (0, bL.d)((() => {
+ ... (13 more added lines; see GitHub link above)
```

#### 201. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L5509-L5537` → after: `L12105-L12137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R12105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L12105-L12137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L12105-L12137) · [Before (L5509-L5537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L5509-L5537)

```diff
-       const [DO, MO] = (0, TO.useState)((() => aO(OO)));
-       return (0, TO.useEffect)((() => {
-         const DO = OO.subscribe((() => {
-           MO(aO(OO))
-         }));
-         return OO.refresh(), DO
-       }), [OO]), DO
-     }
-   },
-   42293: (OO, DO, MO) => {
-     MO.d(DO, {
-       d: () => IO,
-       e: () => aO,
-       f: () => QO,
-       j: () => EO,
-       k: () => LO,
- ... (13 more removed lines; see GitHub link above)
+       var Pe, Ne;
+       let {
+         view: qe,
+         claimingKeys: Ye,
+         hyperWaitingCount: te,
+         onClaim: le,
+         hidden: Qe = !1
+       } = ee;
+       const {
+         t: xe
+       } = (0, se.D)(), Re = (0, Me.useRef)(null), Le = (0, Me.useRef)(null);
+       (0, Jx.e)(Le);
+       const {
+         config: me,
+         tier: he,
+         xpIntoTier: ue,
+ ... (17 more added lines; see GitHub link above)
```

#### 202. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L5539-L5543` → after: `L12139-L12147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R12139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L12139-L12147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L12139-L12147) · [Before (L5539-L5543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L5539-L5543)

```diff
-           null === this.value && (this.value = null !== (OO = this.parse(SO.g.getItem(this.storageKey))) && void 0 !== OO ? OO : this.defaultValue);
-           return this.value
-         }, this.set = OO => {
-           this.value = OO, SO.g.setItem(this.storageKey, OO);
-           for (const DO of this.listeners) DO(OO)
+           const Ne = ee.querySelector(`[data-tier="${Ze}"]`).getBoundingClientRect(),
+             Me = ee.getBoundingClientRect(),
+             qe = !0 === (null === (Pe = (0, Mq.p)()) || void 0 === Pe ? void 0 : Pe.blockPassTargetClearOfFinal) ? getComputedStyle(ee) : null,
+             ye = null === qe ? 0 : parseFloat(qe.scrollPaddingRight),
+             Ye = null === qe ? 0 : parseFloat(qe.scrollPaddingBottom);
+           ee.scrollLeft += Ne.left - Me.left - .3 * (ee.clientWidth - ye), ee.scrollTop += Ne.top - Me.top - .3 * (ee.clientHeight - Ye), ke.current = {
+             left: ee.scrollLeft,
+             top: ee.scrollTop
+           }
```

#### 203. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L5545-L5548` → after: `L12149-L12158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R12149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L12149-L12158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L12149-L12158) · [Before (L5545-L5548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L5545-L5548)

```diff
-       }
-       subscribe(OO) {
-         return this.listeners.add(OO), () => {
-           this.listeners.delete(OO)
+         Ke || ze((0, aL.b)(ee, ".SeasonPassTrackColumn:not(.SeasonPassTrackColumnFinal)"))
+       }), [Ze, qe.placeholder]), (0, Me.useLayoutEffect)((() => {
+         if (Ke) return;
+         const ee = Re.current;
+         return (0, aL.f)(ee, (() => {
+           ze((0, aL.b)(ee, ".SeasonPassTrackColumn:not(.SeasonPassTrackColumnFinal)"))
+         }))
+       }), [Ke, ze]), (0, cL.d)(Re, {
+         onWheel: () => {
+           Se.current = !0
```

#### 204. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L5550` → after: `L12160-L12266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R12160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L12160-L12266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L12160-L12266) · [Before (L5550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L5550)

```diff
-       }
+       });
+       const De = He > 0 ? ue / He : 1;
+       return (0, tN.jsxs)("div", {
+         className: MM()("SeasonPassTrack", {
+           SeasonPassTrackHyperLocked: !Xe.hasHyperRank
+         }),
+         style: Qe ? em : void 0,
+         children: [(0, tN.jsxs)("div", {
+           className: "SeasonPassTrackLabels",
+           children: [(0, tN.jsxs)("div", {
+             className: MM()("SeasonPassTrackLabel SeasonPassTrackLabelHyper", {
+               SeasonPassTrackLabelWithUpsell: !Xe.hasHyperRank || Fe
+             }),
+             ref: Le,
+             children: [(0, tN.jsx)(BL.d, {
+               track: "hyper",
+ ... (91 more added lines; see GitHub link above)
```

#### 205. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L5554` → after: `L12333-L12353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R12333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L12333-L12353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L12333-L12353) · [Before (L5554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L5554)

```diff
-       return "boolean" === typeof OO ? OO : null
+       let {
+         side: Pe,
+         fill: Ne
+       } = ee;
+       return (0, tN.jsx)("span", {
+         className: MM()("SeasonPassTrackRoadHalf", {
+           SeasonPassTrackRoadLeft: "left" === Pe,
+           SeasonPassTrackRoadRight: "right" === Pe,
+           SeasonPassTrackRoadFilled: Ne >= 1
+         }),
+         children: Ne > 0 && Ne < 1 && (0, tN.jsx)("span", {
+           className: "SeasonPassTrackRoadProgress",
+           style: {
+             "--seasonPassRoadFill": Ne
+           }
+         })
+ ... (5 more added lines; see GitHub link above)
```

#### 206. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L5565-L5569` → after: `L12357-L12400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R12357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L12357-L12400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L12357-L12400) · [Before (L5565-L5569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L5565-L5569)

```diff
-       const [DO, MO] = (0, TO.useState)(OO.get);
-       return (0, TO.useEffect)((() => {
-         const DO = OO.subscribe(MO);
-         return MO(OO.get()), DO
-       }), [OO]), [DO, OO.set]
+       let {
+         tier: Pe,
+         track: Ne,
+         reward: Me,
+         tileState: qe,
+         claiming: ye,
+         ownedSuperGems: Ye,
+         hyperMark: te,
+         final: le,
+         onClaim: Qe
+       } = ee;
+       const {
+         t: xe
+       } = (0, se.D)();
+       return Me ? (0, tN.jsx)("div", {
+         className: `SeasonPassTrackSlot SeasonPassTrackSlot-${Ne}`,
+ ... (28 more added lines; see GitHub link above)
```

#### 207. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L5571-L5586` → after: `L12402-L12404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R12402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L12402-L12404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L12402-L12404) · [Before (L5571-L5586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L5571-L5586)

```diff
-   },
-   42251: (OO, DO, MO) => {
-     MO.d(DO, {
-       c: () => TO
-     });
-     const TO = "CodeEditorPopup"
-   },
-   42301: (OO, DO, MO) => {
-     MO.d(DO, {
-       b: () => aO,
-       d: () => kO
-     });
-     var TO = MO(1804),
-       SO = MO(42276),
-       HO = MO(42293),
-       IO = MO(42251);
+     var Qm = Ne(5334),
+       xm = (Ne(39082), Ne(7187)),
+       Rm = Ne(4996);
```

#### 208. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L5588-L5597` → after: `L12406-L12410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R12406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L12406-L12410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L12406-L12410) · [Before (L5588-L5597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L5588-L5597)

```diff
-     function uO(OO, DO, MO) {
-       OO ? MO(!0) : TO.NotificationProvider.showPromptPopup({
-         title: DO,
-         confirmText: "general:yes",
-         tone: "destructive",
-         cancelText: "general:no",
-         middleScreenPopupContainerClassName: IO.c
-       }).getResult().then((OO => {
-         !0 === OO && MO(!1)
-       }))
+     function Lm(ee, Pe) {
+       return null === ee ? {
+         name: Pe("seasonPass:giftingUltraCharacter"),
+         previewUrl: null
+       } : mm(ee)
```

#### 209. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L5601-L5603` → after: `L12414-L12418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R12414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L12414-L12418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L12414-L12418) · [Before (L5601-L5603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L5601-L5603)

```diff
-       uO(OO, "aiHelperSafetyCheck:offWarning", (OO => {
-         SO.h.set(OO)
-       }))
+       var Pe;
+       return {
+         name: null !== (Pe = iQ.d[ee].displayName) && void 0 !== Pe ? Pe : ee,
+         previewUrl: (0, Rm.c)(ee)
+       }
```

#### 210. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L5607-L5616` → after: `L12422-L12441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R12422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L12422-L12441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L12422-L12441) · [Before (L5607-L5616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L5607-L5616)

```diff
-       uO(OO, "codeEditorAiKeySafetyCheck:offWarning", HO.f.set)
-     }
-   },
-   42324: (OO, DO, MO) => {
-     MO.d(DO, {
-       d: () => SO,
-       f: () => HO,
-       g: () => IO
-     });
-     var TO = MO(42234);
+       let {
+         className: Pe,
+         onBeforeOpen: Ne
+       } = ee;
+       const {
+         t: Me
+       } = (0, se.D)();
+       return (0, CN.usePurchasesAllowed)() ? (0, tN.jsxs)(eN.m, {
+         className: Pe,
+         onClick: () => {
+           null === Ne || void 0 === Ne || Ne(), (0, rN.o)({
+             mode: "gift",
+             source: "seasonPass"
+           })
+         },
+         children: [(0, tN.jsx)(PN.b, {
+ ... (4 more added lines; see GitHub link above)
```

#### 211. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L5618-L5619` → after: `L12443-L12451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R12443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L12443-L12451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L12443-L12451) · [Before (L5618-L5619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L5618-L5619)

```diff
-     function SO(OO, DO) {
-       return "errors" === DO ? (0, TO.n)(OO.kind) : "logs" !== DO || ("log" === OO.kind || "result" === OO.kind)
+     function um(ee, Pe, Ne) {
+       let Me = null;
+       return null !== Ne && (Me = Ne.unlocked[Pe] ? 0 : ee.superGems - Ne.superGems), {
+         pack: ee.pack,
+         earnedBy: (0, tN.jsx)(HM.d, {
+           amount: ee.superGems
+         }),
+         toGo: Me
+       }
```

#### 212. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L5622-L5623` → after: `L12454-L12458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R12454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L12454-L12458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L12454-L12458) · [Before (L5622-L5623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L5622-L5623)

```diff
-     function HO(OO) {
-       return "pending" === OO.verdict
+     function Hm(ee, Pe) {
+       (0, CL.h)((0, tN.jsx)(Xm, {
+         prize: ee,
+         accruing: Pe
+       }))
```

#### 213. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L5627` → after: `L12462-L12536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R12462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L12462-L12536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L12462-L12536) · [Before (L5627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L5627)

```diff
-       return OO.findLast((OO => !HO(OO)))
+       let {
+         prize: {
+           pack: Pe,
+           earnedBy: Ne,
+           toGo: qe,
+           topPlaces: ye
+         },
+         accruing: Ye
+       } = ee;
+       const {
+         t: te
+       } = (0, se.D)(), le = Lm(Pe, te), Qe = (0, Me.useMemo)((() => null === Pe ? null : (0, sQ.l)(Pe)), [Pe]), xe = function(ee, Pe, Ne) {
+         if (null === Pe) return null;
+         if (0 === Pe) return ee("seasonPass:giftingUnlocked");
+         return Ne ? ee("seasonPass:giftingPreviewLocked", {
+           superGems: Pe.toLocaleString()
+ ... (59 more added lines; see GitHub link above)
```

#### 214. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L5629-L5634` → after: `L12538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R12538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L12538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L12538) · [Before (L5629-L5634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L5629-L5634)

```diff
-   },
-   42334: (OO, DO, MO) => {
-     MO.d(DO, {
-       e: () => HO
-     });
-     var TO = MO(42234);
+     var dm = Ne(5307);
```

#### 215. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L5639-L5643` → after: `L12542-L12544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R12542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L12542-L12544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L12542-L12544) · [Before (L5639-L5643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L5639-L5643)

```diff
-         kind: MO,
-         text: TO,
-         callback: SO,
-         codeBlock: HO,
-         location: IO
+         config: Pe,
+         own: Ne,
+         accruing: Me
```

#### 216. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L5645-L5703` → after: `L12546-L12584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R12546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L12546-L12584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L12546-L12584) · [Before (L5645-L5703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L5645-L5703)

```diff
-       return JSON.stringify([MO, null !== SO && void 0 !== SO ? SO : null, null !== HO && void 0 !== HO ? HO : null, IO ? [IO.path, IO.line, null !== (DO = IO.column) && void 0 !== DO ? DO : null] : null, TO])
-     }
-     class HO {
-       constructor() {
-         this.nextEntryId = 1, this.outputRunEntryIds = new Map
-       }
-       forgetRepeats() {
-         this.outputRunEntryIds.clear()
-       }
-       add(OO, DO, MO, HO, IO, uO) {
-         var kO, aO;
-         const QO = function(OO, DO) {
-             return "log" === OO ? DO.replace(/^Log: /, "") : "error" === OO ? DO.replace(TO.l, "") : DO
-           }(MO.kind, HO),
-           LO = null !== (kO = MO.repeats) && void 0 !== kO ? kO : 1,
-           gO = null === (aO = MO.codeBlock) || void 0 === aO ? void 0 : aO.pos,
- ... (43 more removed lines; see GitHub link above)
+       const {
+         t: qe
+       } = (0, se.D)(), ye = (0, CN.usePurchasesAllowed)(), Ye = (0, dm.f)(Me && ye);
+       return (0, tN.jsxs)(yM.e, {
+         level: 3,
+         size: "medium",
+         surface: "panel",
+         as: "aside",
+         className: "SeasonGiftingCard SeasonGiftingExplainer",
+         children: [(0, tN.jsxs)("div", {
+           children: [(0, tN.jsxs)("div", {
+             className: "SeasonGiftingExplainerTitleRow",
+             children: [(0, tN.jsx)("h2", {
+               className: "SeasonGiftingCardTitle",
+               children: qe("seasonPass:giftingExplainerTitle")
+             }), (0, tN.jsx)(sL.e, {
+ ... (23 more added lines; see GitHub link above)
```

#### 217. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L5705` → after: `L12586-L12587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R12586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L12586-L12587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L12586-L12587) · [Before (L5705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L5705)

```diff
-               kind: DO
+               pack: ye,
+               places: Ye
```

#### 218. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L5707-L5992` → after: `L12589-L12614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R12589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L12589-L12614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L12589-L12614) · [Before (L5707-L5992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L5707-L5992)

```diff
-             return !(0, TO.n)(DO)
-           })),
-           wO = -1 === pO ? 0 : pO,
-           CO = XO[wO],
-           ZO = [...XO.slice(0, wO), ...XO.slice(wO + 1)],
-           KO = SO(CO);
-         return this.outputRunEntryIds.get(KO) === CO.id && this.outputRunEntryIds.delete(KO), {
-           entries: ZO,
-           runs: DO.filter((OO => OO.id >= ZO[0].runId))
-         }
-       }
-     }
-   },
-   42326: (OO, DO, MO) => {
-     MO.d(DO, {
-       e: () => aO,
- ... (270 more removed lines; see GitHub link above)
+             return (0, tN.jsx)(Fm, {
+               prize: {
+                 pack: ye,
+                 earnedBy: qe("seasonPass:giftingTopPlaces", {
+                   places: Ye
+                 }),
+                 toGo: null !== Ne && void 0 !== Ne && Ne.topPacksOwned[Pe] ? 0 : null,
+                 topPlaces: Ye
+               },
+               accruing: Me
+             }, ye)
+           })), (0, tN.jsx)(Fm, {
+             prize: {
+               pack: null,
+               earnedBy: qe("seasonPass:giftingFirstPlace"),
+               toGo: null
+ ... (10 more added lines; see GitHub link above)
```

#### 219. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L6020-L6021` → after: `L12617-L12649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R12617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L12617-L12649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L12617-L12649) · [Before (L6020-L6021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L6020-L6021)

```diff
-     function kO(OO, DO) {
-       return `${OO}::${DO}`
+     function Fm(ee) {
+       let {
+         prize: Pe,
+         accruing: Ne
+       } = ee;
+       const {
+         t: Me
+       } = (0, se.D)(), qe = Lm(Pe.pack, Me);
+       return (0, tN.jsxs)("button", {
+         type: "button",
+         className: MM()("SeasonGiftingExplainerPrize", {
+           SeasonGiftingExplainerPrizeUltra: null === Pe.pack
+         }),
+         onClick: () => {
+           Hm(Pe, Ne)
+         },
+ ... (17 more added lines; see GitHub link above)
```

#### 220. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L6023` → after: `L12651-L12654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R12651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L12651-L12654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L12651-L12654) · [Before (L6023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L6023)

```diff
-     const aO = new Set(["node_modules", ".git"]);
+     Ne(39089);
+     var Sm = Ne(7189),
+       Zm = Ne(5145),
+       jm = Ne(4928);
```

#### 221. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L6025-L6026` → after: `L12656-L12739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R12656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L12656-L12739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L12656-L12739) · [Before (L6025-L6026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L6025-L6026)

```diff
-     function QO() {
-       return "undefined" !== typeof window && "function" === typeof window.showDirectoryPicker
+     function Km(ee) {
+       var Pe, Ne;
+       let {
+         leaderboard: Me,
+         config: qe,
+         accruing: Ye
+       } = ee;
+       const {
+         t: te
+       } = (0, se.D)(), le = (0, xm.f)(Me), Qe = (0, Rm.c)((0, Sm.f)(qe).pack), {
+         userContext: xe
+       } = (0, ye.d)(), Re = (0, Sm.j)(qe.tiers, Me.own.superGems, xe.playerHasRank("developer"), !0 === Me.totalsForAll) ? Me.own.superGems : null, Le = qe.tiers.length, me = void 0 !== Me.around && Me.around.length > 0 ? Me.around : null, he = null !== me && me[0].rank > (null ! … [truncated]
+       return (0, tN.jsxs)(yM.e, {
+         level: 3,
+         size: "medium",
+         surface: "panel",
+ ... (68 more added lines; see GitHub link above)
```

#### 222. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L6029-L6110` → after: `L12742-L12797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R12742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L12742-L12797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L12742-L12797) · [Before (L6029-L6110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L6029-L6110)

```diff
-     function LO() {
-       return new Promise(((OO, DO) => {
-         const MO = indexedDB.open(HO, 1);
-         MO.onupgradeneeded = () => {
-           const OO = MO.result;
-           OO.objectStoreNames.contains(IO) || OO.createObjectStore(IO)
-         }, MO.onsuccess = () => {
-           OO(MO.result)
-         }, MO.onerror = () => {
-           var OO;
-           DO(null !== (OO = MO.error) && void 0 !== OO ? OO : new Error("Failed to open directory sync IndexedDB"))
-         }
-       }))
-     }
-     async function gO(OO, DO) {
-       const MO = await LO();
- ... (66 more removed lines; see GitHub link above)
+     function zm(ee) {
+       let {
+         entry: Pe,
+         totalsForAll: Ne,
+         config: Me,
+         accruing: qe,
+         topPackUrl: ye,
+         lastTier: Ye
+       } = ee;
+       const {
+         t: te
+       } = (0, se.D)();
+       return (0, tN.jsxs)("li", {
+         className: MM()("SeasonGiftingRow", {
+           SeasonGiftingRowOwn: Pe.isOwn,
+           SeasonGiftingRowTop: null !== Pe.topPlace
+ ... (40 more added lines; see GitHub link above)
```

#### 223. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L6114` → after: `L12804-L12877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R12804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L12804-L12877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L12804-L12877) · [Before (L6114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L6114)

```diff
-       return OO.startsWith(".") || aO.has(OO)
+       let {
+         topPlace: Pe,
+         config: Ne,
+         accruing: Me
+       } = ee;
+       const {
+         t: qe
+       } = (0, se.D)(), Ye = (0, ye.d)().userContext.getOwnedCosmeticPacks();
+       if (null === Pe) return null;
+       const te = [];
+       1 === Pe && te.push({
+         key: "ultra",
+         name: qe("seasonPass:giftingUltraCharacter"),
+         previewUrl: null,
+         icon: "crown",
+         prize: {
+ ... (58 more added lines; see GitHub link above)
```

#### 224. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L6118-L6137` → after: `L12881-L12897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R12881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L12881-L12897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L12881-L12897) · [Before (L6118-L6137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L6118-L6137)

```diff
-       if (!OO) return !0;
-       const DO = OO.split("/");
-       for (const MO of DO)
-         if ("" === MO || "." === MO || ".." === MO) return !1;
-       return !0
-     }
-     async function wO(OO, DO, MO) {
-       for await (const [HO, IO] of OO.entries()) {
-         if ("directory" === IO.kind) {
-           if (XO(HO)) continue;
-           const OO = DO ? `${DO}/${HO}` : HO;
-           if (!pO(OO)) continue;
-           await wO(IO, OO, MO);
-           continue
-         }
-         const OO = DO ? `${DO}/${HO}` : HO;
- ... (4 more removed lines; see GitHub link above)
+       let {
+         superGems: Pe,
+         lastTier: Ne
+       } = ee;
+       const {
+         t: Me
+       } = (0, se.D)();
+       return null === Pe ? (0, tN.jsx)(sL.e, {
+         className: "SeasonGiftingRowGemsHidden",
+         icon: "circle-question",
+         hoverInfo: Me("seasonPass:giftingTotalsHidden", {
+           tier: Ne
+         })
+       }) : (0, tN.jsx)(HM.d, {
+         className: "SeasonGiftingRowGems SmallTextBold",
+         amount: Pe
+ ... (1 more added lines; see GitHub link above)
```

#### 225. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L6139-L6141` → after: `L12899-L13002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R12899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L12899-L13002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L12899-L13002) · [Before (L6139-L6141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L6139-L6141)

```diff
-     async function CO(OO) {
-       const DO = {};
-       return await wO(OO, "", DO), DO
+ 
+     function Jm(ee) {
+       var Pe, Ne;
+       let {
+         config: qe,
+         own: ye,
+         accruing: Ye
+       } = ee;
+       const {
+         t: te
+       } = (0, se.D)(), le = null !== (Pe = null === ye || void 0 === ye ? void 0 : ye.superGems) && void 0 !== Pe ? Pe : 0, Qe = null !== (Ne = null === ye || void 0 === ye ? void 0 : ye.unlocked) && void 0 !== Ne ? Ne : [], xe = qe.tiers[qe.tiers.length - 1], Re = null !== ye && … [truncated]
+       return (0, tN.jsxs)(yM.e, {
+         level: 3,
+         size: "medium",
+         surface: "panel",
+         as: "section",
+ ... (88 more added lines; see GitHub link above)
```

#### 226. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L6145` → after: `L13006-L13023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R13006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L13006-L13023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L13006-L13023) · [Before (L6145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L6145)

```diff
-       return !(!OO || OO !== OO.trim() || OO.startsWith("/") || OO.includes("\\") || OO.includes("\0")) && pO(OO)
+       let {
+         message: Pe,
+         onRetry: Ne
+       } = ee;
+       const {
+         t: Me
+       } = (0, se.D)();
+       return (0, tN.jsxs)("div", {
+         className: "SeasonPassScreenNotice",
+         children: [(0, tN.jsx)("p", {
+           className: "SeasonPassScreenMessage",
+           children: Pe
+         }), (0, tN.jsx)(eN.e, {
+           className: "SeasonPassScreenRetry",
+           onClick: Ne,
+           children: Me("seasonPass:retry")
+ ... (2 more added lines; see GitHub link above)
```

#### 227. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L6147-L6157` → after: `L13025-L13083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R13025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L13025-L13083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L13025-L13083) · [Before (L6147-L6157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L6147-L6157)

```diff
-     async function KO(OO, DO, MO) {
-       const TO = DO.split("/"),
-         SO = TO[TO.length - 1];
-       let HO = OO;
-       for (let IO = 0; IO < TO.length - 1; IO++) HO = await HO.getDirectoryHandle(TO[IO], {
-         create: MO
-       });
-       return {
-         dir: HO,
-         fileName: SO
-       }
+     var Am = Ne(7195);
+ 
+     function nm(ee) {
+       let {
+         seasonId: Pe,
+         config: Ne,
+         accruing: Me
+       } = ee;
+       const {
+         t: qe
+       } = (0, se.D)(), {
+         state: Ye,
+         retry: te
+       } = (0, Am.b)(Pe, !0), le = (0, ye.d)().userContext.getOwnedCosmeticPacks(), Qe = "loaded" === Ye.status ? {
+         superGems: Ye.leaderboard.own.superGems,
+         unlocked: (0, xm.i)(Ne.tiers, Ye.leaderboard.own.superGems, le),
+ ... (43 more added lines; see GitHub link above)
```

#### 228. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L6159-L6160` → after: `L13085-L13090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R13085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L13085-L13090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L13085-L13090) · [Before (L6159-L6160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L6159-L6160)

```diff
-     async function UO(OO, DO, MO) {
-       if (!ZO(DO)) throw new Error(`Refusing to write unsafe path: ${DO}`);
+     var Um = Ne(10322);
+ 
+     function wm(ee) {
+       let {
+         show: Pe
+       } = ee;
```

#### 229. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L6162-L6167` → after: `L13092-L13099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R13092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L13092-L13099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L13092-L13099) · [Before (L6162-L6167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L6162-L6167)

```diff
-         dir: TO,
-         fileName: SO
-       } = await KO(OO, DO, !0), HO = await TO.getFileHandle(SO, {
-         create: !0
-       }), IO = await HO.createWritable();
-       await IO.write(MO), await IO.close()
+         keys: Ne,
+         shownKey: Me
+       } = Pm(Pe);
+       return (0, tN.jsx)(tN.Fragment, {
+         children: Ne.map((ee => (0, tN.jsx)(Em, {
+           show: ee === Me
+         }, ee)))
+       })
```

#### 230. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L6169-L6180` → after: `L13101-L13140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R13101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L13101-L13140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L13101-L13140) · [Before (L6169-L6180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L6169-L6180)

```diff
-     async function sO(OO, DO, MO) {
-       const TO = await async function(OO, DO) {
-         if (!ZO(DO)) return null;
-         try {
-           const {
-             dir: MO,
-             fileName: TO
-           } = await KO(OO, DO, !1), SO = await MO.getFileHandle(TO), HO = await SO.getFile();
-           return await HO.text()
-         } catch (MO) {
-           if (MO instanceof DOMException && ("NotFoundError" === MO.name || "NotAllowedError" === MO.name)) return null;
-           throw MO
+ 
+     function Em(ee) {
+       let {
+         show: Pe
+       } = ee;
+       const {
+         t: Ne
+       } = (0, se.D)(), qe = (0, TY.d)();
+       (0, Me.useEffect)((() => Pe ? CL.e : void 0), [Pe]);
+       const [Ye, te] = (0, pL.g)(Pe, (ee => {
+         (0, ne.reportAnalyticsClick)({
+           id: "season_pass.open",
+           value: ee
+         })
+       })), {
+         userContext: le
+ ... (24 more added lines; see GitHub link above)
```

#### 231. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L6212-L6248` → after: `L13143-L13162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R13143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L13143-L13162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L13143-L13162) · [Before (L6212-L6248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L6212-L6248)

```diff
-       } catch (MO) {
-         if (MO instanceof DOMException && ("NotFoundError" === MO.name || "NotAllowedError" === MO.name)) return null;
-         throw MO
-       }
-     }
-     async function eO(OO, DO) {
-       if ((0, TO.v)(DO) || (0, SO.b)(DO)) {
-         if ((0, SO.b)(DO)) {
-           if (await iO(OO, DO) === uO) throw new Error(`Refusing to remove a binary schematic: ${DO}`)
-         }
-         await RO(OO, DO)
-       }
-     }
-     async function yO(OO) {
-       if (OO.size > 64) return uO;
-       const DO = await OO.text();
- ... (21 more removed lines; see GitHub link above)
+       }(le.getPlayerRanks().includes("hyper"));
+       return (0, tN.jsxs)(bP.b, {
+         className: "SeasonPassScreen",
+         style: Pe ? void 0 : em,
+         bleed: !0,
+         children: [null === Qe && "loading" === qe.status && (0, tN.jsx)(NN.b, {}), null === Qe && "error" === qe.status && (0, tN.jsx)(Tm, {}), "noSeason" === qe.status && (0, tN.jsx)("div", {
+           className: "SeasonPassScreenNotice",
+           children: (0, tN.jsx)("p", {
+             className: "SeasonPassScreenMessage",
+             children: (0, sQ.f)(Ne)
+           })
+         }), null !== Qe && (0, tN.jsx)(gm, {
+           show: Pe,
+           view: Qe,
+           claimingKeys: "loaded" === qe.status ? qe.claimingKeys : om,
+           loadFailed: "error" === qe.status,
+ ... (4 more added lines; see GitHub link above)
```

#### 232. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L6251-L6289` → after: `L13165-L13174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R13165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L13165-L13174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L13165-L13174) · [Before (L6251-L6289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L6251-L6289)

```diff
-     function WO(OO, DO) {
-       var MO, TO;
-       let SO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-       const HO = null !== (MO = SO.debounceMs) && void 0 !== MO ? MO : 300,
-         IO = null !== (TO = SO.pollMs) && void 0 !== TO ? TO : 1e3;
-       let uO = !1,
-         kO = null,
-         aO = null,
-         QO = null;
-       const LO = () => {
-           uO || (kO && clearTimeout(kO), kO = setTimeout((() => {
-             kO = null, gO()
-           }), HO))
-         },
-         gO = async () => {
-           if (!uO) try {
- ... (23 more removed lines; see GitHub link above)
+     function Tm() {
+       const {
+         t: ee
+       } = (0, se.D)();
+       return (0, tN.jsx)(pm, {
+         message: ee("seasonPass:errorLoad"),
+         onRetry: () => {
+           TY.b.retry()
+         }
+       })
```

#### 233. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L6291-L6310` → after: `L13176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R13176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L13176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L13176) · [Before (L6291-L6310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L6291-L6310)

```diff
-   },
-   41879: (OO, DO, MO) => {
-     MO.d(DO, {
-       e: () => pO
-     });
-     var TO = MO(1564),
-       SO = MO(63),
-       HO = MO(80),
-       IO = MO(1489),
-       uO = MO(1348),
-       kO = MO.n(uO),
-       aO = MO(2341),
-       QO = MO(1844),
-       LO = MO(1579),
-       gO = MO(1960),
-       zO = MO(2222),
- ... (4 more removed lines; see GitHub link above)
+     const om = new Set;
```

#### 234. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L6314-L6316` → after: `L13180-L13185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R13180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L13180-L13185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L13180-L13185) · [Before (L6314-L6316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L6314-L6316)

```diff
-         className: DO,
-         triggerElementRef: MO,
-         options: uO
+         show: Pe,
+         view: Ne,
+         claimingKeys: qe,
+         loadFailed: ye,
+         tab: Ye,
+         onTabChange: te
```

#### 235. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L6320-L6370` → after: `L13189-L13225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R13189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L13189-L13225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L13189-L13225) · [Before (L6320-L6370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L6320-L6370)

```diff
-       } = (0, IO.E)(), [wO, CO] = (0, SO.useState)(!1), [ZO, KO] = (0, SO.useState)({
-         x: 0,
-         y: 0
-       }), UO = (0, SO.useRef)(null);
-       (0, SO.useEffect)((() => {
-         let OO = null;
-         const DO = DO => {
-             OO = {
-               x: DO.clientX,
-               y: DO.clientY
-             }
-           },
-           TO = DO => {
-             if (null === OO || !(0, EO.c)(OO, DO)) return;
-             OO = null;
-             const MO = XO * (0, aO.getRemInPx)();
- ... (35 more removed lines; see GitHub link above)
+       } = (0, se.D)(), Qe = Ne.config.gifting, xe = null !== Qe && "gifting" === Ye, Re = Ne.config.tiers.filter((ee => "needsHyper" === Ne.tileState({
+         tier: ee.tier,
+         track: "hyper"
+       }))).length, Le = qe.size > 0, me = (0, Qm.y)(), he = (0, Me.useRef)({
+         view: Ne,
+         itemsEnabled: me
+       });
+       he.current = {
+         view: Ne,
+         itemsEnabled: me
+       };
+       const ue = (0, Me.useCallback)((ee => {
+           const {
+             view: Pe,
+             itemsEnabled: Ne
+           } = he.current, Me = (0, vL.f)(Pe.config, ee);
+ ... (21 more added lines; see GitHub link above)
```

#### 236. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L6372-L6393` → after: `L13227-L13267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R13227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L13227-L13267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L13227-L13267) · [Before (L6372-L6393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L6372-L6393)

```diff
-         style: {
-           width: `${XO}rem`,
-           top: ZO.y,
-           left: ZO.x
-         },
-         children: sO.map((OO => {
-           let {
-             icon: DO,
-             text: MO,
-             onPointerDown: TO,
-             analyticsClick: SO
-           } = OO;
-           return (0, xO.jsxs)("div", {
-             className: "FloatingAction",
-             "data-pad-focusable": !0,
-             onPointerUp: OO => {
- ... (6 more removed lines; see GitHub link above)
+         children: [(0, tN.jsx)(GL, {
+           view: Ne,
+           claiming: Le
+         }), Pe && null !== Qe && !Xe && (0, tN.jsx)(MQ.d, {
+           tabs: [{
+             value: "pass",
+             icon: "ticket-perforated",
+             label: le("seasonPass:passTab")
+           }, {
+             value: "gifting",
+             icon: "gift",
+             label: le("seasonPass:giftingTab")
+           }],
+           value: Ye,
+           ariaLabel: le("seasonPass:title"),
+           onChange: te,
+ ... (25 more added lines; see GitHub link above)
```

#### 237. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L6396-L6397` → after: `L13270-L13290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R13270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L13270-L13290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L13270-L13290) · [Before (L6396-L6397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L6396-L6397)

```diff
-         }))
-       }), (0, PO.e)()) : null
+         }))]
+       })
+     }
+     var Gm = Ne(4615);
+ 
+     function rm() {
+       return (0, tN.jsx)(Gm.c, {
+         source: "menuWallet",
+         className: "MenuBarWallet"
+       })
+     }
+     var Bm = Ne(1632);
+ 
+     function Cm(ee) {
+       let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+       return Ne => (0, tN.jsxs)(tN.Fragment, {
+ ... (5 more added lines; see GitHub link above)
```

#### 238. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L6414-L6418` → after: `L13293-L13334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R13293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L13293-L13334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L13293-L13334) · [Before (L6414-L6418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L6414-L6418)

```diff
-     function kO(OO, DO) {
-       return async () => function(OO, DO, MO) {
-         return null === DO ? {
-           message: {
-             key: "lobbyManageEntry:noAnswer"
+     function fm(ee) {
+       return (0, he.q)((0, he.A)(ee))
+     }
+ 
+     function Im() {
+       const {
+         t: ee
+       } = (0, se.D)(), {
+         gameState: Pe
+       } = (0, Le.m)(["gameState"]), Ne = (0, TY.f)(), Me = wQ(), qe = !!(0, te.j)("canCustomiseChar"), ye = gQ(), Ye = "inGame" === Pe, Qe = ee => () => {
+         me.h.openPage(ee)
+       }, xe = [{
+         key: fm(He.k.SETTINGS),
+         page: He.k.SETTINGS,
+         seasonPassTab: null,
+         icon: "gear",
+ ... (26 more added lines; see GitHub link above)
```

#### 239. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L6420-L6423` → after: `L13336-L13347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R13336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L13336-L13347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L13336-L13347) · [Before (L6420-L6423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L6420-L6423)

```diff
-           next: null
-         } : DO.ok ? {
-           message: {
-             key: uO[OO.type]
+           Shown: null
+         }), Ne) {
+         const Pe = null !== Ne.gifting;
+         xe.push({
+           key: fm(He.k.SEASON_PASS),
+           page: He.k.SEASON_PASS,
+           seasonPassTab: Pe ? "pass" : null,
+           icon: "ticket-perforated",
+           title: ee("seasonPass:title"),
+           name: Cm(ee("seasonPass:title")),
+           open: () => {
+             (0, pL.d)("menuTab")
```

#### 240. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L6425-L6428` → after: `L13349-L13358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R13349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L13349-L13358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L13349-L13358) · [Before (L6425-L6428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L6425-L6428)

```diff
-           next: MO
-         } : {
-           message: {
-             fromServer: DO.message
+           Shown: null
+         }), Pe && xe.push({
+           key: `${fm(He.k.SEASON_PASS)}_gifting`,
+           page: He.k.SEASON_PASS,
+           seasonPassTab: "gifting",
+           icon: "gift",
+           title: ee("seasonPass:giftingTab"),
+           name: Cm(ee("seasonPass:giftingTab")),
+           open: () => {
+             (0, pL.d)("menuTab", "gifting")
```

#### 241. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L6430-L6432` → after: `L13360-L13401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R13360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L13360-L13401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L13360-L13401) · [Before (L6430-L6432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L6430-L6432)

```diff
-           next: null
-         }
-       }(OO, await (0, HO.g)(OO), DO())
+           Shown: null
+         })
+       }
+       if (RQ) {
+         const {
+           Label: ee,
+           Shown: Pe
+         } = RQ;
+         xe.push({
+           key: fm(He.w),
+           page: He.w,
+           seasonPassTab: null,
+           icon: "trophy",
+           title: null,
+           name: Pe => (0, tN.jsx)(ee, {
+             nameClassName: Pe
+ ... (26 more added lines; see GitHub link above)
```

#### 242. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L6436-L6466` → after: `L13405-L13416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R13405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L13405-L13416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L13405-L13416) · [Before (L6436-L6466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L6436-L6466)

```diff
-       return {
-         kind: "act",
-         icon: "gavel",
-         text: "lobbyManageEntry:ban",
-         destructive: !0,
-         confirm: "lobbyManageEntry:banConfirm",
-         analyticsClick: {
-           id: "lobby_manage.ban",
-           value: "profile_card"
-         },
-         run: kO({
-           type: "ban",
-           name: OO
-         }, (() => function(OO) {
-           return {
-             kind: "act",
- ... (15 more removed lines; see GitHub link above)
+       let {
+         entry: Pe,
+         children: Ne
+       } = ee;
+       const {
+         Shown: Me
+       } = Pe;
+       return null === Me ? (0, tN.jsx)(tN.Fragment, {
+         children: Ne
+       }) : (0, tN.jsx)(Me, {
+         children: Ne
+       })
```

#### 243. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L6469-L6506` → after: `L13419-L13420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R13419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L13419-L13420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L13419-L13420) · [Before (L6469-L6506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L6469-L6506)

```diff
-     function QO(OO, DO) {
-       if (null === OO) return [];
-       const MO = [],
-         TO = function(OO, DO) {
-           var MO, TO;
-           return null !== (MO = null !== (TO = OO.here.find((OO => OO.name === DO))) && void 0 !== TO ? TO : OO.away.find((OO => OO.name === DO))) && void 0 !== MO ? MO : null
-         }(OO, DO);
-       var HO, uO;
-       null !== TO && void 0 !== TO && TO.can.kick && MO.push((HO = DO, uO = TO.can.ban, {
-         kind: "act",
-         icon: "person-falling-burst",
-         text: "lobbyManageEntry:kick",
-         destructive: !1,
-         confirm: null,
-         analyticsClick: {
-           id: "lobby_manage.kick",
- ... (22 more removed lines; see GitHub link above)
+     function Om(ee, Pe, Ne) {
+       return ee.page === Pe && (null === ee.seasonPassTab || ee.seasonPassTab === Ne)
```

#### 244. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L6511` → after: `L13427-L13469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R13427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L13427-L13469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L13427-L13469) · [Before (L6511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L6511)

```diff
-       return QO(null !== (DO = TO.c.get("lobbyManage")) && void 0 !== DO ? DO : null, OO)
+       let {
+         entry: Ne,
+         open: Me,
+         joined: qe,
+         inGame: ye
+       } = ee;
+       const Ye = {
+           ...ye ? {
+             role: "button"
+           } : (0, eN.jb)({
+             focusOnClick: !1
+           }),
+           ...Bm.f
+         },
+         te = (0, xs.h)((ee => {
+           (0, eN.eb)(ee.currentTarget), Me || Ne.open()
+ ... (27 more added lines; see GitHub link above)
```

#### 245. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L6513-L6535` → after: `L13471-L13486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R13471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L13471-L13486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L13471-L13486) · [Before (L6513-L6535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L6513-L6535)

```diff
-   },
-   41896: (OO, DO, MO) => {
-     MO.d(DO, {
-       e: () => QO,
-       g: () => kO
-     });
-     var TO = MO(1960),
-       SO = MO(2627),
-       HO = MO(2601);
-     const IO = 1e4;
-     let uO = 0;
- 
-     function kO(OO) {
-       const DO = ++uO;
-       return new Promise((MO => {
-         const uO = DO => {
- ... (7 more removed lines; see GitHub link above)
+ 
+     function eh(ee) {
+       let {
+         page: Pe
+       } = ee;
+       const {
+         t: Ne
+       } = (0, se.D)(), {
+         gameState: qe
+       } = (0, Le.m)(["gameState"]), ye = Im(), Ye = (0, pL.i)(), [te, le] = (0, Me.useState)(null), [Qe, xe] = (0, Me.useState)(null);
+       ! function(ee, Pe) {
+         (0, Me.useLayoutEffect)((() => {
+           if (!ee || !Pe) return;
+           const Ne = ee.parentElement,
+             Me = () => Pe.offsetWidth <= ee.clientWidth + 1,
+             qe = new ResizeObserver((() => {
```

#### 246. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L6537-L6546` → after: `L13488-L13527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R13488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L13488-L13527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L13488-L13527) · [Before (L6537-L6546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L6537-L6546)

```diff
-               return null !== (MO = null === OO || void 0 === OO ? void 0 : OO.results.find((OO => OO.requestId === DO))) && void 0 !== MO ? MO : null
-             }(OO, DO);
-             null !== MO && uO(MO)
-           })),
-           aO = setTimeout((() => {
-             uO(null)
-           }), IO);
-         HO.gameBridge.send("lobbyManage", {
-           ...OO,
-           requestId: DO
+               if ((0, cm.m)(window.innerWidth, window.innerHeight)) return void(Ne.dataset.pageTabs = "dropdown");
+               let Pe = am.indexOf(null !== (ee = Ne.dataset.pageTabs) && void 0 !== ee ? ee : "");
+               if (-1 === Pe && (Pe = void 0 === Ne.dataset.pageTabs ? 0 : am.length - 1, Ne.dataset.pageTabs = am[Pe]), Me()) {
+                 for (; Pe > 0; Pe--)
+                   if (Ne.dataset.pageTabs = am[Pe - 1], !Me()) return void(Ne.dataset.pageTabs = am[Pe])
+               } else {
+                 for (Pe++; Pe < am.length; Pe++)
+                   if (Ne.dataset.pageTabs = am[Pe], Me()) return;
+                 Ne.dataset.pageTabs = "dropdown"
+               }
+             }));
+           qe.observe(Ne), qe.observe(ee), qe.observe(Pe);
+           for (const Pe of Ne.children)
+             if (Pe !== ee) {
+               qe.observe(Pe);
+               for (const ee of Pe.children) qe.observe(ee)
+ ... (24 more added lines; see GitHub link above)
```

#### 247. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L6548-L6603` → after: `L13529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R13529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L13529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L13529) · [Before (L6548-L6603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L6548-L6603)

```diff
-       }))
-     }
-     const aO = [{
-       translationKey: "lobbyManageEntry:noAnswer"
-     }];
-     class QO {
-       constructor(OO) {
-         let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kO;
-         this.onChange = OO, this.sendAction = DO, this.pending = new Map, this.statuses = new Map
-       }
-       send(OO, DO, MO) {
-         var TO;
-         return this.statuses.delete(DO), this.pending.set(DO, (null !== (TO = this.pending.get(DO)) && void 0 !== TO ? TO : 0) + 1), this.sendAction(OO).then((OO => {
-           var TO;
-           const SO = null !== OO && void 0 !== OO ? OO : {
-               requestId: -1,
- ... (40 more removed lines; see GitHub link above)
+       })
```

#### 248. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L6605-L6616` → after: `L13531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R13531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L13531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L13531) · [Before (L6605-L6616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L6605-L6616)

```diff
-   },
-   41904: (OO, DO, MO) => {
-     MO.d(DO, {
-       d: () => uO,
-       g: () => LO,
-       h: () => QO,
-       i: () => aO,
-       l: () => IO,
-       m: () => TO,
-       n: () => HO
-     });
-     const TO = 2;
+     var Ph = Ne(2197);
```

#### 249. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L6618-L6622` → after: `L13533-L13540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R13533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L13533-L13540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L13533-L13540) · [Before (L6618-L6622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L6618-L6622)

```diff
-     function SO(OO, DO, MO) {
-       const TO = OO.filter((OO => OO.name !== DO)),
-         SO = TO.filter((OO => "none" === OO.role)).sort(((OO, DO) => DO.at - OO.at)),
-         HO = TO.filter((OO => "none" !== OO.role)).sort(((OO, DO) => MO.indexOf(OO.role) - MO.indexOf(DO.role) || DO.at - OO.at));
-       return [...OO.some((OO => OO.name === DO)) && null !== DO ? [DO] : [], ...[...SO, ...HO].map((OO => OO.name))]
+     function Nh(ee) {
+       let {
+         entryKey: Pe,
+         onCount: Ne
+       } = ee;
+       return (0, Me.useEffect)((() => (Ne(Pe, 1), () => {
+         Ne(Pe, -1)
+       })), [Pe, Ne]), null
```

#### 250. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L6625-L6632` → after: `L13543-L13564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R13543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L13543-L13564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L13543-L13564) · [Before (L6625-L6632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L6625-L6632)

```diff
-     function HO(OO, DO) {
-       const MO = OO.banned.map((OO => OO.name)),
-         TO = new Set(MO);
-       return {
-         here: SO(OO.here, DO, OO.roles.map((OO => OO.role))),
-         away: OO.away.filter((OO => !TO.has(OO.name))).map((OO => OO.name)),
-         banned: MO
-       }
+     function Mh(ee) {
+       let {
+         entry: Pe,
+         onTouchPick: Ne
+       } = ee;
+       const Me = (0, xs.h)((() => {
+         Ne(Pe)
+       }), "pointerup");
+       return (0, tN.jsxs)("div", {
+         ...Bm.f,
+         onPointerDown: ee => {
+           Bm.f.onPointerDown(ee), Me.onPointerDown(ee)
+         },
+         onPointerUp: ee => {
+           Bm.f.onPointerUp(ee), Me.onPointerUp(ee)
+         },
+ ... (6 more added lines; see GitHub link above)
```

#### 251. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L6635-L6637` → after: `L13567-L13606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R13567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L13567-L13606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L13567-L13606) · [Before (L6635-L6637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L6635-L6637)

```diff
-     function IO(OO, DO, MO) {
-       const TO = new Set([...OO.here, ...OO.away, ...OO.banned]),
-         SO = HO(DO, MO),
+     function qh(ee) {
+       var Pe, Ne;
+       let {
+         page: qe
+       } = ee;
+       const {
+         t: ye
+       } = (0, se.D)(), {
+         gameState: Ye
+       } = (0, Le.m)(["gameState"]), te = Im(), le = (0, pL.i)(), Qe = (0, Me.useRef)(null), [xe, Re] = (0, Me.useState)((() => new Map)), me = (0, Me.useCallback)(((ee, Pe) => {
+         Re((Ne => {
+           var Me;
+           return new Map(Ne).set(ee, (null !== (Me = Ne.get(ee)) && void 0 !== Me ? Me : 0) + Pe)
+         }))
+       }), []);
+       (0, Me.useEffect)((() => {
+ ... (24 more added lines; see GitHub link above)
```

#### 252. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L6639-L6641` → after: `L13608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R13608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L13608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L13608) · [Before (L6639-L6641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L6639-L6641)

```diff
-           const MO = SO[DO].filter((OO => !TO.has(OO)));
-           for (const OO of MO) TO.add(OO);
-           return [...OO[DO], ...MO]
+           (0, iM.e)(Qe.current), Xe(ee)
```

#### 253. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L6643-L6667` → after: `L13610-L13651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R13610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L13610-L13651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L13610-L13651) · [Before (L6643-L6667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L6643-L6667)

```diff
-       return {
-         here: IO("here"),
-         away: IO("away"),
-         banned: IO("banned")
-       }
-     }
- 
-     function uO(OO, DO) {
-       const MO = OO.here.find((OO => OO.name === DO));
-       if (MO) return {
-         section: "here",
-         player: MO
-       };
-       const TO = OO.banned.find((OO => OO.name === DO));
-       if (TO) return {
-         section: "banned",
- ... (9 more removed lines; see GitHub link above)
+       return (0, tN.jsxs)("div", {
+         ref: Qe,
+         className: "MenuPageTabsDropdown",
+         onPointerDownCapture: ee => {
+           (0, eN.eb)(ee.currentTarget)
+         },
+         children: [he.map((ee => (0, tN.jsx)(im, {
+           entry: ee,
+           children: (0, tN.jsx)(Nh, {
+             entryKey: ee.key,
+             onCount: me
+           })
+         }, ee.key))), (0, tN.jsx)(iM.d, {
+           options: ue.map((ee => ({
+             value: ee.key,
+             label: (0, tN.jsx)(Mh, {
+ ... (26 more added lines; see GitHub link above)
```

#### 254. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L6669-L6676` → after: `L13653-L13661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R13653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L13653-L13661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L13653-L13661) · [Before (L6669-L6676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L6669-L6676)

```diff
-     const kO = {
-       gamemode: !1,
-       roles: [],
-       fixedRole: null,
-       kick: !1,
-       ban: !1,
-       unban: !1
-     };
+     var yh = Ne(4123),
+       Yh = Ne(39093),
+       th = Ne(39101),
+       lh = Ne(5991),
+       sh = Ne(39107),
+       Qh = Ne(1394);
+     const xh = (0, Me.lazy)((() => Promise.all([Ne.e(155), Ne.e(264), Ne.e(265)]).then((() => Ne(42155))).then((ee => ({
+       default: ee.CodeEditor
+     })))));
```

#### 255. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L6678-L6680` → after: `L13663-L13664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R13663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L13663-L13664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L13663-L13664) · [Before (L6678-L6680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L6678-L6680)

```diff
-     function aO(OO) {
-       const DO = OO.can.roles.filter((DO => "none" !== DO || "none" !== OO.role));
-       return DO.some((DO => DO !== OO.role)) ? DO : []
+     function Rh() {
+       me.h.openPage(He.k.WORLD_CODE)
```

#### 256. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L6683-L6699` → after: `L13667-L13668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R13667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L13667-L13668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L13667-L13668) · [Before (L6683-L6699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L6683-L6699)

```diff
-     function QO(OO, DO) {
-       if ("banned" === OO.section) return {
-         ...kO,
-         unban: !0
-       };
-       if ("gone" === OO.section) return kO;
-       const {
-         player: MO
-       } = OO, TO = "here" === OO.section, SO = aO(MO), HO = TO && DO && null !== MO.gamemode && MO.can.gamemode;
-       return {
-         gamemode: HO,
-         roles: SO,
-         fixedRole: 0 !== SO.length || "none" === MO.role && !HO ? null : MO.role,
-         kick: TO && MO.can.kick,
-         ban: MO.can.ban,
-         unban: !1
- ... (1 more removed lines; see GitHub link above)
+     function Lh() {
+       null === me.h.topDialog() ? me.h.close() : me.h.closePage(He.k.WORLD_CODE)
```

#### 257. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L6702-L6703` → after: `L13690-L13693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R13690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L13690-L13693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L13690-L13693) · [Before (L6702-L6703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L6702-L6703)

```diff
-     function LO(OO, DO) {
-       return OO.here.filter((OO => OO.name !== DO && "none" === OO.role && OO.can.kick)).length
+     function Hh() {
+       return (0, QQ.c)() ? Promise.all([Ne.e(275), Ne.e(320), Ne.e(273), Ne.e(324), Ne.e(360), Ne.e(359)]).then((() => Ne(44515))).then((ee => {
+         uh = ee.default
+       })) : Promise.resolve()
```

#### 258. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L6706` → after: `L13915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R13915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L13915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L13915) · [Before (L6706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L6706)

```diff
-   42268: (OO, DO, MO) => {
+   39007: (ee, Pe, Ne) => {
```

#### 259. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L6708-L6709` → after: `L13917-L13918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R13917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L13917-L13918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L13917-L13918) · [Before (L6708-L6709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L6708-L6709)

```diff
-       d: () => IO,
-       h: () => uO
+       c: () => se,
+       d: () => Qe
```

#### 260. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L6711-L6740` → after: `L13920-L13930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R13920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L13920-L13930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L13920-L13930) · [Before (L6711-L6740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L6711-L6740)

```diff
-     var TO = MO(63),
-       SO = MO(4238),
-       HO = MO(41896);
- 
-     function IO() {
-       const OO = (0, SO.i)("lobbyManage"),
-         [DO, MO] = (0, TO.useReducer)((OO => OO + 1), 0),
-         [IO] = (0, TO.useState)((() => new HO.e(MO)));
-       return (0, TO.useEffect)((() => {
-         const OO = IO.nextDeadline();
-         if (null === OO) return;
-         const DO = setTimeout((() => {
-           IO.expire(Date.now()), MO()
-         }), Math.max(0, OO - Date.now()));
-         return () => {
-           clearTimeout(DO)
- ... (14 more removed lines; see GitHub link above)
+     const Me = Ne.p + "static/media/giftCard2100.1e9900c2f585fe0ff91c.webp",
+       qe = Ne.p + "static/media/giftCard2100_small.163477753d762e232e88.webp",
+       ye = Ne.p + "static/media/giftCard5250.2ed4e9ee30146af0e587.webp",
+       Ye = Ne.p + "static/media/giftCard11000.3e5f7d5784d8e615234e.webp",
+       te = Ne.p + "static/media/giftCard22000.df0ce854936817fd62f1.webp",
+       le = new Map([
+         [2100, Me],
+         [5250, ye],
+         [11e3, Ye],
+         [22e3, te]
+       ]);
```

#### 261. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L6742-L6754` → after: `L13932-L13933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R13932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L13932-L13933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L13932-L13933) · [Before (L6742-L6754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L6742-L6754)

```diff
-     function uO() {
-       const [OO, DO] = (0, TO.useState)(new Map);
-       return {
-         get: DO => OO.get(DO),
-         hold: (0, TO.useCallback)(((OO, MO, TO) => {
-           DO((DO => new Map(DO).set(OO, MO))), TO.then((() => {
-             DO((DO => {
-               const MO = new Map(DO);
-               return MO.delete(OO), MO
-             }))
-           }))
-         }), [])
-       }
+     function se(ee) {
+       return le.get(ee)
```

#### 262. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L6757` → after: `L13937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R13937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L13937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L13937) · [Before (L6757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L6757)

```diff
-   38403: (OO, DO, MO) => {
+   39034: (ee, Pe, Ne) => {
```

#### 263. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L6759-L6760` → after: `L13939-L13940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R13939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L13939-L13940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L13939-L13940) · [Before (L6759-L6760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L6759-L6760)

```diff
-       c: () => gO,
-       e: () => EO
+       b: () => he,
+       f: () => He
```

#### 264. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L6762-L6770` → after: `L13942-L13954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R13942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L13942-L13954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L13942-L13954) · [Before (L6762-L6770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L6762-L6770)

```diff
-     var TO = MO(63),
-       SO = MO(1804),
-       HO = MO(1489),
-       IO = MO(1951),
-       uO = MO(6472),
-       kO = MO(7858),
-       aO = MO(1564),
-       QO = MO(1602),
-       LO = MO(1386);
+     Ne(39039);
+     var Me = Ne(64),
+       qe = Ne(1373),
+       ye = Ne.n(qe),
+       Ye = Ne(1535),
+       te = Ne(1623),
+       le = Ne(1974),
+       se = Ne(4609),
+       Qe = Ne(1874),
+       xe = Ne(4217),
+       Re = Ne(5013),
+       Le = Ne(3237),
+       me = Ne(1411);
```

#### 265. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L6774-L6778` → after: `L13958-L13960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R13958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L13958-L13960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L13958-L13960) · [Before (L6774-L6778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L6774-L6778)

```diff
-         loading: DO,
-         schematics: MO,
-         onSchematicPicked: TO,
-         selectedSchematicIdList: SO = [],
-         disableAutoExport: kO
+         endsAt: Pe,
+         className: Ne,
+         children: Me
```

#### 266. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L6780-L6805` → after: `L13962-L13970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R13962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L13962-L13970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L13962-L13970) · [Before (L6780-L6805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L6780-L6805)

```diff
-       const {
-         t: aO
-       } = (0, HO.E)();
-       return (0, LO.jsxs)("div", {
-         className: "SchematicList",
-         children: [DO && (0, LO.jsx)(IO.c, {}), !DO && 0 === MO.length && (0, LO.jsx)("div", {
-           className: "NoSchematicsText",
-           children: aO("worldBuilder:noSavedSchematic")
-         }), !DO && MO.map((OO => (0, LO.jsx)(uO.h, {
-           source: {
-             type: "schematic",
-             schematic: OO
-           },
-           gameWidth: "25%",
-           useLongRatio: !0,
-           onClick: () => {
- ... (10 more removed lines; see GitHub link above)
+       return (0, me.jsxs)(te.e, {
+         level: 2,
+         as: "span",
+         className: ye()("NewPlayerDealClock", Ne),
+         children: [(0, me.jsx)(Qe.b, {
+           name: "hourglass"
+         }), (0, me.jsx)(se.e, {
+           toTime: Pe
+         }), Me]
```

#### 267. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L6811-L6813` → after: `L13976-L13981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R13976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L13976-L13981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L13976-L13981) · [Before (L6811-L6813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L6811-L6813)

```diff
-         ownedSchematics: DO,
-         currentWorldSchematicId: MO,
-         onClose: SO
+         offered: Pe,
+         needsLogin: Ne,
+         busy: Me,
+         highlight: qe,
+         lit: se,
+         onBuy: Qe
```

#### 268. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L6817-L6840` → after: `L13985-L14008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R13985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L13985-L14008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L13985-L14008) · [Before (L6817-L6840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L6817-L6840)

```diff
-       } = (0, HO.E)(), [uO, zO] = (0, TO.useState)(null);
-       return (0, LO.jsxs)("div", {
-         className: "SchematicListWindow",
-         children: [null === uO && (0, LO.jsxs)(LO.Fragment, {
-           children: [(0, LO.jsx)(QO.b, {
-             role: "heading",
-             "aria-level": 1,
-             children: IO("worldBuilder:schematicList")
-           }), (0, LO.jsxs)("div", {
-             className: "SchematicPopupBody",
-             children: [(0, LO.jsx)("h2", {
-               className: "SchematicPopupSubtitle",
-               children: IO("worldBuilder:clickSchematicForOptions")
-             }), (0, LO.jsx)(aO.b, {
-               level: 2,
-               className: "SchematicPopupSchematicListContainer",
- ... (8 more removed lines; see GitHub link above)
+       } = (0, Ye.D)(), {
+         pack: ue
+       } = Pe, He = (0, Re.g)(Pe.package), Xe = he("newPlayerDeal:split", {
+         usual: ue.usualGems.toLocaleString(),
+         bonus: (ue.gems - ue.usualGems).toLocaleString()
+       });
+       return (0, me.jsxs)(te.e, {
+         level: 2,
+         className: ye()("NewPlayerDealPack", {
+           NewPlayerDealPackHighlight: qe
+         }),
+         children: [(0, me.jsxs)("div", {
+           className: "NewPlayerDealPackArt",
+           children: [se && (0, me.jsxs)("span", {
+             className: "NewPlayerDealPackLight",
+             "aria-hidden": !0,
+ ... (8 more added lines; see GitHub link above)
```

#### 269. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L6843-L6851` → after: `L14020-L14044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R14020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L14020-L14044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L14020-L14044) · [Before (L6843-L6851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L6843-L6851)

```diff
-         }), null !== uO && (0, LO.jsx)(kO.d, {
-           schematic: uO,
-           inSourceWorld: uO.schematicId === MO,
-           onSchematicUpdate: OO => {
-             zO(OO)
-           },
-           onClose: () => {
-             zO(null), SO()
-           }
+         }), (0, me.jsxs)("div", {
+           className: "NewPlayerDealPackText",
+           children: [(0, me.jsx)(xe.d, {
+             className: "NewPlayerDealPackAmount",
+             amount: ue.gems
+           }), se && (0, me.jsx)(te.e, {
+             level: 2,
+             as: "span",
+             className: "NewPlayerDealSplit",
+             children: Xe
+           }), !se && (0, me.jsx)("span", {
+             className: "NewPlayerDealSplit",
+             children: Xe
+           })]
+         }), (0, me.jsx)(le.m, {
+           className: "NewPlayerDealBuy",
+ ... (9 more added lines; see GitHub link above)
```

#### 270. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L6858-L6860` → after: `L14051-L14057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R14051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L14051-L14057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L14051-L14057) · [Before (L6858-L6860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L6858-L6860)

```diff
-         ownedSchematics: DO,
-         currentWorldSchematicId: MO,
-         onClose: TO
+         view: Pe,
+         needsLogin: Ne,
+         busy: qe,
+         highlight: le,
+         lit: se = !1,
+         limitBelow: Qe = !0,
+         onBuy: xe
```

#### 271. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L6862-L6870` → after: `L14059-L14087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R14059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L14059-L14087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L14059-L14087) · [Before (L6862-L6870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L6862-L6870)

```diff
-       SO.NotificationProvider.showCustomPopup({
-         body: OO => (0, LO.jsx)(zO, {
-           ownedSchematics: DO,
-           currentWorldSchematicId: MO,
-           onClose: OO
-         }),
-         middleScreenPopupClassName: "SchematicPopup",
-         onClose: TO,
-         unlockPointerKey: "schematicListPopup"
+       const {
+         t: Re
+       } = (0, Ye.D)();
+       return (0, me.jsxs)("div", {
+         className: ye()("NewPlayerDealPacks", Pe.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
+         children: [Pe.packs.map(((ee, Pe) => (0, me.jsxs)(Me.Fragment, {
+           children: [Pe > 0 && (0, me.jsx)("div", {
+             className: "NewPlayerDealDivider",
+             "aria-hidden": !0,
+             children: (0, me.jsx)("i", {})
+           }), (0, me.jsx)(ue, {
+             offered: ee,
+             needsLogin: Ne,
+             busy: qe,
+             highlight: le === ee.pack.packageId,
+             lit: se,
+ ... (13 more added lines; see GitHub link above)
```

#### 272. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L6874` → after: `L14091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R14091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L14091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L14091) · [Before (L6874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L6874)

```diff
-   38687: (OO, DO, MO) => {
+   39045: (ee, Pe, Ne) => {
```

#### 273. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L6877-L6879` → after: `L14094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R14094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L14094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L14094) · [Before (L6877-L6879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L6877-L6879)

```diff
-       f: () => KO,
-       i: () => UO,
-       j: () => EO
+       i: () => Ke
```

#### 274. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L6881-L6898` → after: `L14096-L14115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R14096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L14096-L14115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L14096-L14115) · [Before (L6881-L6898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L6881-L6898)

```diff
-     var TO = MO(1348),
-       SO = MO.n(TO),
-       HO = MO(63),
-       IO = MO(80),
-       uO = MO(1821),
-       kO = MO(1940),
-       aO = MO(1812),
-       QO = MO(1579),
-       LO = MO(1489),
-       gO = MO(38696),
-       zO = MO(1386);
- 
-     function EO(OO) {
-       const [DO, MO] = (0, HO.useState)((() => (0, gO.l)(OO)));
-       return (0, HO.useEffect)((() => (MO((0, gO.l)(OO)), (0, gO.P)((() => {
-         MO((0, gO.l)(OO))
- ... (2 more removed lines; see GitHub link above)
+     Ne(39039);
+     var Me = Ne(4697),
+       qe = Ne(1993),
+       ye = Ne(4682),
+       Ye = Ne(4740),
+       te = Ne(4811),
+       le = Ne(4724),
+       se = Ne(1535),
+       Qe = Ne(1834),
+       xe = Ne(1458),
+       Re = Ne(1974),
+       Le = Ne(1874),
+       me = Ne(4217),
+       he = Ne(4620),
+       ue = Ne(4757),
+       He = Ne(4590),
+ ... (4 more added lines; see GitHub link above)
```

#### 275. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L6901` → after: `L14118-L14121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R14118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L14118-L14121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L14118-L14121) · [Before (L6901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L6901)

```diff
-       "function" === typeof OO ? OO(DO) : OO && (OO.current = DO)
+       return (null === ee || !(0, He.o)(ee)) && ((0, qe.reportAnalyticsClick)({
+         id: "store.purchase_done",
+         value: `self:${Pe.pack.packageId}`
+       }), null !== ee && (0, He.v)(ee), (0, ue.t)() || Ze(Pe.pack.gems), !0)
```

#### 276. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L6905-L6935` → after: `L14125-L14132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R14125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L14125-L14132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L14125-L14132) · [Before (L6905-L6935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L6905-L6935)

```diff
-       let {
-         tutorial: DO,
-         step: MO,
-         enabled: TO = !0
-       } = OO;
-       const SO = EO(DO);
-       return TO && SO === MO
-     }
- 
-     function XO(OO, DO) {
-       const MO = (0, gO.p)(OO),
-         TO = MO.indexOf(DO);
-       return !MO.slice(TO + 1).some((DO => (0, gO.w)(OO, DO)))
-     }
- 
-     function pO(OO, DO, MO, TO) {
- ... (15 more removed lines; see GitHub link above)
+       Qe.NotificationProvider.showCustomPopup({
+         body: Pe => (0, Ve.jsx)(je, {
+           gems: ee,
+           close: Pe
+         }),
+         middleScreenPopupClassName: "NewPlayerDealAddedPopup",
+         disableExitButton: !0
+       })
```

#### 277. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L6940-L6944` → after: `L14137-L14138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R14137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L14137-L14138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L14137-L14138) · [Before (L6940-L6944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L6940-L6944)

```diff
-         tutorial: DO,
-         step: MO,
-         text: TO,
-         waitForClick: SO = !1,
-         onPrevious: HO
+         gems: Pe,
+         close: Ne
```

#### 278. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L6948-L6973` → after: `L14142-L14152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R14142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L14142-L14152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L14142-L14152) · [Before (L6948-L6973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L6948-L6973)

```diff
-       } = (0, LO.E)(), uO = XO(DO, MO);
-       return (0, zO.jsxs)(zO.Fragment, {
-         children: [(0, zO.jsx)("div", {
-           className: "TutorialStepText",
-           children: TO
-         }), (0, zO.jsxs)("div", {
-           className: "TutorialStepButtons",
-           children: [(0, gO.u)(DO, MO) && (0, zO.jsx)(kO.i, {
-             className: "TutorialStepButton",
-             onClick: () => {
-               null === HO || void 0 === HO || HO(), (0, gO.t)(DO, MO)
-             },
-             children: IO("tutorial:back")
-           }), !SO && (0, zO.jsx)(kO.f, {
-             className: "TutorialStepButton",
-             onClick: () => {
- ... (10 more removed lines; see GitHub link above)
+       } = (0, se.D)();
+       return (0, Ve.jsxs)("div", {
+         className: "NewPlayerDealAdded",
+         children: [(0, Ve.jsxs)("div", {
+           className: "NewPlayerDealAddedHead",
+           children: [(0, Ve.jsx)(Le.b, {
+             name: "circle-check"
+           }), (0, Ve.jsx)(me.d, {
+             amount: Pe
+           }), (0, Ve.jsx)("span", {
+             children: Me("newPlayerDeal:added")
```

#### 279. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L6975-L7021` → after: `L14154-L14157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R14154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L14154-L14157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L14154-L14157) · [Before (L6975-L7021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L6975-L7021)

```diff
-         })]
-       })
-     }
-     const CO = 6;
- 
-     function ZO(OO) {
-       let {
-         rect: DO,
-         margin: MO
-       } = OO;
-       const TO = Math.max(0, DO.top - MO),
-         SO = DO.bottom + MO,
-         HO = Math.max(0, DO.left - MO),
-         IO = DO.right + MO;
-       return (0, zO.jsxs)(zO.Fragment, {
-         children: [(0, zO.jsx)("div", {
- ... (31 more removed lines; see GitHub link above)
+         }), (0, Ve.jsx)(Re.m, {
+           className: "NewPlayerDealAddedOk",
+           onClick: Ne,
+           children: Me("general:ok")
```

#### 280. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L7027-L7035` → after: `L14163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R14163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L14163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L14163) · [Before (L7027-L7035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L7027-L7035)

```diff
-       let {
-         target: DO,
-         placement: MO,
-         boxRef: TO,
-         className: kO,
-         spotlight: QO = !0,
-         spotlightMargin: LO = CO,
-         children: gO
-       } = OO;
+       let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
```

#### 281. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L7037-L7141` → after: `L14165-L14168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R14165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L14165-L14168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L14165-L14168) · [Before (L7037-L7141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L7037-L7141)

```diff
-         getArrowProps: EO,
-         getTooltipProps: PO,
-         setTooltipRef: xO,
-         setTriggerRef: XO,
-         update: pO
-       } = (0, uO.d)({
-         placement: MO,
-         trigger: null,
-         visible: !0,
-         interactive: !0,
-         closeOnOutsideClick: !1,
-         offset: [0, LO]
-       });
-       (0, HO.useLayoutEffect)((() => {
-         XO(DO)
-       }), [DO, XO]);
- ... (89 more removed lines; see GitHub link above)
+         userContext: Ne
+       } = (0, xe.d)(), qe = (ee, Ne) => {
+         Pe(), (0, ye.c)(ee, Ne, {
+           newPlayerDeal: !0
```

#### 282. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L7143-L7164` → after: `L14170-L14219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R14170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L14170-L14219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L14170-L14219) · [Before (L7143-L7164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L7143-L7164)

```diff
-       }), (0, aO.g)()) : null
-     }
-   },
-   42244: (OO, DO, MO) => {
-     MO.d(DO, {
-       e: () => IO
-     });
-     var TO = MO(2631),
-       SO = MO(2627),
-       HO = MO(2601);
- 
-     function IO() {
-       var OO, DO;
-       const MO = null === (OO = SO.c.get("shopInfo")) || void 0 === OO || null === (DO = OO[TO.o]) || void 0 === DO ? void 0 : DO.items[TO.q];
-       !MO || MO.hidden ? HO.gameBridge.send("sendChatMessage", {
-         xu: "//export",
- ... (6 more removed lines; see GitHub link above)
+       }, {
+         purchaseUnderWay: te,
+         notice: se,
+         buy: Qe
+       } = (0, Ye.e)(qe), Re = (0, le.usePageBillingEligible)(Ne), Le = (0, Xe.j)(), me = null === Le ? !Re : Le.guest && !Ne.isLoggedIn();
+       return {
+         purchaseUnderWay: te,
+         notice: se,
+         needsLogin: me,
+         buyPack: function(Pe, ye) {
+           (0, He.G)("new_player_deal.buy", (0, de.d)(Pe.arm, ee, ye.pack.packageId)), null === Le ? Qe(function(ee) {
+             return {
+               sku: ee.pack.packageId,
+               tier: ee.tier,
+               amount: ee.pack.gems,
+               bonusPercent: 0,
+ ... (34 more added lines; see GitHub link above)
```

#### 283. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L7167` → after: `L14222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R14222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L14222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L14222) · [Before (L7167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L7167)

```diff
-   38696: (OO, DO, MO) => {
+   39107: (ee, Pe, Ne) => {
```

#### 284. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L7169-L7173` → after: `L14224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R14224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L14224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L14224) · [Before (L7169-L7173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L7169-L7173)

```diff
-       D: () => lO,
-       H: () => dO,
-       L: () => fO,
-       P: () => qO,
-       c: () => kO,
+       d: () => Se,
```

#### 285. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L7175-L7182` → after: `L14226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R14226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L14226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L14226) · [Before (L7175-L7182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L7175-L7182)

```diff
-       g: () => uO,
-       h: () => WO,
-       l: () => RO,
-       p: () => KO,
-       t: () => YO,
-       u: () => iO,
-       w: () => AO,
-       z: () => NO
+       h: () => Ze
```

#### 286. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L7184-L7209` → after: `L14228-L14240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R14228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L14228-L14240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L14228-L14240) · [Before (L7184-L7209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L7184-L7209)

```diff
-     var TO = MO(27);
-     const SO = {
-         codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
-         worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
-       },
-       HO = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
-       IO = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
-       uO = HO.filter((OO => "docsButton" !== OO)),
-       kO = IO.filter((OO => "aiHelperButton" !== OO)),
-       aO = "codeEditorTutorials",
-       QO = {
-         codeBlockIntro: "codeBlockIntroShown",
-         worldCodeIntro: "worldCodeIntroShown"
-       },
-       LO = {
-         welcome: "welcomeComplete",
- ... (10 more removed lines; see GitHub link above)
+     var Me = Ne(64),
+       qe = Ne(449),
+       ye = Ne(4262),
+       Ye = Ne(1623),
+       te = Ne(1974),
+       le = Ne(1874),
+       se = Ne(1535),
+       Qe = Ne(23),
+       xe = Ne(1389),
+       Re = Ne(39109),
+       Le = Ne(39111),
+       me = Ne(39135);
+     const he = ["", "postMatch:potgKill", "postMatch:potgDoubleKill", "postMatch:potgTripleKill", "postMatch:potgQuadKill"];
```

#### 287. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L7211-L7214` → after: `L14242-L14254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R14242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L14242-L14254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L14242-L14254) · [Before (L7211-L7214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L7211-L7214)

```diff
-     function wO() {
-       pO.forEach((OO => {
-         OO()
-       }))
+     function ue(ee, Pe) {
+       const Ne = 0 === ee.kills ? null : Pe(1 === ee.kills && ee.finalKill ? "postMatch:potgFinalKill" : he[Math.min(ee.kills, he.length - 1)]);
+       if (0 === ee.beds) return null !== Ne && void 0 !== Ne ? Ne : "";
+       if (null === Ne) return 1 === ee.beds ? Pe("postMatch:potgBedBreak") : Pe("postMatch:potgBedBreaks", {
+         count: String(ee.beds)
+       });
+       const Me = 1 === ee.beds ? Pe("postMatch:potgBedBreakJoined") : Pe("postMatch:potgBedBreaks", {
+         count: String(ee.beds)
+       });
+       return Pe("postMatch:potgKillsAndBeds", {
+         kills: Ne,
+         beds: Me
+       })
```

#### 288. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L7218-L7229` → after: `L14262-L14279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R14262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L14262-L14279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L14262-L14279) · [Before (L7218-L7229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L7218-L7229)

```diff
-       if (!gO) {
-         const OO = TO.g.getItem(aO);
-         gO = {
-           codeBlockIntroShown: !1,
-           worldCodeIntroShown: !1,
-           welcomeComplete: !1,
-           docsOverviewComplete: !1,
-           aiHelperOverviewComplete: !1,
-           ..."object" === typeof OO && null !== OO ? OO : {}
-         }
-       }
-       return gO
+       const ee = Ze(),
+         Pe = function() {
+           const [ee, Pe] = (0, Me.useState)(de);
+           return (0, Me.useEffect)((() => {
+             const ee = () => {
+               Pe(de)
+             };
+             return Ve.add(ee), ee(), () => {
+               Ve.delete(ee)
+             }
+           }), []), ee
+         }(),
+         Ne = (0, He.j)(),
+         qe = (0, Re.b)(),
+         {
+           isUiHidden: ye
+ ... (2 more added lines; see GitHub link above)
```

#### 289. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L7232-L7237` → after: `L14282-L14305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R14282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L14282-L14305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L14282-L14305) · [Before (L7232-L7237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L7232-L7237)

```diff
-     function ZO(OO) {
-       const DO = CO();
-       DO[OO] || (gO = {
-         ...DO,
-         [OO]: !0
-       }, TO.g.setItem(aO, gO))
+     function Se() {
+       const ee = Fe(),
+         Pe = function() {
+           const {
+             isTouchScreen: ee,
+             menuStack: Pe
+           } = (0, Qe.m)(["isTouchScreen", "menuStack"]);
+           return !ee && (0, xe.g)(Pe) && !(0, xe.j)(Pe, qe.k.SHOP) && !(0, xe.j)(Pe, qe.k.WORLD_CODE)
+         }(),
+         {
+           crosshairGameView: Ne
+         } = (0, Qe.m)(["crosshairGameView"]);
+       return null === ee || !Pe || Ne ? null : (0, Xe.jsx)("div", {
+         className: "MatchReplayMenuRow",
+         children: (0, Xe.jsx)(je, {
+           offer: ee,
+ ... (8 more added lines; see GitHub link above)
```

#### 290. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L7240-L7241` → after: `L14308-L14310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R14308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L14308-L14310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L14308-L14310) · [Before (L7240-L7241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L7240-L7241)

```diff
-     function KO(OO) {
-       return "docsOverview" === OO ? HO : "aiHelperOverview" === OO ? IO : zO ? SO[zO] : []
+     function Ze() {
+       const ee = (0, ye.j)("matchReplay");
+       return null !== ee && (0, Le.e)(ee.key) ? null : ee
```

#### 291. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L7245` → after: `L14314-L14354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R14314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L14314-L14354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L14314-L14354) · [Before (L7245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L7245)

```diff
-       return ("worldCodeButton" !== OO || !CO().worldCodeIntroShown) && !XO.has(OO)
+       let {
+         offer: Pe,
+         close: Ne
+       } = ee;
+       const {
+         t: Me
+       } = (0, se.D)();
+       return (0, Xe.jsxs)(Ye.e, {
+         level: 2,
+         surface: "hud",
+         className: "MatchReplayCard",
+         children: [null !== Pe.play && (0, Xe.jsxs)("div", {
+           className: "MatchReplayCardText",
+           children: [(0, Xe.jsx)("div", {
+             className: "MatchReplayCardTitle SmallTextBold",
+             children: Me("postMatch:playOfTheGame", {
+ ... (25 more added lines; see GitHub link above)
```

#### 292. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L7250-L7251` → after: `L14374-L14385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R14374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L14374-L14385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L14374-L14385) · [Before (L7250-L7251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L7250-L7251)

```diff
-       return (null === (DO = xO) || void 0 === DO ? void 0 : DO.name) === OO ? xO.stepsDone : EO
-     }
+       let {
+         onRenamed: Ne,
+         passEscape: Le = !1,
+         autoFocus: me = !1
+       } = ee;
+       const {
+         t: he
+       } = (0, ye.D)(), {
+         userContext: ue
+       } = (0, le.d)(), [He, Xe] = (0, Me.useState)(null !== (Pe = ue.getPlayerName()) && void 0 !== Pe ? Pe : ""), [de, Ve] = (0, Me.useState)(null), [Fe, Se] = (0, Me.useState)(!1), Ze = (0, Me.useRef)(null), je = (0, Me.useRef)(Ne);
+       je.current = Ne;
+       const Ke = (0, Me.useRef)(!0);
```

#### 293. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L7253-L7259` → after: `L14387-L14449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R14387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L14387-L14449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L14387-L14449) · [Before (L7253-L7259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L7253-L7259)

```diff
-     function AO(OO, DO) {
-       if (! function(OO) {
-           return xO ? xO.name === OO : "welcome" === OO
-         }(OO) || !UO(DO) || sO(OO).has(DO)) return !1;
-       if (xO) return !0;
-       const MO = QO[DO];
-       return MO ? !CO()[MO] || PO.has(DO) : !CO()[LO[OO]]
+       function ze(ee) {
+         ee !== He && ((0, qe.m)(ee) ? (ee = (0, qe.o)(ee), Ve(he("homePage:nameCharacters"))) : Ve(null), Ze.current && (Ze.current.value = ee), Xe(ee))
+       }
+       return (0, Me.useEffect)((() => (Ke.current = !0, () => {
+         Ke.current = !1
+       })), []), (0, Me.useEffect)((() => {
+         var ee;
+         Xe(null !== (ee = ue.getPlayerName()) && void 0 !== ee ? ee : "")
+       }), [ue]), (0, Me.useEffect)((() => {
+         var ee;
+         me && (null === (ee = Ze.current) || void 0 === ee || ee.focus())
+       }), []), (0, Re.jsxs)(Re.Fragment, {
+         children: [(0, Re.jsxs)("div", {
+           className: "EnterAccNameDivWrapper",
+           "data-pad-initial-area": !0,
+           children: [(0, Re.jsxs)("div", {
+ ... (47 more added lines; see GitHub link above)
```

#### 294. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L7263-L7264` → after: `L14466-L14473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R14466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L14466-L14473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L14466-L14473) · [Before (L7263-L7264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L7263-L7264)

```diff
-       var DO;
-       return null !== (DO = KO(OO).find((DO => AO(OO, DO)))) && void 0 !== DO ? DO : null
+       return Array.isArray(ee) ? ee.map((ee => "object" === typeof ee && "style" in ee && ee.style ? {
+         ...ee,
+         style: {
+           ...ee.style,
+           colour: void 0,
+           color: void 0
+         }
+       } : ee)) : ee
```

#### 295. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L7268-L7269` → after: `L14477-L14509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R14477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L14477-L14509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L14477-L14509) · [Before (L7268-L7269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L7268-L7269)

```diff
-       var DO;
-       ZO(LO[OO]), (null === (DO = xO) || void 0 === DO ? void 0 : DO.name) === OO && (xO = null)
+       var Pe, Ne;
+       let {
+         title: qe,
+         buttonText: Re,
+         onClick: Le,
+         analyticsClick: me,
+         touchPressOn: he,
+         compact: ue = !1
+       } = ee;
+       return (0, Qe.jsxs)(Me.e, {
+         level: 2,
+         className: ye()("ShopHyperOffer", {
+           Compact: ue
+         }),
+         "data-pad-focusable": !0,
+         ...(0, Ye.getAnalyticsClickAttributes)(me),
+ ... (17 more added lines; see GitHub link above)
```

#### 296. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L7273-L7277` → after: `L14526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R14526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L14526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L14526) · [Before (L7273-L7277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L7273-L7277)

```diff
-       const DO = (xO ? [xO.name] : ["welcome", "docsOverview"]).find((DO => RO(DO) === OO));
-       if (!DO) return;
-       sO(DO).add(OO);
-       const MO = QO[OO];
-       MO && (ZO(MO), xO || PO.add(OO)), null === RO(DO) && jO(DO), wO()
+       return qe.featureFlags.useLogin && (null !== ee.loggedInInfo || ee.isLoggedIn())
```

#### 297. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L7280-L7285` → after: `L14529-L14550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R14529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L14529-L14550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L14529-L14550) · [Before (L7280-L7285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L7280-L7285)

```diff
-     function yO(OO, DO) {
-       const MO = KO(OO),
-         TO = sO(OO);
-       for (let SO = MO.indexOf(DO) - 1; SO >= 0; SO--)
-         if (TO.has(MO[SO]) && UO(MO[SO])) return MO[SO];
-       return null
+     function xe(ee) {
+       let {
+         className: Pe
+       } = ee;
+       const {
+         t: Ne
+       } = (0, Me.D)(), {
+         userContext: qe
+       } = (0, Ye.d)();
+       return Qe(qe) ? (0, se.jsxs)(te.R, {
+         onClick: () => {
+           (0, ye.f)(qe.whamm)
+         },
+         analyticsClick: {
+           id: "auth.sign_out",
+           value: qe.type
+ ... (6 more added lines; see GitHub link above)
```

#### 298. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L7288-L7289` → after: `L14596-L14611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R14596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L14596-L14611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L14596-L14611) · [Before (L7288-L7289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L7288-L7289)

```diff
-     function iO(OO, DO) {
-       return null !== yO(OO, DO)
+     function he(ee) {
+       let {
+         platform: Pe
+       } = ee;
+       const Ne = "youtube" === Pe;
+       return (0, Le.jsxs)("span", {
+         className: qe()("PlayerProfileSocialLinkIcon", {
+           PlayerProfileSocialLinkIconYoutube: Ne
+         }),
+         children: [Ne && (0, Le.jsx)(xe.c, {
+           variant: "white"
+         }), !Ne && (0, Le.jsx)(te.b, {
+           name: me[Pe].icon,
+           kit: "brands"
+         })]
+       })
```

#### 299. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L7292-L7294` → after: `L14614-L14732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R14614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L14614-L14732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L14614-L14732) · [Before (L7292-L7294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L7292-L7294)

```diff
-     function YO(OO, DO) {
-       const MO = yO(OO, DO);
-       MO && (sO(OO).delete(MO), wO())
+     function ue(ee) {
+       let {
+         platform: Pe,
+         link: Ne,
+         editable: Me,
+         userContext: qe,
+         onLinksUpdated: xe
+       } = ee;
+       const {
+         t: ue
+       } = (0, Ye.D)(), He = me[Pe];
+       if (!Ne && !Me) return null;
+ 
+       function Xe() {
+         var ee;
+         if (!qe || !xe) return;
+ ... (103 more added lines; see GitHub link above)
```

#### 300. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L7298-L7301` → after: `L14736-L14757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R14736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L14736-L14757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L14736-L14757) · [Before (L7298-L7301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L7298-L7301)

```diff
-       jO(OO), "welcome" === OO && KO("welcome").forEach((OO => {
-         const DO = QO[OO];
-         DO && ZO(DO)
-       })), wO()
+       let {
+         socialLinks: Pe,
+         editable: Ne = !1,
+         userContext: Me,
+         onLinksUpdated: qe
+       } = ee;
+       if (!Ne && 0 === Pe.length) return null;
+       const Ye = new Map(Pe.map((ee => [ee.platform, ee]))),
+         te = Ne ? ye.s : Pe.map((ee => ee.platform));
+       return (0, Le.jsx)("div", {
+         className: "PlayerProfileSocialLinks",
+         children: (0, Le.jsx)("div", {
+           className: "PlayerProfileSocialLinksList",
+           children: te.map((ee => (0, Le.jsx)(ue, {
+             platform: ee,
+             link: Ye.get(ee),
+ ... (6 more added lines; see GitHub link above)
```

#### 301. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L7305-L7308` → after: `L14767-L14776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R14767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L14767-L14776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L14767-L14776) · [Before (L7305-L7308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L7305-L7308)

```diff
-       xO = {
-         name: OO,
-         stepsDone: new Set
-       }, wO()
+       let {
+         title: Pe
+       } = ee;
+       return (0, Me.jsx)("h2", {
+         className: "StoreSectionDivider",
+         children: (0, Me.jsx)("span", {
+           className: "StoreSectionDividerTitle",
+           children: Pe
+         })
+       })
```

#### 302. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L7312` → after: `L14788-L14789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R14788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L14788-L14789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L14788-L14789) · [Before (L7312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L7312)

```diff
-       (xO || 0 !== EO.size || 0 !== PO.size) && (xO = null, EO.clear(), PO.clear(), wO())
+       let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "landingPage" === Me.d.get("gameState");
+       (0, qe.m)(), ee && (0, ye.d)()
```

#### 303. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L7315-L7317` → after: `L14800-L14814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R14800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L14800-L14814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L14800-L14814) · [Before (L7315-L7317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L7315-L7317)

```diff
-     function lO(OO, DO) {
-       const MO = DO ? OO : zO === OO ? null : zO;
-       MO !== zO && (zO = MO, wO())
+     function Ye(ee) {
+       let {
+         owned: Pe,
+         total: Ne
+       } = ee;
+       return Ne <= 1 ? null : (0, ye.jsx)("span", {
+         className: "TierPips",
+         children: Array.from({
+           length: Ne
+         }, ((ee, Ne) => (0, ye.jsx)("span", {
+           className: qe()("TierPip", {
+             Filled: Ne < Pe
+           })
+         }, Ne)))
+       })
```

#### 304. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L7321-L7327` → after: `L14824-L14830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R14824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L14824-L14830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L14824-L14830) · [Before (L7321-L7327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L7321-L7327)

```diff
-       XO.has(OO) === DO && (DO ? XO.delete(OO) : XO.add(OO), wO())
-     }
- 
-     function qO(OO) {
-       return pO.add(OO), () => {
-         pO.delete(OO)
-       }
+       (0, Me.useLayoutEffect)((() => {
+         if (!Pe) return;
+         const Ne = document.documentElement.classList;
+         return Ne.add(ee), () => {
+           Ne.remove(ee)
+         }
+       }), [ee, Pe])
```

#### 305. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L7330` → after: `L14833-L14839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R14833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L14833-L14839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L14833-L14839) · [Before (L7330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L7330)

```diff
-   41313: (OO, DO, MO) => {
+   38957: (ee, Pe, Ne) => {
+     Ne.d(Pe, {
+       e: () => Me
+     });
+     const Me = (0, Ne(1906).e)((ee => ee.PadLobbyShortcuts))
+   },
+   38947: (ee, Pe, Ne) => {
```

#### 306. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L7332` → after: `L14841-L14843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R14841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L14841-L14843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L14841-L14843) · [Before (L7332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L7332)

```diff
-       B: () => QO,
+       A: () => Re,
+       C: () => le,
+       D: () => Qe,
```

#### 307. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L7334-L7339` → after: `L14845-L14846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R14845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L14845-L14846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L14845-L14846) · [Before (L7334-L7339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L7334-L7339)

```diff
-       G: () => wO,
-       K: () => XO,
-       O: () => pO,
-       S: () => ZO,
-       b: () => SO,
-       f: () => EO,
+       e: () => ye,
+       i: () => qe,
```

#### 308. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L7342-L7343` → after: `L14851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R14851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L14851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L14851) · [Before (L7342-L7343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L7342-L7343)

```diff
-       o: () => CO,
-       r: () => gO,
+       q: () => he,
```

#### 309. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L7345-L7363` → after: `L14853-L14869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R14853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L14853-L14869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L14853-L14869) · [Before (L7345-L7363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L7345-L7363)

```diff
-       y: () => HO
-     });
-     var TO = MO(2555);
-     const SO = [{
-       numLines: 7,
-       charsPerLine: 16,
-       uiFontSize: 3.3,
-       ingameFontSize: 25
-     }, {
-       numLines: 5,
-       charsPerLine: 11,
-       uiFontSize: 4.6,
-       ingameFontSize: 36
-     }, {
-       numLines: 3,
-       charsPerLine: 7,
- ... (3 more removed lines; see GitHub link above)
+       v: () => de,
+       w: () => Le
+     });
+     var Me = Ne(459);
+     const qe = "bedwarsHud:",
+       ye = ["Coal", "Iron Bar", "Diamond", "Moonstone"];
+ 
+     function Ye(ee) {
+       if ("" !== ee) return {
+         "--team": (0, Me.V)(ee),
+         "--teamText": (0, Me.W)(ee)
+       }
+     }
+ 
+     function te(ee) {
+       return `${(0,Me.R)(ee)} Bed`
+ ... (1 more added lines; see GitHub link above)
```

#### 310. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L7366` → after: `L14872-L14873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R14872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L14872-L14873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L14872-L14873) · [Before (L7366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L7366)

```diff
-       return (0, TO.p)(OO.toWellFormed().replace(/\uFFFD+/g, "\ufffd"))
+       const Pe = /^_?(\w+) Bed$/.exec(ee);
+       return Pe ? (0, Me.F)(Pe[1]) : null
```

#### 311. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L7370-L7374` → after: `L14877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R14877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L14877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L14877) · [Before (L7370-L7374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L7370-L7374)

```diff
-       const {
-         numLines: MO,
-         charsPerLine: TO
-       } = SO[DO];
-       return UO(OO, MO, TO, !1)
+       return ee(`${qe}team_${Pe}`)
```

#### 312. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L7381-L7384` → after: `L14881-L14887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R14881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L14881-L14887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L14881-L14887) · [Before (L7381-L7384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L7381-L7384)

```diff
-       return {
-         width: Math.min(OO, aO) - 2 * kO,
-         height: Math.min(DO, aO) - 2 * kO
-       }
+       return [...ee.filter((ee => {
+         let [Ne] = ee;
+         return Ne === Pe
+       })), ...ee.filter((ee => {
+         let [Ne] = ee;
+         return Ne !== Pe
+       }))]
```

#### 313. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L7387-L7396` → after: `L14890-L14891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R14890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L14890-L14891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L14890-L14891) · [Before (L7387-L7396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L7387-L7396)

```diff
-     function LO(OO, DO, MO) {
-       const TO = QO(OO, DO),
-         {
-           numLines: HO,
-           charsPerLine: IO
-         } = SO[MO];
-       return {
-         numLines: Math.max(1, Math.floor(HO / uO * TO.height)),
-         charsPerLine: Math.max(1, Math.floor(IO * TO.width))
-       }
+     function xe(ee, Pe) {
+       return ee(`${qe}phase_${Pe}`)
```

#### 314. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L7399-L7404` → after: `L14894-L14911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R14894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L14894-L14911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L14894-L14911) · [Before (L7399-L7404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L7399-L7404)

```diff
-     function gO(OO, DO, MO, TO) {
-       const {
-         numLines: SO,
-         charsPerLine: HO
-       } = LO(MO, TO, DO);
-       return UO(OO, SO, HO, !1)
+     function Re(ee) {
+       switch (ee) {
+         case "moonstone2":
+         case "moonstone3":
+           return "Moonstone";
+         case "diamond2":
+         case "diamond3":
+           return "Diamond";
+         case "centreGensRare":
+           return "Rare Lucky Block";
+         case "outerGensSuper":
+           return "Super Lucky Block";
+         case "bedsGone":
+           return "Red Bed";
+         case "unfortifyBeds":
+         case "slowerRespawns":
+ ... (2 more added lines; see GitHub link above)
```

#### 315. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L7416` → after: `L14915-L14922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R14915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L14915-L14922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L14915-L14922) · [Before (L7416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L7416)

```diff
-       return OO.slice(0, EO)
+       return "slowerRespawns" === ee ? "hourglass" : "shield-halved"
+     }
+     const me = new Set(["armour", "damage", "generator", "fortune", "bedTrap"]);
+ 
+     function he(ee, Pe, Ne) {
+       return me.has(Pe) ? ee(`${qe}upgrade_${Pe}`, {
+         level: (0, Me.H)(Ne)
+       }) : ee("alarm" === Pe && Ne >= 2 ? `${qe}upgrade_recallAlarm` : `${qe}upgrade_${Pe}`)
```

#### 316. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L7423-L7424` → after: `L14926-L14933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R14926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L14926-L14933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L14926-L14933) · [Before (L7423-L7424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L7423-L7424)

```diff
-       const DO = Math.max(0, pO - OO);
-       return Math.min(xO, DO)
+       return ee.chest ? null : ye.map((Pe => {
+         let Ne = 0;
+         for (const qe of ee.player) {
+           var Me;
+           if ((null === qe || void 0 === qe ? void 0 : qe.name) === Pe) Ne += null !== (Me = qe.amount) && void 0 !== Me ? Me : 1
+         }
+         return Ne
+       })).join(",")
```

#### 317. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L7427-L7428` → after: `L14936-L14937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R14936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L14936-L14937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L14936-L14937) · [Before (L7427-L7428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L7427-L7428)

```diff
-     function CO(OO, DO) {
-       return OO.slice(0, wO(DO))
+     function He(ee) {
+       return ee.split(",").map(Number)
```

#### 318. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L7449-L7453` → after: `L14941-L14948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R14941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L14941-L14948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L14941-L14948) · [Before (L7449-L7453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L7449-L7453)

```diff
-       const {
-         numLines: MO,
-         charsPerLine: TO
-       } = ZO[DO];
-       return UO(OO, MO, TO, !1)
+       const Ne = null === Pe ? void 0 : He(Pe);
+       return Object.fromEntries(ye.map(((Pe, Me) => {
+         var qe;
+         const ye = ee[Pe],
+           Ye = null !== (qe = null === ye || void 0 === ye ? void 0 : ye.amount) && void 0 !== qe ? qe : 0,
+           te = null === ye || void 0 === ye ? void 0 : ye.inventoryAmount;
+         return [Pe, Ne && void 0 !== te ? Math.max(0, Ye + Ne[Me] - te) : Ye]
+       })))
```

#### 319. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L7456-L7464` → after: `L14951-L14956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R14951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L14951-L14956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L14951-L14956) · [Before (L7456-L7464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L7456-L7464)

```diff
-     function UO(OO, DO, MO, TO, SO) {
-       (SO || TO) && (OO = OO.slice(0, null !== SO && void 0 !== SO ? SO : DO * MO));
-       const HO = OO.split("\n");
-       if (HO.length > DO && HO.splice(DO, HO.length - DO), !TO)
-         for (let IO = 0; IO < HO.length; IO++) {
-           const OO = HO[IO];
-           OO.length > MO && (HO[IO] = OO.substring(0, MO), HO.length < DO && HO.splice(IO + 1, 0, OO.substring(MO)))
-         }
-       return HO.join("\n")
+     function de(ee, Pe) {
+       const Ne = He(Pe);
+       return ye.every(((Pe, Me) => {
+         var qe;
+         return (null === (qe = ee[Pe]) || void 0 === qe ? void 0 : qe.inventoryAmount) === Ne[Me]
+       }))
```

#### 320. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L7467` → after: `L14959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R14959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L14959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L14959) · [Before (L7467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L7467)

```diff
-   42317: (OO, DO, MO) => {
+   38815: (ee, Pe, Ne) => {
```

#### 321. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L7469-L7473` → after: `L14961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R14961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L14961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L14961) · [Before (L7469-L7473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L7469-L7473)

```diff
-       return null === OO || null === DO ? OO === DO : OO[0] === DO[0] && OO[1] === DO[1] && OO[2] === DO[2]
-     }
- 
-     function SO(OO) {
-       return [OO[0] + .5, OO[1] + .5, OO[2] + .5]
+       return ee && !Pe
```

#### 322. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L7476-L7477` → after: `L14964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R14964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L14964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L14964) · [Before (L7476-L7477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L7476-L7477)

```diff
-       c: () => SO,
-       e: () => TO
+       d: () => Me
```

#### 323. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L7480` → after: `L14967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R14967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L14967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L14967) · [Before (L7480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L7480)

```diff
-   42248: (OO, DO, MO) => {
+   38740: (ee, Pe, Ne) => {
```

#### 324. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L7483` → after: `L14970-L14972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R14970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L14970-L14972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L14970-L14972) · [Before (L7483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L7483)

```diff
-       e: () => uO
+       g: () => se,
+       j: () => he,
+       m: () => me
```

#### 325. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L7486-L7567` → after: `L14980-L14984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R14980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L14980-L14984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L14980-L14984) · [Before (L7486-L7567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L7486-L7567)

```diff
-         files: {
-           "debugLog.ts": "export function debugLog(message: string): void {\n\tconsole.log(`[debug] ${message}`)\n}\n",
-           "index.ts": 'import type { PlayerId } from "@bloxd"\nimport { debugLog } from "./debugLog"\n\nonPlayerJoin = (player: PlayerId) => {\n\tapi.log(`Player ${player} joined - Love from Debug Plugin!`)\n}\n\nexport { debugLog }\n'
-         },
-         dependencies: [],
-         bundledSource: 'var __defProp = Object.defineProperty;\nvar __getOwnPropDesc = Object.getOwnPropertyDescriptor;\nvar __getOwnPropNames = Object.getOwnPropertyNames;\nvar __hasOwnProp = Object.prototype.hasOwnProperty;\nvar __export = (target, all) => {\n  for (var name in … [truncated]
-         types: "declare function debugLog(message: string): void;\n\nexport { debugLog };\n"
-       },
-       SO = {
-         files: {
-           "index.ts": 'import type { CustomTextStyling, DialogueText, PlayerId, SpeechVoice } from "@bloxd"\nimport { clearTimeout, setTimeout, TimeoutId } from "@plugins/helpers"\n\n/** Long enough to read most lines once they have appeared. */\nconst DEFAULT_DURATION_MS = 6000\ … [truncated]
-         },
-         dependencies: ["helpers"],
-         bundledSource: 'var __defProp = Object.defineProperty;\nvar __getOwnPropDesc = Object.getOwnPropertyDescriptor;\nvar __getOwnPropNames = Object.getOwnPropertyNames;\nvar __hasOwnProp = Object.prototype.hasOwnProperty;\nvar __export = (target, all) => {\n  for (var name in … [truncated]
-         types: "import { CustomTextStyling, SpeechVoice, PlayerId, DialogueText } from '@bloxd';\n\ntype DialogueOpts = {\n    /** Shown above the line, such as a name. */\n    speakerName?: string | CustomTextStyling;\n    /** A preset such as \"regular\" or \"gruff\", or every  … [truncated]
-       },
- ... (66 more removed lines; see GitHub link above)
+       offline: "homePage:onboardingNameNoAccount",
+       outdated: "general:updatedReloading",
+       busy: "homePage:changeNameTooFast",
+       server: "homePage:changeNameFailed"
+     };
```

#### 326. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L7570-L7582` → after: `L14987-L15049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R14987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L14987-L15049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L14987-L15049) · [Before (L7570-L7582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L7570-L7582)

```diff
-       const DO = [],
-         MO = new Set,
-         TO = OO => {
-           if (MO.has(OO)) return;
-           const SO = uO[OO];
-           if (SO) {
-             MO.add(OO);
-             for (const OO of SO.dependencies) TO(OO);
-             DO.push(OO)
-           }
-         };
-       for (const SO of OO) TO(SO);
-       return DO
+       return le[ee]
+     }
+ 
+     function Qe(ee) {
+       return (0, te.d)(ee) ? "outdated" : ee instanceof Me.b ? 429 === ee.httpCode ? "busy" : "server" : "offline"
+     }
+ 
+     function xe(ee, Pe, Ne) {
+       return (0, Ye.postJsonWithMetricsCookiesAndJsonResponse)(`${ye.clientSideServerUrls.indexUrl}${Pe}`, Ne, {
+         retries: 3
+       }, ee.getMetricsCookies()).catch((ee => (console.error("Bad response from the server when trying to change name:", Pe, ee), {
+         outcome: "failed",
+         failure: Qe(ee)
+       })))
+     }
+ 
+ ... (47 more added lines; see GitHub link above)
```

#### 327. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L7585` → after: `L15052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R15052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L15052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L15052) · [Before (L7585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L7585)

```diff
-   42254: (OO, DO, MO) => {
+   38832: (ee, Pe, Ne) => {
```

#### 328. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L7587` → after: `L15054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R15054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L15054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L15054) · [Before (L7587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L7587)

```diff
-       d: () => kO,
+       e: () => te,
```

#### 329. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L7589-L7595` → after: `L15056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R15056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L15056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L15056) · [Before (L7589-L7595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L7589-L7595)

```diff
-       i: () => IO,
-       k: () => HO,
-       m: () => aO,
-       o: () => QO,
-       r: () => EO,
-       t: () => zO,
-       w: () => gO
+       g: () => Ye
```

#### 330. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L7597-L7598` → after: `L15058-L15059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R15058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L15058-L15059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L15058-L15059) · [Before (L7597-L7598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L7597-L7598)

```diff
-     var TO = MO(706);
-     const SO = ["quickjs", "ses"];
+     var Me = Ne(38650);
+     let qe = null;
```

#### 331. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L7601` → after: `L15062-L15064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R15062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L15062-L15064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L15062-L15064) · [Before (L7601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L7601)

```diff
-       return SO.includes(OO)
+       qe = null === ee ? null : {
+         ...ee
+       }
```

#### 332. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L7605` → after: `L15068-L15071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R15068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L15068-L15071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L15068-L15071) · [Before (L7605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L7605)

```diff
-       return OO === TO.d || OO === TO.h
+       return null === qe ? ee : {
+         horizontal: Math.min(ee.horizontal, qe.horizontal),
+         vertical: Math.min(ee.vertical, qe.vertical)
+       }
```

#### 333. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L7608-L7609` → after: `L15074-L15091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R15074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L15074-L15091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L15074-L15091) · [Before (L7608-L7609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L7608-L7609)

```diff
-     function uO(OO, DO) {
-       return OO === TO.d && DO === TO.h || OO === TO.h && DO === TO.d
+     function te(ee) {
+       const [Pe, Ne] = (0, Me.c)(ee);
+       return null === qe ? [Pe, Ne] : [Math.max(ee[0], Math.min(Pe, qe.horizontal)), Math.max(ee[1], Math.min(Ne, qe.vertical))]
+     }
+   },
+   38824: (ee, Pe, Ne) => {
+     Ne.d(Pe, {
+       b: () => te,
+       d: () => le
+     });
+     var Me = Ne(23);
+     const qe = 24,
+       ye = "farNametags",
+       Ye = 1e5;
+ 
+     function te() {
+ ... (2 more added lines; see GitHub link above)
```

#### 334. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L7612-L7615` → after: `L15094-L15100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R15094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L15094-L15100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L15094-L15100) · [Before (L7612-L7615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L7612-L7615)

```diff
-     function kO(OO) {
-       const DO = TO.h in OO,
-         MO = TO.d in OO;
-       return DO && MO ? null : DO ? TO.h : MO ? TO.d : null
+     function le() {
+       var ee;
+       return null !== (ee = function() {
+         const ee = new URLSearchParams(window.location.search).get(ye),
+           Pe = null === ee || "" === ee ? NaN : Number(ee);
+         return Number.isFinite(Pe) && Pe >= 0 ? Math.min(Pe, Ye) : null
+       }()) && void 0 !== ee ? ee : te() ? 0 : qe
```

#### 335. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L7618-L7620` → after: `L15115-L15125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R15115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L15115-L15125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L15115-L15125) · [Before (L7618-L7620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L7618-L7620)

```diff
-     function aO(OO, DO, MO) {
-       const TO = `${DO}/`;
-       return OO.filter((OO => OO.startsWith(TO))).map((OO => [OO, `${MO}/${OO.slice(TO.length)}`]))
+     function le() {
+       let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : te;
+       if (Ye.d) return;
+       const Pe = (0, qe.pageOperatingSystem)();
+       if ("android" !== Pe && "windows" !== Pe) return;
+       if ("windows" === Pe) {
+         if ((0, Ye.b)("webgl_default")) return;
+         return ee => "qualcomm" === (0, qe.normaliseGpuVendor)((0, ye.d)(ee).vendor)
+       }
+       const Ne = (0, Me.s)();
+       return null !== Ne && ee.has(Ne) ? ee => (0, Me.o)((0, ye.d)(ee).vendor, Ne) : void 0
```

#### 336. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L7624-L7626` → after: `L15129-L15143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R15129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L15129-L15143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L15129-L15143) · [Before (L7624-L7626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L7624-L7626)

```diff
-       let MO = 0;
-       for (const [TO, SO] of Object.entries(OO)) TO !== DO && (MO += SO.length);
-       return MO
+       return "override" === ee ? () => !0 : Pe()
+     }
+     async function Qe() {
+       try {
+         const ee = le(),
+           Pe = navigator.gpu;
+         if (void 0 === ee || void 0 === Pe) return !1;
+         const Ne = await (0, ye.n)(Pe, {
+           seed: !1,
+           compatibility: ee
+         });
+         return "string" !== typeof Ne && Ne.compatibility && !(0, ye.j)(Ne.adapter)
+       } catch (ee) {
+         return console.error("WebGPU compatibility-mode adapter request failed.", ee), !1
+       }
```

#### 337. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L7628` → after: `L15145-L15331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R15145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L15145-L15331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L15145-L15331) · [Before (L7628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L7628)

```diff
-     const LO = "@plugins/";
+   },
+   38953: (ee, Pe, Ne) => {
+     Ne.d(Pe, {
+       b: () => qe,
+       e: () => Ye
+     });
+     const Me = [{
+       threshold: 10n ** 180n,
+       suffix: "NoQig"
+     }, {
+       threshold: 10n ** 177n,
+       suffix: "OcQig"
+     }, {
+       threshold: 10n ** 174n,
+       suffix: "SpQig"
+     }, {
+ ... (171 more added lines; see GitHub link above)
```

#### 338. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L7631` → after: `L15334-L15360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R15334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L15334-L15360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L15334-L15360) · [Before (L7631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L7631)

```diff
-       return `${LO}${OO}`
+       let Pe, Ne = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
+       if ("number" === typeof ee) {
+         if (!Number.isFinite(ee)) return "0";
+         if (Math.abs(ee) < 100) {
+           const Pe = ee < 0 ? "-" : "",
+             Ne = Math.abs(ee);
+           return Ne >= 10 ? `${Pe}${Ne.toFixed(1).replace(/\.0$/,"")}` : `${Pe}${Ne.toFixed(2).replace(/\.?0+$/,"")}`
+         }
+         Pe = BigInt(Math.floor(ee))
+       } else Pe = ee;
+       const qe = Pe < 0n ? -Pe : Pe,
+         ye = Pe < 0n ? "-" : "",
+         Ye = qe.toString();
+       if (Ye.length <= Ne) return `${ye}${Ye}`;
+       const te = 3 * Math.floor((Ye.length - 1) / 3);
+       if (te < 3) return `${ye}${Ye}`;
+ ... (11 more added lines; see GitHub link above)
```

#### 339. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L7634-L7635` → after: `L15378-L15391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R15378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L15378-L15391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L15378-L15391) · [Before (L7634-L7635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L7634-L7635)

```diff
-     function zO(OO, DO) {
-       return `/node_modules/@plugins/${OO}/${DO}`
+     function Ye(ee) {
+       const Pe = Math.abs(ee),
+         Ne = ee < 0 ? "-" : "";
+       for (const {
+           threshold: Me,
+           suffix: qe
+         }
+         of ye)
+         if (Pe >= Me) {
+           const ee = Pe / Me;
+           if (ee >= 1e3) return `${Ne}${Pe.toExponential(2).replace("e+","e")}`;
+           let ye;
+           return ye = ee >= 100 ? Math.floor(ee).toString() : ee >= 10 ? ee.toFixed(1).replace(/\.0$/, "") : ee.toFixed(2).replace(/\.?0+$/, ""), `${Ne}${ye}${qe}`
+         } return `${Ne}${Pe}`
```

#### 340. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L7639-L7643` → after: `L15401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R15401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L15401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L15401) · [Before (L7639-L7643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L7639-L7643)

```diff
-       if (!OO.startsWith(LO)) return null;
-       const DO = OO.slice(LO.length);
-       return function(OO) {
-         return /^[a-zA-Z][a-zA-Z0-9_-]*$/.test(OO)
-       }(DO) ? DO : null
+       return [Math.max(Me.d.maxChunkHorizAddDistance, ee[0]), Math.max(Me.d.maxChunkVertAddDistance, ee[1])]
```

#### 341. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L7646` → after: `L15404-L15410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R15404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L15404-L15410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L15404-L15410) · [Before (L7646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L7646)

```diff
-   42257: (OO, DO, MO) => {
+   39051: (ee, Pe, Ne) => {
+     Ne.d(Pe, {
+       c: () => Me
+     });
+     const Me = 10
+   },
+   38665: (ee, Pe, Ne) => {
```

#### 342. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L7650-L7652` → after: `L15414-L15416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R15414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L15414-L15416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L15414-L15416) · [Before (L7650-L7652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L7650-L7652)

```diff
-       i: () => IO,
-       l: () => kO,
-       o: () => HO
+       f: () => te,
+       j: () => ye,
+       k: () => Ye
```

#### 343. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L7654-L7661` → after: `L15418-L15442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R15418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L15418-L15442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L15418-L15442) · [Before (L7654-L7661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L7654-L7661)

```diff
-     var TO = MO(4232);
-     const SO = 5,
-       HO = "[SCHEMATIC]",
-       IO = 1024e4;
- 
-     function uO(OO) {
-       return OO.endsWith(".bloxdschem") && (0, TO.v)(OO.slice(0, -11) + ".ts") && OO.length <= 64
-     }
+     const Me = 4194304,
+       qe = 16777216,
+       ye = 25,
+       Ye = 4096,
+       te = 8192
+   },
+   38656: (ee, Pe, Ne) => {
+     Ne.d(Pe, {
+       c: () => ye,
+       d: () => le,
+       g: () => qe,
+       k: () => te,
+       m: () => Ye,
+       o: () => Qe,
+       r: () => se,
+       v: () => xe
+ ... (9 more added lines; see GitHub link above)
```

#### 344. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L7664` → after: `L15445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R15445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L15445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L15445) · [Before (L7664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L7664)

```diff
-       return Object.fromEntries(Object.keys(OO).map((OO => [OO, HO])))
+       return Math.ceil(ee / 16384 * 1e3)
```

#### 345. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L7667` → after: `L15448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R15448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L15448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/266.js#L15448) · [Before (L7667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/266.js#L7667)

```diff
-   41912: () => {}
+   39039: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/267.js` (kq0h7.48001e13 → wnn0nb.b9159c50)

- **File**: `bundles/preprod.bloxd.io/chunks/js/267.js` (26 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/267.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/267.js#L4)

```diff
-   38433: (OO, DO, MO) => {
+   38373: (ee, Pe, Ne) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L9-L10` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/267.js#L9-L10) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/267.js#L9-L10)

```diff
-     var TO = MO(173),
-       SO = MO(383);
+     var Me = Ne(193),
+       qe = Ne(449);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L79` → after: `L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/267.js#L79) · [Before (L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/267.js#L79)

```diff
-           menu: SO.s.COSMETIC_SHOP
+           menu: qe.k.COSMETIC_SHOP
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L86` → after: `L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/267.js#L86) · [Before (L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/267.js#L86)

```diff
-             menu: SO.s.COSMETIC_SHOP
+             menu: qe.k.COSMETIC_SHOP
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L175` → after: `L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/267.js#L175) · [Before (L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/267.js#L175)

```diff
-           menu: SO.s.COSMETIC_SHOP
+           menu: qe.k.COSMETIC_SHOP
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L182` → after: `L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/267.js#L182) · [Before (L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/267.js#L182)

```diff
-             menu: SO.s.COSMETIC_SHOP
+             menu: qe.k.COSMETIC_SHOP
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L249` → after: `L249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/267.js#L249) · [Before (L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/267.js#L249)

```diff
-         date: TO.h,
+         date: Me.d,
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L330` → after: `L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/267.js#L330) · [Before (L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/267.js#L330)

```diff
-         date: TO.e,
+         date: Me.c,
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L356` → after: `L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/267.js#L356) · [Before (L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/267.js#L356)

```diff
-             menu: SO.s.SOCIAL
+             menu: qe.k.SOCIAL
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L1024` → after: `L1024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR1024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L1024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/267.js#L1024) · [Before (L1024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/267.js#L1024)

```diff
-             menu: SO.s.COSMETIC_SHOP
+             menu: qe.k.COSMETIC_SHOP
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L1038` → after: `L1038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR1038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L1038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/267.js#L1038) · [Before (L1038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/267.js#L1038)

```diff
-             menu: SO.s.COSMETIC_SHOP
+             menu: qe.k.COSMETIC_SHOP
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L1114` → after: `L1114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR1114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L1114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/267.js#L1114) · [Before (L1114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/267.js#L1114)

```diff
-             menu: SO.s.COSMETIC_SHOP
+             menu: qe.k.COSMETIC_SHOP
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L1294` → after: `L1294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR1294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L1294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/267.js#L1294) · [Before (L1294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/267.js#L1294)

```diff
-             menu: SO.s.COSMETIC_SHOP
+             menu: qe.k.COSMETIC_SHOP
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L1586` → after: `L1586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR1586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L1586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/267.js#L1586) · [Before (L1586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/267.js#L1586)

```diff
-         description: `1v1 Fights (previously known as Ranked PvP) has been updated!\n\t${HO}\u2022\tRANKS! What rank will you be?\n\t${HO}\u2022\tNew Mode: Build Fight! Use spikes and nets to win in a whole different way!\n\t${HO}\u2022\tDuels has become Sword Fight! How much can … [truncated]
+         description: `1v1 Fights (previously known as Ranked PvP) has been updated!\n\t${ye}\u2022\tRANKS! What rank will you be?\n\t${ye}\u2022\tNew Mode: Build Fight! Use spikes and nets to win in a whole different way!\n\t${ye}\u2022\tDuels has become Sword Fight! How much can … [truncated]
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L1614` → after: `L1614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR1614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L1614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/267.js#L1614) · [Before (L1614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/267.js#L1614)

```diff
-         description: `Ranked PvP is here!\n\t${HO}\u2022\tPlay 1v1 Duels or 2v2 Bridge to test your skills!\n\t${HO}\u2022\tPlay your placement games to get an MMR value!\n\t${HO}\u2022\tCan you get a higher MMR than Arthur? (he's cracked)`,
+         description: `Ranked PvP is here!\n\t${ye}\u2022\tPlay 1v1 Duels or 2v2 Bridge to test your skills!\n\t${ye}\u2022\tPlay your placement games to get an MMR value!\n\t${ye}\u2022\tCan you get a higher MMR than Arthur? (he's cracked)`,
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L1710` → after: `L1710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR1710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L1710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/267.js#L1710) · [Before (L1710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/267.js#L1710)

```diff
-         description: `Bunch of new stuff for One Block for you!\n\t\u2022\tCross-Lobby Islands!\n\t${HO}\u2022\tYou can now migrate your island to any lobby you want!\n\t${HO}\u2022\tYou can also freely switch between your different islands at any time.\n\t${HO}\u2022\tUse the Is … [truncated]
+         description: `Bunch of new stuff for One Block for you!\n\t\u2022\tCross-Lobby Islands!\n\t${ye}\u2022\tYou can now migrate your island to any lobby you want!\n\t${ye}\u2022\tYou can also freely switch between your different islands at any time.\n\t${ye}\u2022\tUse the Is … [truncated]
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L1942` → after: `L1942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR1942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L1942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/267.js#L1942) · [Before (L1942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/267.js#L1942)

```diff
-             menu: SO.s.CUSTOMISATION
+             menu: qe.k.CUSTOMISATION
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L1962` → after: `L1962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR1962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L1962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/267.js#L1962) · [Before (L1962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/267.js#L1962)

```diff
-             menu: SO.s.CUSTOMISATION
+             menu: qe.k.CUSTOMISATION
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L2185-L2186` → after: `L2185-L2187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR2185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L2185-L2187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/267.js#L2185-L2187) · [Before (L2185-L2186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/267.js#L2185-L2186)

```diff
-           type: "openUrl",
-           url: "https://apps.apple.com/gb/app/bloxd-io/id6720761703"
+           type: "openAppStore",
+           store: "appStore",
+           placement: "update_log"
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L2193-L2194` → after: `L2194-L2196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR2194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L2194-L2196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/267.js#L2194-L2196) · [Before (L2193-L2194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/267.js#L2193-L2194)

```diff
-             type: "openUrl",
-             url: "https://apps.apple.com/gb/app/bloxd-io/id6720761703"
+             type: "openAppStore",
+             store: "appStore",
+             placement: "update_log"
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L2249` → after: `L2251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR2251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L2251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/267.js#L2251) · [Before (L2249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/267.js#L2249)

```diff
-         image: "AndroidAppQRCode.jpg",
+         image: "AndroidAppQRCodeUpdateLog.jpg",
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L2251-L2252` → after: `L2253-L2255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR2253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L2253-L2255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/267.js#L2253-L2255) · [Before (L2251-L2252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/267.js#L2251-L2252)

```diff
-           type: "openUrl",
-           url: "https://play.google.com/store/apps/details?id=io.bloxd.play"
+           type: "openAppStore",
+           store: "googlePlay",
+           placement: "update_log"
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L2259-L2260` → after: `L2262-L2264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR2262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L2262-L2264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/267.js#L2262-L2264) · [Before (L2259-L2260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/267.js#L2259-L2260)

```diff
-             type: "openUrl",
-             url: "https://play.google.com/store/apps/details?id=io.bloxd.play"
+             type: "openAppStore",
+             store: "googlePlay",
+             placement: "update_log"
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L2297` → after: `L2301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR2301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L2301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/267.js#L2301) · [Before (L2297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/267.js#L2297)

```diff
-         image: "AndroidAppQRCode.jpg",
+         image: "AndroidAppQRCodeUpdateLog.jpg",
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L2299-L2300` → after: `L2303-L2305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR2303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L2303-L2305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/267.js#L2303-L2305) · [Before (L2299-L2300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/267.js#L2299-L2300)

```diff
-           type: "openUrl",
-           url: "https://play.google.com/store/apps/details?id=io.bloxd.play"
+           type: "openAppStore",
+           store: "googlePlay",
+           placement: "update_log"
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L2307-L2308` → after: `L2312-L2314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR2312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L2312-L2314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/267.js#L2312-L2314) · [Before (L2307-L2308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/267.js#L2307-L2308)

```diff
-             type: "openUrl",
-             url: "https://play.google.com/store/apps/details?id=io.bloxd.play"
+             type: "openAppStore",
+             store: "googlePlay",
+             placement: "update_log"
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/268.js` (kq0h7.48001e13 → wnn0nb.b9159c50)

- **File**: `bundles/preprod.bloxd.io/chunks/js/268.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813)

#### 1. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/268.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/268.js#L4)

```diff
-   38439: (OO, DO, MO) => {
+   38375: (ee, Pe, Ne) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L8-L9` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/268.js#L8-L9) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/268.js#L8-L9)

```diff
-     var TO = MO(1627),
-       SO = MO(38442);
+     var Me = Ne(1670),
+       qe = Ne(38380);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L22` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/268.js#L22) · [Before (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/268.js#L22)

```diff
-   38442: (OO, DO, MO) => {
+   38380: (ee, Pe, Ne) => {
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L26-L27` → after: `L26-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/268.js#L26-L27) · [Before (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/268.js#L26-L27)

```diff
-     var TO = MO(3096),
-       SO = MO(901);
+     var Me = Ne(3149),
+       qe = Ne(961);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L36-L37` → after: `L36-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/268.js#L36-L37) · [Before (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/268.js#L36-L37)

```diff
-         gpu: null !== (OO = (0, SO.u)()) && void 0 !== OO ? OO : "unknown",
-         deviceMemory: HO((0, TO.t)()),
+         gpu: null !== (ee = (0, qe.A)()) && void 0 !== ee ? ee : "unknown",
+         deviceMemory: ye((0, Me.u)()),
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/269.js` (kq0h7.48001e13 → wnn0nb.b9159c50)

- **File**: `bundles/preprod.bloxd.io/chunks/js/269.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70)

#### 1. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/269.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/269.js#L4)

```diff
-   38442: (OO, DO, MO) => {
+   38380: (ee, Pe, Ne) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L8-L9` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/269.js#L8-L9) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/269.js#L8-L9)

```diff
-     var TO = MO(3096),
-       SO = MO(901);
+     var Me = Ne(3149),
+       qe = Ne(961);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L18-L19` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/269.js#L18-L19) · [Before (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/269.js#L18-L19)

```diff
-         gpu: null !== (OO = (0, SO.u)()) && void 0 !== OO ? OO : "unknown",
-         deviceMemory: HO((0, TO.t)()),
+         gpu: null !== (ee = (0, qe.A)()) && void 0 !== ee ? ee : "unknown",
+         deviceMemory: ye((0, Me.u)()),
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/270.js` (kq0h7.48001e13 → wnn0nb.b9159c50)

- **File**: `bundles/preprod.bloxd.io/chunks/js/270.js` (43 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/270.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/270.js#L4)

```diff
-   55434: (OO, DO, MO) => {
+   55012: (ee, Pe, Ne) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/270.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/270.js#L8)

```diff
-     var TO = MO(1348),
+     var Me = Ne(1373),
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L10-L18` → after: `L10-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L10-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/270.js#L10-L16) · [Before (L10-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/270.js#L10-L18)

```diff
-       HO = MO(63),
-       IO = MO(5591),
-       uO = MO(706),
-       kO = MO(4513),
-       aO = MO(4811),
-       QO = MO(39046),
-       LO = MO(5555),
-       gO = MO(4733),
-       zO = MO(1627),
+       ye = Ne(64),
+       Ye = Ne(5714),
+       te = Ne(792),
+       le = Ne(4578),
+       se = Ne(4885),
+       Qe = Ne(38992),
+       xe = Ne(5673),
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L20-L22` → after: `L18-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L18-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/270.js#L18-L22) · [Before (L20-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/270.js#L20-L22)

```diff
-       PO = MO(4815),
-       xO = MO(38442),
-       XO = MO(1386);
+       Le = Ne(1670),
+       me = Ne(4883),
+       he = Ne(4887),
+       ue = Ne(38380),
+       He = Ne(1411);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L35` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/270.js#L35) · [Before (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/270.js#L35)

```diff
-           client: QO.i.client(),
+           client: Qe.f.client(),
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L54` → after: `L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/270.js#L54) · [Before (L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/270.js#L54)

```diff
-           sa: RO,
+           zx: ze,
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L61` → after: `L61-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L61-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/270.js#L61-L62) · [Before (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/270.js#L61)

```diff
-           still: fO = !1
+           still: Ae = !1,
+           AN: ne = !1
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L112-L114` → after: `L113-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L113-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/270.js#L113-L115) · [Before (L112-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/270.js#L112-L114)

```diff
-           xD = Object.keys(rO.current).length > 0 ? rO.current : null !== YO && void 0 !== YO ? YO : {},
-           XD = null !== ED && void 0 !== ED ? ED : (0, PO.s)(xD, AO),
-           [pD] = (0, HO.useState)((() => (0, EO.h)(QO.i))),
+           HP = Object.keys(ge.current).length > 0 ? ge.current : null !== ve && void 0 !== ve ? ve : {},
+           XP = null !== hP && void 0 !== hP ? hP : (0, he.q)(HP, Ke),
+           [dP] = (0, ye.useState)((() => (0, me.f)(Qe.f))),
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L127-L128` → after: `L128-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L128-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/270.js#L128-L129) · [Before (L127-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/270.js#L127-L128)

```diff
-               MO && hO.current === OO && PD((0, PO.s)(rO.current, cO.current));
-               const SO = Promise.all(uO.s.map((DO => OO.untilDrawn(DO)))).then((() => {
+               Ne && oe.current === ee && uP((0, he.q)(ge.current, Ge.current));
+               const qe = Promise.all(te.p.map((Pe => ee.untilDrawn(Pe)))).then((() => {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L166` → after: `L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/270.js#L167) · [Before (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/270.js#L166)

```diff
-               for (const TO of uO.s) {
+               for (const Me of te.p) {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L168` → after: `L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/270.js#L169) · [Before (L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/270.js#L168)

```diff
-                 OO(TO, null !== (MO = DO[TO]) && void 0 !== MO ? MO : (0, kO.e)(TO))
+                 ee(Me, null !== (Ne = Pe[Me]) && void 0 !== Ne ? Ne : (0, le.b)(Me))
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L185` → after: `L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/270.js#L186) · [Before (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/270.js#L185)

```diff
-               const MO = aO.e[sO];
+               const Ne = se.d[je];
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L203` → after: `L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/270.js#L204) · [Before (L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/270.js#L203)

```diff
-                 (MD.current--, 0 === MD.current) && (null === (OO = hO.current) || void 0 === OO || OO.setNametag(null !== (DO = nO.current) && void 0 !== DO ? DO : null))
+                 (MP.current--, 0 === MP.current) && (null === (ee = oe.current) || void 0 === ee || ee.setNametag(null !== (Pe = eP.current) && void 0 !== Pe ? Pe : null))
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L208` → after: `L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/270.js#L209) · [Before (L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/270.js#L208)

```diff
-           const OO = LO.d.register(UO);
+           const ee = xe.c.register(Ze);
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L212` → after: `L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/270.js#L213) · [Before (L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/270.js#L212)

```diff
-               TO = QO.i.openCharacter(NO.current, sO);
+               Me = Qe.f.openCharacter(Ue.current, je);
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L224` → after: `L225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/270.js#L225) · [Before (L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/270.js#L224)

```diff
-                   for (const OO of uO.s) {
+                   for (const ee of te.p) {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L226` → after: `L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/270.js#L227) · [Before (L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/270.js#L226)

```diff
-                     TO.setCosmetic(OO, null !== (MO = rO.current[OO]) && void 0 !== MO ? MO : (0, kO.e)(OO))
+                     Me.setCosmetic(ee, null !== (Ne = ge.current[ee]) && void 0 !== Ne ? Ne : (0, le.b)(ee))
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L247` → after: `L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/270.js#L248) · [Before (L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/270.js#L247)

```diff
-                 ZO.at(-1) === OO && null === CO && QO.i.sharesCharacter() && OO.reopen()
+                 Fe.at(-1) === ee && null === Ve && Qe.f.sharesCharacter() && ee.reopen()
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L256` → after: `L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/270.js#L257) · [Before (L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/270.js#L256)

```diff
-           const OO = QO.i.sharesCharacter() && CO !== hO.current;
+           const ee = Qe.f.sharesCharacter() && Ve !== oe.current;
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L260` → after: `L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/270.js#L261) · [Before (L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/270.js#L260)

```diff
-           void 0 === WO ? (DO.resetCamera(), DO.setOrbit(aO.e[sO])) : DO.setZoom(WO)
+           void 0 === pe ? (Pe.resetCamera(), Pe.setOrbit(se.d[je])) : Pe.setZoom(pe)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L264` → after: `L265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/270.js#L265) · [Before (L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/270.js#L264)

```diff
-           for (const DO of uO.s) {
+           for (const Pe of te.p) {
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L273` → after: `L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/270.js#L274) · [Before (L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/270.js#L273)

```diff
-           FO && hO.current.playEmote(null !== RO && void 0 !== RO ? RO : null)
+           fe && oe.current.playEmote(null !== ze && void 0 !== ze ? ze : null)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L275` → after: `L276-L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L276-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/270.js#L276-L278) · [Before (L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/270.js#L275)

```diff
-           FO && 0 === MD.current && hO.current.setNametag(null !== yO && void 0 !== yO ? yO : null)
+           fe && oe.current.showScene(ne)
+         }), [ne, fe]), (0, ye.useEffect)((() => {
+           fe && 0 === MP.current && oe.current.setNametag(null !== De && void 0 !== De ? De : null)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L288` → after: `L291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/270.js#L291) · [Before (L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/270.js#L288)

```diff
-             } = aO.e[sO];
+             } = se.d[je];
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L290` → after: `L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/270.js#L293) · [Before (L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/270.js#L290)

```diff
-               yaw: (0, PO.r)(eO),
+               yaw: (0, he.p)(ke),
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L293` → after: `L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/270.js#L296) · [Before (L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/270.js#L293)

```diff
-             }), (0, gO.c)()) return () => {
+             }), (0, Re.b)()) return () => {
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L314` → after: `L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/270.js#L317) · [Before (L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/270.js#L314)

```diff
-           children: (kD || LD) && (0, XO.jsx)(EO.d, {
+           children: (sP || RP) && (0, He.jsx)(me.c, {
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L325` → after: `L328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/270.js#L328) · [Before (L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/270.js#L325)

```diff
-   38442: (OO, DO, MO) => {
+   38380: (ee, Pe, Ne) => {
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L329-L330` → after: `L332-L333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L332-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/270.js#L332-L333) · [Before (L329-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/270.js#L329-L330)

```diff
-     var TO = MO(3096),
-       SO = MO(901);
+     var Me = Ne(3149),
+       qe = Ne(961);
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L339-L340` → after: `L342-L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L342-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/270.js#L342-L343) · [Before (L339-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/270.js#L339-L340)

```diff
-         gpu: null !== (OO = (0, SO.u)()) && void 0 !== OO ? OO : "unknown",
-         deviceMemory: HO((0, TO.t)()),
+         gpu: null !== (ee = (0, qe.A)()) && void 0 !== ee ? ee : "unknown",
+         deviceMemory: ye((0, Me.u)()),
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L345` → after: `L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/270.js#L348) · [Before (L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/270.js#L345)

```diff
-   39049: (OO, DO, MO) => {
+   39e3: (ee, Pe, Ne) => {
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L347-L348` → after: `L350-L351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L350-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/270.js#L350-L351) · [Before (L347-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/270.js#L347-L348)

```diff
-       b: () => IO,
-       e: () => QO
+       d: () => Ye,
+       f: () => Qe
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L350-L352` → after: `L353-L355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L353-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/270.js#L353-L355) · [Before (L350-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/270.js#L350-L352)

```diff
-     var TO = MO(2048),
-       SO = MO(4811),
-       HO = MO(4823);
+     var Me = Ne(2080),
+       qe = Ne(4885),
+       ye = Ne(4900);
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L357-L358` → after: `L360-L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L360-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/270.js#L360-L361) · [Before (L357-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/270.js#L357-L358)

```diff
-         ...SO.e.store,
-         yaw: SO.e.store.yaw + (null !== (DO = TO.e[OO].previewYaw) && void 0 !== DO ? DO : 0)
+         ...qe.d.store,
+         yaw: qe.d.store.yaw + (null !== (Pe = Me.e[ee].previewYaw) && void 0 !== Pe ? Pe : 0)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L391` → after: `L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/270.js#L394) · [Before (L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/270.js#L391)

```diff
-         this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.closed = !1, this.ready = Promise.resolve(OO).then((OO => OO.ready)), uO(OO, (OO => {
+         this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.sceneShown = !1, this.closed = !1, this.ready = Promise.resolve(ee).then((ee => ee.ready)), te(ee, (ee => {
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L396` → after: `L399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/270.js#L399) · [Before (L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/270.js#L396)

```diff
-             null !== this.armour && OO.setArmour(this.armour), this.still && OO.setStill(!0), this.parked && OO.setParked(!0)
+             null !== this.armour && ee.setArmour(this.armour), this.still && ee.setStill(!0), this.sceneShown && ee.showScene(!0), this.parked && ee.setParked(!0)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L451` → after: `L458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/270.js#L458) · [Before (L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/270.js#L451)

```diff
-         } : null !== (OO = null === (DO = (MO = this.opened).drawWaitState) || void 0 === DO ? void 0 : DO.call(MO)) && void 0 !== OO ? OO : {}
+         } : null !== (ee = null === (Pe = (Ne = this.opened).drawWaitState) || void 0 === Pe ? void 0 : Pe.call(Ne)) && void 0 !== ee ? ee : {}
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L502` → after: `L509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/270.js#L509) · [Before (L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/270.js#L502)

```diff
-     (0, HO.e)((() => QO.client()))
+     (0, ye.f)((() => Qe.client()))
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L504` → after: `L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/270.js#L511) · [Before (L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/270.js#L504)

```diff
-   39046: (OO, DO, MO) => {
+   38992: (ee, Pe, Ne) => {
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L506-L508` → after: `L513-L515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L513-L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/270.js#L513-L515) · [Before (L506-L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/270.js#L506-L508)

```diff
-       e: () => TO.b,
-       h: () => IO,
-       i: () => TO.e
+       d: () => Me.d,
+       e: () => Ye,
+       f: () => Me.f
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L510` → after: `L517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/270.js#L517) · [Before (L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/270.js#L510)

```diff
-     var TO = MO(39049);
+     var Me = Ne(39e3);
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L523` → after: `L530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/270.js#L530) · [Before (L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/270.js#L523)

```diff
-         this.client = "js", this.sharesCharacter = !0, this.mobScene = new SO((() => Promise.all([MO.e(104), MO.e(139), MO.e(105), MO.e(107), MO.e(106), MO.e(108), MO.e(103), MO.e(364), MO.e(341), MO.e(340), MO.e(110), MO.e(262), MO.e(137), MO.e(328), MO.e(227), MO.e(178), MO.e(1 … [truncated]
+         this.client = "js", this.sharesCharacter = !0, this.mobScene = new qe((() => Promise.all([Ne.e(104), Ne.e(139), Ne.e(105), Ne.e(107), Ne.e(106), Ne.e(108), Ne.e(103), Ne.e(366), Ne.e(341), Ne.e(340), Ne.e(110), Ne.e(260), Ne.e(137), Ne.e(227), Ne.e(328), Ne.e(178), Ne.e(1 … [truncated]
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L540-L542` → after: `L547-L549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L547-L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/270.js#L547-L549) · [Before (L540-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/270.js#L540-L542)

```diff
-       return TO.e.openMobLineup(OO)
-     }
-     TO.e.setDefaultHost((() => new HO))
+       return Me.f.openMobLineup(ee)
+     }
+     Me.f.setDefaultHost((() => new ye))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/271.js` (kq0h7.48001e13 → wnn0nb.b9159c50)

- **File**: `bundles/preprod.bloxd.io/chunks/js/271.js` (103 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136)

#### 1. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/271.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/271.js#L4)

```diff
-   38450: function(module, __unused_webpack_exports, __webpack_require__) {
+   38388: function(module, __unused_webpack_exports, __webpack_require__) {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L142` → after: `L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/271.js#L142) · [Before (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/271.js#L142)

```diff
-                     return LO ? -1 : SO || QO ? QO : RO
+                     return xe ? -1 : qe || Qe ? Qe : ze
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L180` → after: `L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/271.js#L180) · [Before (L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/271.js#L180)

```diff
-                 for (var TO = HO(OO), aO = SO(DO, TO), QO = SO(void 0 === MO ? TO : MO, TO), LO = uO(kO(QO - aO, 0)), gO = 0; aO < QO; aO++, gO++) IO(LO, gO, OO[aO]);
+                 for (var Me = ye(ee), se = qe(Pe, Me), Qe = qe(void 0 === Ne ? Me : Ne, Me), xe = te(le(Qe - se, 0)), Re = 0; se < Qe; se++, Re++) Ye(xe, Re, ee[se]);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L197` → after: `L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/271.js#L197) · [Before (L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/271.js#L197)

```diff
-                 return SO(OO) && (DO = OO.constructor, (HO(DO) && (DO === kO || SO(DO.prototype)) || IO(DO) && null === (DO = DO[uO])) && (DO = void 0)), void 0 === DO ? kO : DO
+                 return qe(ee) && (Pe = ee.constructor, (ye(Pe) && (Pe === le || qe(Pe.prototype)) || Ye(Pe) && null === (Pe = Pe[te])) && (Pe = void 0)), void 0 === Pe ? le : Pe
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L263` → after: `L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/271.js#L263) · [Before (L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/271.js#L263)

```diff
-               OO.exports = SO ? IO : function(OO) {
+               ee.exports = qe ? Ye : function(ee) {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L269` → after: `L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/271.js#L269) · [Before (L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/271.js#L269)

```diff
-                 }(DO = kO(OO), uO)) ? MO : aO ? IO(DO) : "Object" == (TO = IO(DO)) && HO(DO.callee) ? "Arguments" : TO
+                 }(Pe = le(ee), te)) ? Ne : se ? Ye(Pe) : "Object" == (Me = Ye(Pe)) && ye(Pe.callee) ? "Arguments" : Me
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L379-L381` → after: `L379-L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L379-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/271.js#L379-L381) · [Before (L379-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/271.js#L379-L381)

```diff
-                       case KO:
-                       case UO:
-                       case sO:
+                       case Se:
+                       case Ze:
+                       case je:
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L401` → after: `L401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/271.js#L401) · [Before (L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/271.js#L401)

```diff
-                       keys: xO ? lO : iO(KO),
+                       keys: ue ? Ue : Je(Se),
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L543` → after: `L543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/271.js#L543) · [Before (L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/271.js#L543)

```diff
-                 if (MO = PO ? TO : xO ? TO[EO] || uO(EO, {}) : (TO[EO] || {}).prototype)
+                 if (Ne = he ? Me : ue ? Me[me] || te(me, {}) : (Me[me] || {}).prototype)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L545` → after: `L545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/271.js#L545) · [Before (L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/271.js#L545)

```diff
-                     if (gO = DO[QO], LO = OO.noTargetGet ? (zO = SO(MO, QO)) && zO.value : MO[QO], !aO(PO ? QO : EO + (xO ? "." : "#") + QO, OO.forced) && void 0 !== LO) {
+                     if (Re = Pe[Qe], xe = ee.noTargetGet ? (Le = qe(Ne, Qe)) && Le.value : Ne[Qe], !se(he ? Qe : me + (ue ? "." : "#") + Qe, ee.forced) && void 0 !== xe) {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L576` → after: `L576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/271.js#L576) · [Before (L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/271.js#L576)

```diff
-                 return SO(OO), void 0 === DO ? OO : HO ? IO(OO, DO) : function() {
+                 return qe(ee), void 0 === Pe ? ee : ye ? Ye(ee, Pe) : function() {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L628` → after: `L628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/271.js#L628) · [Before (L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/271.js#L628)

```diff
-                   return SO(OO) ? OO : void 0
+                   return qe(ee) ? ee : void 0
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L846` → after: `L846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/271.js#L846) · [Before (L846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/271.js#L846)

```diff
-               })) ? xO : PO
+               })) ? ue : he
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L867` → after: `L867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/271.js#L867) · [Before (L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/271.js#L867)

```diff
-                 return "object" == typeof OO ? null !== OO : TO(OO)
+                 return "object" == typeof ee ? null !== ee : Me(ee)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L1005` → after: `L1005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R1005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L1005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/271.js#L1005) · [Before (L1005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/271.js#L1005)

```diff
-                   DO = SO.PL, SO = SO.next;
+                   Pe = qe.Ex, qe = qe.next;
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L1025` → after: `L1025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R1025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L1025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/271.js#L1025) · [Before (L1025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/271.js#L1025)

```diff
-                   PL: OO,
+                   Ex: ee,
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L1066` → after: `L1066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R1066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L1066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/271.js#L1066) · [Before (L1066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/271.js#L1066)

```diff
-                 return void 0 === OO ? arguments.length < 2 ? "" : DO : TO(OO)
+                 return void 0 === ee ? arguments.length < 2 ? "" : Pe : Me(ee)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L1097` → after: `L1097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R1097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L1097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/271.js#L1097) · [Before (L1097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/271.js#L1097)

```diff
-                 return null !== OO ? (LO.prototype = SO(OO), MO = new LO, LO.prototype = null, MO[QO] = OO) : MO = EO(), void 0 === DO ? MO : HO.f(MO, DO)
+                 return null !== ee ? (xe.prototype = qe(ee), Ne = new xe, xe.prototype = null, Ne[Qe] = ee) : Ne = me(), void 0 === Pe ? Ne : ye.f(Ne, Pe)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L1133` → after: `L1133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R1133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L1133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/271.js#L1133) · [Before (L1133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/271.js#L1133)

```diff
-               } : QO : function(OO, DO, MO) {
+               } : Qe : function(ee, Pe, Ne) {
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L1151` → after: `L1151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R1151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L1151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/271.js#L1151) · [Before (L1151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/271.js#L1151)

```diff
-               DO.f = TO ? LO : function(OO, DO) {
+               Pe.f = Me ? xe : function(ee, Pe) {
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L1198` → after: `L1198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R1198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L1198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/271.js#L1198) · [Before (L1198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/271.js#L1198)

```diff
-                 return HO(MO) && DO instanceof MO ? MO.prototype : DO instanceof QO ? LO : null
+                 return ye(Ne) && Pe instanceof Ne ? Ne.prototype : Pe instanceof Qe ? xe : null
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L1327` → after: `L1327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R1327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L1327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/271.js#L1327) · [Before (L1327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/271.js#L1327)

```diff
-                   this.head ? this.tail.next = DO : this.head = DO, this.tail = DO
+                   this.head ? this.tail.next = Pe : this.head = Pe, this.tail = Pe
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L1359` → after: `L1359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R1359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L1359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/271.js#L1359) · [Before (L1359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/271.js#L1359)

```diff
-                 SO(MO) && ("Symbol(" === String(xO).slice(0, 7) && (xO = "[" + String(xO).replace(/^Symbol\(([^)]*)\)/, "$1") + "]"), (!HO(MO, "name") || QO && MO.name !== xO) && IO(MO, "name", xO), (aO = gO(MO)).source || (aO.source = zO.join("string" == typeof xO ? xO : ""))),  … [truncated]
+                 qe(Ne) && ("Symbol(" === String(ue).slice(0, 7) && (ue = "[" + String(ue).replace(/^Symbol\(([^)]*)\)/, "$1") + "]"), (!ye(Ne, "name") || Qe && Ne.name !== ue) && Ye(Ne, "name", ue), (se = Re(Ne)).source || (se.source = Le.join("string" == typeof ue ? ue : ""))),  … [truncated]
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L1434` → after: `L1434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R1434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L1434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/271.js#L1434) · [Before (L1434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/271.js#L1434)

```diff
-                 return SO[OO] || (SO[OO] = void 0 !== DO ? DO : {})
+                 return qe[ee] || (qe[ee] = void 0 !== Pe ? Pe : {})
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L1449` → after: `L1449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R1449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L1449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/271.js#L1449) · [Before (L1449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/271.js#L1449)

```diff
-                 return void 0 === IO || null == (MO = TO(IO)[HO]) ? DO : SO(MO)
+                 return void 0 === Ye || null == (Ne = Me(Ye)[ye]) ? Pe : qe(Ne)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L1465` → after: `L1465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R1465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L1465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/271.js#L1465) · [Before (L1465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/271.js#L1465)

```diff
-                     return gO < 0 || gO >= zO ? OO ? "" : void 0 : (TO = kO(LO, gO)) < 55296 || TO > 56319 || gO + 1 === zO || (QO = kO(LO, gO + 1)) < 56320 || QO > 57343 ? OO ? uO(LO, gO) : TO : OO ? aO(LO, gO, gO + 2) : QO - 56320 + (TO - 55296 << 10) + 65536
+                     return Re < 0 || Re >= Le ? ee ? "" : void 0 : (Me = le(xe, Re)) < 55296 || Me > 56319 || Re + 1 === Le || (Qe = le(xe, Re + 1)) < 56320 || Qe > 57343 ? ee ? te(xe, Re) : Me : ee ? se(xe, Re, Re + 2) : Qe - 56320 + (Me - 55296 << 10) + 65536
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L1517` → after: `L1517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R1517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L1517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/271.js#L1517) · [Before (L1517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/271.js#L1517)

```diff
-                 var DO = QO(OO) ? OO : UO(OO),
+                 var Pe = Qe(ee) ? ee : Ze(ee),
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L1560` → after: `L1560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R1560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L1560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/271.js#L1560) · [Before (L1560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/271.js#L1560)

```diff
-                 return TO != TO || 0 === TO ? 0 : (TO > 0 ? MO : DO)(TO)
+                 return Me != Me || 0 === Me ? 0 : (Me > 0 ? Ne : Pe)(Me)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L1603` → after: `L1603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R1603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L1603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/271.js#L1603) · [Before (L1603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/271.js#L1603)

```diff
-                 return SO(DO) ? DO : DO + ""
+                 return qe(Pe) ? Pe : Pe + ""
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L1673` → after: `L1673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R1673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L1673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/271.js#L1673) · [Before (L1673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/271.js#L1673)

```diff
-                 gO = kO ? QO : QO && QO.withoutSetter || IO;
+                 Re = le ? Qe : Qe && Qe.withoutSetter || Ye;
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L1749` → after: `L1749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R1749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L1749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/271.js#L1749) · [Before (L1749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/271.js#L1749)

```diff
-                   return void 0 !== DO ? !!DO : IO(OO)
+                   return void 0 !== Pe ? !!Pe : Ye(ee)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L1761` → after: `L1761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R1761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L1761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/271.js#L1761) · [Before (L1761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/271.js#L1761)

```diff
-                     if (ZO(HO = -1 === DO ? IO : arguments[DO])) {
+                     if (Fe(ye = -1 === Pe ? Ye : arguments[Pe])) {
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L2030` → after: `L2030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R2030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L2030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/271.js#L2030) · [Before (L2030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/271.js#L2030)

```diff
-                     uO ? (IO || (2 === DO.rejection && gD(DO), DO.rejection = 1), !0 === uO ? MO = HO : (QO && QO.enter(), MO = uO(HO), QO && (QO.exit(), SO = !0)), MO === OO.promise ? aO(vO("Promise-chain cycle")) : (TO = ID(MO)) ? LO(TO, MO, kO, aO) : kO(MO)) : aO(HO)
+                     te ? (Ye || (2 === Pe.rejection && RP(Pe), Pe.rejection = 1), !0 === te ? Ne = ye : (Qe && Qe.enter(), Ne = te(ye), Qe && (Qe.exit(), qe = !0)), Ne === ee.promise ? se(ie("Promise-chain cycle")) : (Me = YP(Ne)) ? xe(Me, Ne, le, se) : le(Ne)) : se(ye)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L2170` → after: `L2170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R2170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L2170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/271.js#L2170) · [Before (L2170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/271.js#L2170)

```diff
-                   return eO(kO && this === HO ? tO : this, OO)
+                   return ke(le && this === ye ? fe : this, ee)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L2427` → after: `L2427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R2427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L2427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/271.js#L2427) · [Before (L2427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/271.js#L2427)

```diff
-                     MO = uD(DO ? LD : ZO(OO)),
+                     Ne = tP(Pe ? xP : Fe(ee)),
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L2646` → after: `L2646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R2646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L2646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/271.js#L2646) · [Before (L2646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/271.js#L2646)

```diff
-                     return MO && MO[0] === OO ? MO[1] = DO : TO(OO, this.name, {
+                     return Ne && Ne[0] === ee ? Ne[1] = Pe : Me(ee, this.name, {
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L2775` → after: `L2775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R2775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L2775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/271.js#L2775) · [Before (L2775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/271.js#L2775)

```diff
-                       return OO === DO ? OO : !EO || (MO = OO) !== EO && MO !== zO ? null : EO;
+                       return ee === Pe ? ee : !me || (Ne = ee) !== me && Ne !== Le ? null : me;
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L2874` → after: `L2874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R2874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L2874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/271.js#L2874) · [Before (L2874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/271.js#L2874)

```diff
-                   var SO = DO && DO.prototype instanceof xO ? DO : xO,
+                   var qe = Pe && Pe.prototype instanceof ue ? Pe : ue,
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L2902` → after: `L2902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R2902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L2902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/271.js#L2902) · [Before (L2902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/271.js#L2902)

```diff
-                           if (TO = MO.done ? EO : gO, kO.arg === PO) continue;
+                           if (Me = Ne.done ? me : Re, le.arg === he) continue;
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L2997` → after: `L2997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R2997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L2997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/271.js#L2997) · [Before (L2997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/271.js#L2997)

```diff
-                   return HO ? HO.done ? (MO[OO.resultName] = HO.value, MO.next = OO.nextLoc, "return" !== MO.method && (MO.method = "next", MO.arg = DO), MO.delegate = null, PO) : HO : (MO.method = "throw", MO.arg = new TypeError("iterator result is not an object"), MO.delegate = … [truncated]
+                   return ye ? ye.done ? (Ne[ee.resultName] = ye.value, Ne.next = ee.nextLoc, "return" !== Ne.method && (Ne.method = "next", Ne.arg = Pe), Ne.delegate = null, he) : ye : (Ne.method = "throw", Ne.arg = new TypeError("iterator result is not an object"), Ne.delegate = … [truncated]
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L3058` → after: `L3058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R3058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L3058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/271.js#L3058) · [Before (L3058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/271.js#L3058)

```diff
-                   return OO.isGeneratorFunction(MO) ? IO : IO.next().then((function(OO) {
+                   return ee.isGeneratorFunction(Ne) ? Ye : Ye.next().then((function(ee) {
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L3162` → after: `L3162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R3162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L3162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/271.js#L3162) · [Before (L3162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/271.js#L3162)

```diff
-                 "object" == typeof globalThis ? globalThis.regeneratorRuntime = DO : Function("r", "regeneratorRuntime = r")(DO)
+                 "object" == typeof globalThis ? globalThis.regeneratorRuntime = Pe : Function("r", "regeneratorRuntime = r")(Pe)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L3900` → after: `L3900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R3900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L3900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/271.js#L3900) · [Before (L3900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/271.js#L3900)

```diff
-                 return "string" != typeof OO ? OO : String(OO).replace(ZO, KO)
+                 return "string" != typeof ee ? ee : String(ee).replace(Fe, Se)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L4767` → after: `L4767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R4767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L4767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/271.js#L4767) · [Before (L4767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/271.js#L4767)

```diff
-                 return OO != OO ? DO == DO : OO !== DO || OO && "object" == typeof OO || "function" == typeof OO
+                 return ee != ee ? Pe == Pe : ee !== Pe || ee && "object" == typeof ee || "function" == typeof ee
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L4771` → after: `L4771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R4771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L4771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/271.js#L4771) · [Before (L4771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/271.js#L4771)

```diff
-                 return OO != OO ? DO == DO : OO !== DO
+                 return ee != ee ? Pe == Pe : ee !== Pe
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L4811` → after: `L4811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R4811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L4811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/271.js#L4811) · [Before (L4811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/271.js#L4811)

```diff
-                   if (void 0 === DO.Fy) return SO;
+                   if (void 0 === Pe.rD) return qe;
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L4813` → after: `L4813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R4813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L4813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/271.js#L4813) · [Before (L4813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/271.js#L4813)

```diff
-                     for (var HO = [], IO = Math.max(DO.Fy.length, SO.length), uO = 0; uO < IO; uO += 1) HO[uO] = DO.Fy[uO] | SO[uO];
+                     for (var ye = [], Ye = Math.max(Pe.rD.length, qe.length), te = 0; te < Ye; te += 1) ye[te] = Pe.rD[te] | qe[te];
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L4816` → after: `L4816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R4816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L4816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/271.js#L4816) · [Before (L4816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/271.js#L4816)

```diff
-                   return DO.Fy | SO
+                   return Pe.rD | qe
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L4818` → after: `L4818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R4818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L4818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/271.js#L4818) · [Before (L4818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/271.js#L4818)

```diff
-                 return DO.Fy
+                 return Pe.rD
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L5155-L5156` → after: `L5155-L5156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R5155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L5155-L5156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/271.js#L5155-L5156) · [Before (L5155-L5156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/271.js#L5155-L5156)

```diff
-                   var DO = OO.Fy;
-                   OO.Fy = [-1], OO.fragment && OO.fragment.p(OO.ctx, DO), OO.after_update.forEach(GO)
+                   var Pe = ee.rD;
+                   ee.rD = [-1], ee.fragment && ee.fragment.p(ee.ctx, Pe), ee.after_update.forEach(ae)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L5252` → after: `L5252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R5252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L5252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/271.js#L5252) · [Before (L5252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/271.js#L5252)

```diff
-                 -1 === OO.$$.Fy[0] && (FO.push(OO), bO || (bO = !0, VO.then(MD)), OO.$$.Fy.fill(0)), OO.$$.Fy[DO / 31 | 0] |= 1 << DO % 31
+                 -1 === ee.$$.rD[0] && (Ce.push(ee), ce || (ce = !0, Oe.then(NP)), ee.$$.rD.fill(0)), ee.$$.rD[Pe / 31 | 0] |= 1 << Pe % 31
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L5273` → after: `L5273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R5273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L5273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/271.js#L5273) · [Before (L5273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/271.js#L5273)

```diff
-                   Fy: LO,
+                   rD: xe,
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L5450` → after: `L5450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R5450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L5450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/271.js#L5450) · [Before (L5450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/271.js#L5450)

```diff
-                   for (var TO = (0, DO.kJ)(OO) ? OO : [OO], SO = 0; SO < TO.length; SO++) {
+                   for (var Me = (0, Pe.kJ)(ee) ? ee : [ee], qe = 0; qe < Me.length; qe++) {
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L5457` → after: `L5457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R5457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L5457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/271.js#L5457) · [Before (L5457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/271.js#L5457)

```diff
-                   for (var TO = (0, DO.kJ)(OO) ? OO : [OO], SO = 0; SO < TO.length; SO++) {
+                   for (var Me = (0, Pe.kJ)(ee) ? ee : [ee], qe = 0; qe < Me.length; qe++) {
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L5466` → after: `L5466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R5466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L5466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/271.js#L5466) · [Before (L5466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/271.js#L5466)

```diff
-                 void 0 === SO && (SO = !1), OO && ((0, DO.kJ)(OO) ? OO : [OO]).forEach((function(OO) {
+                 void 0 === qe && (qe = !1), ee && ((0, Pe.kJ)(ee) ? ee : [ee]).forEach((function(ee) {
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L5473` → after: `L5473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R5473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L5473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/271.js#L5473) · [Before (L5473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/271.js#L5473)

```diff
-                   if (HO) OO: for (var IO = 0; IO < HO.length; IO++)
+                   if (ye) ee: for (var Ye = 0; Ye < ye.length; Ye++)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L5582` → after: `L5582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R5582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L5582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/271.js#L5582) · [Before (L5582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/271.js#L5582)

```diff
-               66 & OO.$$.Fy && SO && zO(QO.x, QO.y)
+               66 & ee.$$.rD && qe && Le(Qe.x, Qe.y)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L5671` → after: `L5671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R5671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L5671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/271.js#L5671) · [Before (L5671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/271.js#L5671)

```diff
-               57 & OO.$$.Fy && EO !== HO && gO && zO && (TO(5, EO = HO), TO(3, zO.innerHTML = "", zO), (0, DO.HD)(gO) ? TO(3, zO.innerHTML = gO, zO) : (0, DO.kK)(gO) && zO.appendChild(gO))
+               57 & ee.$$.rD && me !== ye && Re && Le && (Me(5, me = ye), Me(3, Le.innerHTML = "", Le), (0, Pe.HD)(Re) ? Me(3, Le.innerHTML = Re, Le) : (0, Pe.kK)(Re) && Le.appendChild(Re))
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L6209` → after: `L6209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R6209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L6209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/271.js#L6209) · [Before (L6209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/271.js#L6209)

```diff
-               6291456 & OO.$$.Fy[0] && (!0 === zO ? (TO(7, RO = !0), TO(8, jO = !0), iO && clearTimeout(iO), TO(22, iO = setTimeout((function() {
+               6291456 & ee.$$.rD[0] && (!0 === Le ? (Me(7, ze = !0), Me(8, We = !0), Je && clearTimeout(Je), Me(22, Je = setTimeout((function() {
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L6351` → after: `L6351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R6351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L6351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/271.js#L6351) · [Before (L6351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/271.js#L6351)

```diff
-               }, TO.pY = function() {
+               }, Me.RJ = function() {
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L6417-L6418` → after: `L6417-L6418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R6417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L6417-L6418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/271.js#L6417-L6418) · [Before (L6417-L6418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/271.js#L6417-L6418)

```diff
-               }, MO.pY = function() {
-                 OO.prototype.pY && OO.prototype.pY.call(this), this.compInstance && this.compInstance.$destroy()
+               }, Ne.RJ = function() {
+                 ee.prototype.RJ && ee.prototype.RJ.call(this), this.compInstance && this.compInstance.$destroy()
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L6589` → after: `L6589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R6589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L6589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/271.js#L6589) · [Before (L6589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/271.js#L6589)

```diff
-               if (122 & OO.$$.Fy) {
+               if (122 & ee.$$.rD) {
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L7037` → after: `L7037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R7037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L7037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/271.js#L7037) · [Before (L7037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/271.js#L7037)

```diff
-               1003 & OO.$$.Fy && (TO(5, XO = xO[gO] || !1), TO(6, pO = !(kO instanceof kD.Tg) && (DO.kJ(kO) || DO.Kn(kO))), pO && XO && (TO(7, SO = SO || DO.qr(DO.MH(kO))), TO(8, HO = HO || DO.qr(DO.QK(kO))), TO(9, IO = IO || DO._D(kO)), TO(10, wO = DO.Kn(kO) && -1 === HO.indexOf … [truncated]
+               1003 & ee.$$.rD && (Me(5, He = ue[Re] || !1), Me(6, Xe = !(le instanceof lP.Tg) && (Pe.kJ(le) || Pe.Kn(le))), Xe && He && (Me(7, qe = qe || Pe.qr(Pe.MH(le))), Me(8, ye = ye || Pe.qr(Pe.QK(le))), Me(9, Ye = Ye || Pe._D(le)), Me(10, de = Pe.Kn(le) && -1 === ye.indexOf … [truncated]
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L7420` → after: `L7420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R7420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L7420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/271.js#L7420) · [Before (L7420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/271.js#L7420)

```diff
-               if (3 & OO.$$.Fy && IO) {
+               if (3 & ee.$$.rD && Ye) {
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L7552` → after: `L7552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R7552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L7552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/271.js#L7552) · [Before (L7552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/271.js#L7552)

```diff
-               gO = DO.Mw,
+               Re = Pe.cX,
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L7567` → after: `L7567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R7567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L7567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/271.js#L7567) · [Before (L7567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/271.js#L7567)

```diff
-               "show" in OO && MO(0, QO = OO.show), "top" in OO && MO(1, LO = OO.top), "Mw" in OO && MO(4, zO = OO.Mw), "$$scope" in OO && MO(5, kO = OO.$$scope)
+               "show" in ee && Ne(0, Qe = ee.show), "top" in ee && Ne(1, xe = ee.top), "cX" in ee && Ne(4, Le = ee.cX), "$$scope" in ee && Ne(5, le = ee.$$scope)
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L7580` → after: `L7580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R7580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L7580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/271.js#L7580) · [Before (L7580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/271.js#L7580)

```diff
-                   Mw: 4
+                   cX: 4
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L7604` → after: `L7604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R7604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L7604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/271.js#L7604) · [Before (L7604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/271.js#L7604)

```diff
-                 key: "Mw",
+                 key: "cX",
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L7610` → after: `L7610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R7610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L7610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/271.js#L7610) · [Before (L7610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/271.js#L7610)

```diff
-                     Mw: OO
+                     cX: ee
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L7832` → after: `L7832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R7832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L7832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/271.js#L7832) · [Before (L7832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/271.js#L7832)

```diff
-             }, DO.gC = function() {
+             }, Pe.oV = function() {
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L8145` → after: `L8145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R8145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L8145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/271.js#L8145) · [Before (L8145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/271.js#L8145)

```diff
-                 Mw: HO,
+                 cX: ye,
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L8165-L8166` → after: `L8165-L8166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R8165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L8165-L8166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/271.js#L8165-L8166) · [Before (L8165-L8166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/271.js#L8165-L8166)

```diff
-                 1024 & MO[0] && (SO.show = DO[53].show), 1536 & MO[0] && (SO.top = DO[9][DO[53].index]), 1024 & MO[0] && (SO.Mw = HO), 1025 & MO[0] | 1 & MO[1] && (SO.$$scope = {
-                   Fy: MO,
+                 1024 & Ne[0] && (qe.show = Pe[53].show), 1536 & Ne[0] && (qe.top = Pe[9][Pe[53].index]), 1024 & Ne[0] && (qe.cX = ye), 1025 & Ne[0] | 1 & Ne[1] && (qe.$$scope = {
+                   rD: Ne,
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L8302` → after: `L8302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R8302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L8302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/271.js#L8302) · [Before (L8302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/271.js#L8302)

```diff
-                     OO.done ? SO(OO.value) : (DO = OO.value, DO instanceof MO ? DO : new MO((function(OO) {
+                     ee.done ? qe(ee.value) : (Pe = ee.value, Pe instanceof Ne ? Pe : new Ne((function(ee) {
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L8414` → after: `L8414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R8414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L8414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/271.js#L8414) · [Before (L8414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/271.js#L8414)

```diff
-                 var OO = QO.gC(),
+                 var ee = Qe.oV(),
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L8420` → after: `L8420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R8420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L8420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/271.js#L8420) · [Before (L8420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/271.js#L8420)

```diff
-                 (OO || QO.gC() > DO) && QO.updatePosition(DO)
+                 (ee || Qe.oV() > Pe) && Qe.updatePosition(Pe)
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L8426` → after: `L8426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R8426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L8426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/271.js#L8426) · [Before (L8426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/271.js#L8426)

```diff
-                       uO = void 0 === wO ? IO : IO[wO];
+                       te = void 0 === de ? Ye : Ye[de];
```
