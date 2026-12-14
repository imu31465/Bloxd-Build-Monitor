# Changed — Bundle Modifications Report (Part 025 / 106)

- **Updated at**: `2026-12-15T01:35 JST`
- **Part**: `25 / 106` (**339** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 024](part-024.md) · [Part 026 →](part-026.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/136.js` (li2brt.08939313 → wzxp2c.0107583b · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/136.js` (75 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00)

#### 16. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L831-L851` → after: `L155-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L155-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/136.js#L155-L163) · [Before (L831-L851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/136.js#L831-L851)

```diff
-     function CT(TT) {
-       let {
-         adding: wT,
-         price: NT,
-         onOpen: dT
-       } = TT;
-       const {
-         t: yT
-       } = (0, kT.G)();
-       return (0, zT.jsxs)("button", {
-         type: "button",
-         className: "MapAddHeaderButton",
-         disabled: wT,
-         ...(0, XT.h)(dT, "pointerup"),
-         children: [(0, zT.jsx)(GT.d, {
-           name: "plus"
- ... (5 more removed lines; see GitHub link above)
+       function go(pp, op) {
+         fp({
+           ...ep,
+           worldOptions: {
+             ...ep.worldOptions,
+             [pp]: op
+           }
+         })
+       }
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L853-L888` → after: `L165-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L165-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/136.js#L165-L180) · [Before (L853-L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/136.js#L853-L888)

```diff
-     function ZT(TT) {
-       let {
-         maps: wT,
-         imageDir: NT,
-         onPick: dT,
-         onBack: yT
-       } = TT;
-       const {
-         t: rT
-       } = (0, kT.G)();
-       return (0, zT.jsxs)("div", {
-         className: "MapAddPicker",
-         children: [(0, zT.jsxs)("div", {
-           className: "MapVoteHeader MapAddPickerHeader",
-           children: [(0, zT.jsx)("span", {
-             className: "MapVoteTitle",
- ... (20 more removed lines; see GitHub link above)
+       function Zo(pp) {
+         fp({
+           ...ep,
+           mapOptions: {
+             ...ep.mapOptions,
+             ...pp
+           }
+         })
+       }(0, zp.useEffect)((() => {
+         bp.e.getNewStarterName().then((pp => {
+           fp((op => "" !== op.baseOptions.name ? op : {
+             ...op,
+             baseOptions: {
+               ...op.baseOptions,
+               name: pp
+             }
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L890-L914` → after: `L182-L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L182-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/136.js#L182-L233) · [Before (L890-L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/136.js#L890-L914)

```diff
-         })]
-       })
-     }
- 
-     function IT(TT) {
-       let {
-         name: wT,
-         src: NT,
-         onPick: yT
-       } = TT;
-       const [rT, xT] = (0, dT.useState)(!1);
-       return (0, zT.jsxs)(WT.d, {
-         as: "button",
-         level: 2,
-         surface: "tint",
-         type: "button",
- ... (9 more removed lines; see GitHub link above)
+         })).catch((pp => {
+           console.error("Error getting new starter name:", pp)
+         }))
+       }), []), (0, zp.useEffect)((() => {
+         "customSchematic" === ep.mapOptions.mapType && null === Kp && (0, Ip.postJsonWithMetricsCookiesAndJsonResponse)(`${lp.clientSideServerUrls.indexUrl}/index/schematic/get-owned-schematics`, {}, {
+           retries: 0,
+           minTimeout: 3e3
+         }).then((pp => {
+           Np(pp)
+         }))
+       }), [ep.mapOptions.mapType, Kp]);
+       const To = {
+           tpRequests: {
+             isEnabled: () => !ep.worldOptions.disableTpRequests,
+             dF: pp => {
+               go("disableTpRequests", !pp)
+ ... (36 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1033-L1057` → after: `L236-L249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L236-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/136.js#L236-L249) · [Before (L1033-L1057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/136.js#L1033-L1057)

```diff
-         }), [TT]), wT
-       }(), Sw = vT(iT, bT, gT, Rw), Aw = nT(), Dw = Rw && null !== Aw && (null !== Sw.maps || Sw.adding), Mw = null !== tT || null !== hw;
-       ! function(TT) {
-         const wT = (0, dT.useRef)(!1);
-         (0, dT.useEffect)((() => {
-           TT && !wT.current && (wT.current = !0, (0, ET.f)({
-             id: "map_vote.add_map_shown"
-           }))
-         }), [TT])
-       }(Dw && !Sw.adding && !OT.hidden && !Ww && !Mw);
-       const uw = (0, ST.c)(),
-         fw = !IT && !OT.hidden && !Mw && !uw;
-       (0, RT.b)(!0, fw, Vw, !0);
-       const kw = fw && !Ww;
-       (0, dT.useEffect)((() => {
-         if (!kw) return;
- ... (9 more removed lines; see GitHub link above)
+         },
+         zo = "Enter" !== Gp,
+         Oo = (0, kp.jsx)(vp.i, {
+           className: "NameInput",
+           label: "general:name",
+           disabled: "Enter" !== Gp,
+           children: (0, kp.jsx)(Op.b, {
+             domRef: Yp,
+             onValueChange: (pp, op) => {
+               const gp = (0, Fp.db)(pp);
+               po("name", gp), Yp.current.value = gp
+             },
+             maxLength: Fp.E,
+             defaultValue: ep.baseOptions.name
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1059-L1096` → after: `L251-L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L251-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/136.js#L251-L255) · [Before (L1059-L1096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/136.js#L1059-L1096)

```diff
-         }
-       }), [kw, bT]);
-       const Xw = qT && !Ww;
-       (0, dT.useEffect)((() => {
-         Xw && (0, hT.i)()
-       }), [Xw]);
-       const Uw = null !== (wT = null !== (NT = OT.pending) && void 0 !== NT ? NT : null === (yT = DT.find((TT => TT[6]))) || void 0 === yT ? void 0 : yT[0]) && void 0 !== wT ? wT : null,
-         lw = null !== (mT = null === (BT = DT.find((TT => TT[0] === Uw))) || void 0 === BT ? void 0 : BT[1]) && void 0 !== mT ? mT : null;
-       return Ww ? null : OT.hidden ? (0, zT.jsx)(YT.g, {
-         children: (0, zT.jsxs)(WT.d, {
-           as: "button",
-           level: 3,
-           surface: "hud",
-           type: "button",
-           className: "MapVoteChip",
-           "data-over-keys": "",
- ... (22 more removed lines; see GitHub link above)
+         });
+       return (0, kp.jsxs)("div", {
+         className: ap()("CreateCustomLobby", {
+           CreateCustomLobbySuccess: "Success" === Gp,
+           AdvancedMode: Ep
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1098-L1108` → after: `L257-L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L257-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/136.js#L257-L260) · [Before (L1098-L1108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/136.js#L1098-L1108)

```diff
-         style: null === Fw ? void 0 : {
-           top: Fw.top,
-           height: Fw.bottom - Fw.top
-         },
-         children: (0, zT.jsxs)(WT.d, {
-           level: 3,
-           surface: "hud",
-           ref: JT,
-           className: rT()("MapVoteStrip", LT, {
-             Touch: IT
-           }),
+         children: [(0, kp.jsx)(Lp.b, {
+           children: Wp(xp ? "homePage:createWorld" : "homePage:createCustomLobby")
+         }), "Success" === Gp && (0, kp.jsxs)("div", {
+           className: "CreateCustomLobbySuccessOverlay",
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1110-L1151` → after: `L262-L265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L262-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/136.js#L262-L265) · [Before (L1110-L1151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/136.js#L1110-L1151)

```diff
-             className: "MapVoteHeader",
-             children: [(0, zT.jsx)("span", {
-               className: "MapVoteTitle",
-               children: cT("clientGameLobby:voteTitle")
-             }), (0, zT.jsx)("span", {
-               className: "MapVoteHint",
-               children: cT("clientGameLobby:voteHint")
-             }), qT && (0, zT.jsx)(oT.c, {
-               title: cT("hyperMapVote:popupTitle"),
-               compact: !0,
-               analyticsClick: {
-                 id: "map_vote.get_hyper",
-                 value: "strip"
-               },
-               touchPressOn: "pointerup",
-               onClick: () => {
- ... (26 more removed lines; see GitHub link above)
+             className: "CreateCustomLobbySuccessTitle FullyFancyText AnimFadeInScaleUp",
+             children: [(0, kp.jsx)(yp.e, {
+               name: "check"
+             }), (0, kp.jsx)(dp.d, {})]
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1153-L1163` → after: `L267-L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L267-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/136.js#L267-L271) · [Before (L1153-L1163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/136.js#L1153-L1163)

```diff
-             className: "MapVoteCards",
-             hidden: Sw.pickerOpen,
-             style: {
-               "--map-cards": DT.length
-             },
-             children: DT.map(((TT, wT) => (0, zT.jsx)(Bw, {
-               map: TT,
-               chance: (0, xT.n)(DT, wT),
-               mine: Uw === TT[0],
-               onVote: TT => {
-                 bT.vote(TT), mw()
+             className: "CreateCustomLobbySuccessButtons AnimFadeInScaleUp",
+             children: (0, kp.jsx)(jp.m, {
+               padDefaultFocus: !0,
+               onClick: () => {
+                 (0, rp.j)("worldCreation"), cp((0, ip.c)(np, ep.baseOptions.name))
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1165-L1227` → after: `L273-L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L273-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/136.js#L273-L275) · [Before (L1165-L1227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/136.js#L1165-L1227)

```diff
-               showHeads: !IT,
-               imageDir: gT,
-               mutationLabel: eT(TT[3]),
-               addShown: Rw
-             }, TT[0])))
-           })]
-         })
-       })
-     }
- 
-     function Bw(TT) {
-       let {
-         map: wT,
-         chance: NT,
-         mine: yT,
-         onVote: xT,
- ... (47 more removed lines; see GitHub link above)
+               children: Wp("homePage:joinLobbyName", {
+                 lobbyName: ep.baseOptions.name
+               })
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1230-L1238` → after: `L278-L497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L278-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/136.js#L278-L497) · [Before (L1230-L1238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/136.js#L1230-L1238)

```diff
-         }), (0, zT.jsxs)("div", {
-           className: "MapVoteCardInfo",
-           children: [(0, zT.jsx)("span", {
-             className: "MapVoteCardName",
-             children: RT
-           }), (0, zT.jsxs)("span", {
-             className: "MapVoteCardVotes",
-             children: [DT.length, (0, zT.jsx)(GT.d, {
-               name: "user"
+         }), (0, kp.jsx)(Jp.c, {
+           locked: zo,
+           children: (0, kp.jsxs)("div", {
+             className: "CreateCustomLobbyFields",
+             children: [!Ep && Oo, Ep && (0, kp.jsxs)("div", {
+               className: "BloxdForm",
+               children: [(0, kp.jsx)("div", {
+                 className: "SectionTitle",
+                 children: Wp("customLobby:generalOptions")
+               }), (0, kp.jsxs)(Zp.b, {
+                 level: 2,
+                 className: "SectionBody",
+                 children: [Oo, (0, kp.jsx)(vp.i, {
+                   label: "customLobby:visibility",
+                   circleInfoText: Wp("customLobby:visibilityDescription"),
+                   disabled: "Enter" !== Gp,
+ ... (204 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1249-L1255` → after: `L501-L531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L501-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/136.js#L501-L531) · [Before (L1249-L1255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/136.js#L1249-L1255)

```diff
-           className: "MapVoteCardFooter",
-           children: [YT && (0, zT.jsx)(Fw, {
-             voters: DT
-           }), (0, zT.jsx)("span", {
-             className: "MapVoteCardChance",
-             children: BT("clientGameLobby:chance", {
-               percent: NT
+           className: "CreateCustomLobbyFooter",
+           children: [(0, kp.jsx)(jp.m, {
+             className: "CreateCustomLobbyButton",
+             padDefaultFocus: !0,
+             loading: "Enter" !== Gp,
+             onClick: () => {
+               !async function() {
+                 if ("Enter" === Gp) {
+                   wp("Loading"), Hp("");
+                   try {
+                     await bp.e.createCustomLobby(ep), wp("Success")
+                   } catch (pp) {
+                     Hp(pp.message), console.error(pp.message), wp("Enter")
+                   }
+                 }
+               }()
+ ... (15 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1264` → after: `L553-L554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L553-L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/136.js#L553-L554) · [Before (L1264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/136.js#L1264)

```diff
-         voters: wT
+         locked: op,
+         children: gp
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1266-L1275` → after: `L556-L565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L556-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/136.js#L556-L565) · [Before (L1266-L1275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/136.js#L1266-L1275)

```diff
-       const NT = (0, fT.m)("players");
-       return (0, zT.jsx)("span", {
-         className: "MapVoteCardHeads",
-         children: wT.slice(0, hw).map((TT => {
-           var wT;
-           const dT = null === (wT = NT.byId[TT]) || void 0 === wT ? void 0 : wT.cosmetics;
-           return dT && (0, zT.jsx)(BT.d, {
-             cosmetics: dT
-           }, TT)
-         }))
+       const Zp = (0, zp.useRef)(null),
+         ap = (0, Op.e)(Zp, "y");
+       return (0, Dp.jsx)("div", {
+         ref: Zp,
+         className: Tp()("CreateCustomLobbyBody", {
+           CreateCustomLobbyBodyMoreAbove: ap.before,
+           CreateCustomLobbyBodyMoreBelow: ap.after
+         }),
+         "data-pad-ignore": op || void 0,
+         children: gp
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1279` → after: `L569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/136.js#L569) · [Before (L1279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/136.js#L1279)

```diff
-   64148: (TT, wT, NT) => {
+   37602: (pp, op, gp) => {
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1281-L1283` → after: `L571-L572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L571-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/136.js#L571-L572) · [Before (L1281-L1283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/136.js#L1281-L1283)

```diff
-       g: () => WT,
-       d: () => FT,
-       e: () => BT
+       b: () => bp,
+       d: () => qp
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1285-L1294` → after: `L574-L582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L574-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/136.js#L574-L582) · [Before (L1285-L1294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/136.js#L1285-L1294)

```diff
-     var dT = NT(1318),
-       yT = NT.n(dT),
-       rT = NT(1763),
-       xT = NT(1501),
-       YT = NT(1828),
-       GT = NT(6490),
-       oT = NT(7354),
-       VT = NT(4103),
-       hT = NT(64150),
-       mT = NT(1513);
+     var Zp = gp(64),
+       Tp = gp(1840),
+       zp = gp(1521),
+       Op = gp(1962),
+       Dp = gp(6261),
+       ap = gp(7556),
+       Bp = gp(1607),
+       Ip = gp(1655),
+       lp = gp(1620);
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1298-L1304` → after: `L586-L590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L586-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/136.js#L586-L590) · [Before (L1298-L1304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/136.js#L1298-L1304)

```diff
-         titleId: wT,
-         title: NT,
-         meta: dT,
-         leading: oT,
-         className: hT,
-         children: WT,
-         footer: BT
+         loading: op,
+         schematics: gp,
+         onSchematicPicked: Zp,
+         selectedSchematicIdList: Tp = [],
+         disableAutoExport: ap
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1306-L1340` → after: `L592-L617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L592-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/136.js#L592-L617) · [Before (L1306-L1340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/136.js#L1306-L1340)

```diff
-       return (0, mT.jsx)(GT.e, {
-         close: VT.n,
-         togglePointerLock: !1,
-         className: "MatchBoardOverlay",
-         children: (0, mT.jsxs)(xT.d, {
-           as: "section",
-           level: 3,
-           surface: "page",
-           className: yT()("MatchBoard", hT),
-           role: "dialog",
-           "aria-modal": "true",
-           "aria-labelledby": wT,
-           children: [(0, mT.jsxs)("header", {
-             className: "MatchBoardHeader",
-             children: [oT, (0, mT.jsxs)("h2", {
-               id: wT,
- ... (19 more removed lines; see GitHub link above)
+       const {
+         t: Bp
+       } = (0, zp.D)();
+       return (0, lp.jsxs)("div", {
+         className: "SchematicList",
+         children: [op && (0, lp.jsx)(Op.d, {}), !op && 0 === gp.length && (0, lp.jsx)("div", {
+           className: "NoSchematicsText",
+           children: Bp("worldBuilder:noSavedSchematic")
+         }), !op && gp.map((pp => (0, lp.jsx)(Dp.e, {
+           source: {
+             type: "schematic",
+             schematic: pp
+           },
+           gameWidth: "25%",
+           useLongRatio: !0,
+           onClick: () => {
+ ... (10 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1346-L1352` → after: `L623-L625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L623-L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/136.js#L623-L625) · [Before (L1346-L1352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/136.js#L1346-L1352)

```diff
-         columns: wT,
-         teamStyle: NT,
-         rows: dT,
-         getRowKey: rT,
-         renderRow: YT,
-         className: GT,
-         card: VT = !1
+         ownedSchematics: op,
+         currentWorldSchematicId: gp,
+         onClose: Tp
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1354-L1372` → after: `L627-L664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L627-L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/136.js#L627-L664) · [Before (L1354-L1372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/136.js#L1354-L1372)

```diff
-       const hT = (0, mT.jsx)(oT.d, {
-         className: yT()("MatchBoardTable", {
-           Team: void 0 !== NT
-         }),
-         columns: wT,
-         rows: dT,
-         getRowKey: rT,
-         renderRow: YT
-       });
-       return VT ? (0, mT.jsx)(xT.d, {
-         level: 2,
-         surface: "content",
-         className: yT()("MatchBoardColumn", GT),
-         style: NT,
-         children: hT
-       }) : (0, mT.jsx)("div", {
- ... (3 more removed lines; see GitHub link above)
+       const {
+         t: Op
+       } = (0, zp.D)(), [Dp, jp] = (0, Zp.useState)(null);
+       return (0, lp.jsxs)("div", {
+         className: "SchematicListWindow",
+         children: [null === Dp && (0, lp.jsxs)(lp.Fragment, {
+           children: [(0, lp.jsx)(Ip.b, {
+             role: "heading",
+             "aria-level": 1,
+             children: Op("worldBuilder:schematicList")
+           }), (0, lp.jsxs)("div", {
+             className: "SchematicPopupBody",
+             children: [(0, lp.jsx)("h2", {
+               className: "SchematicPopupSubtitle",
+               children: Op("worldBuilder:clickSchematicForOptions")
+             }), (0, lp.jsx)(Bp.b, {
+ ... (22 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1378-L1385` → after: `L670-L672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L670-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/136.js#L670-L672) · [Before (L1378-L1385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/136.js#L1378-L1385)

```diff
-         playerId: wT,
-         name: NT,
-         mine: dT,
-         dead: rT,
-         values: xT,
-         lead: YT,
-         note: GT,
-         style: oT
+         ownedSchematics: op,
+         currentWorldSchematicId: gp,
+         onClose: Zp
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1387-L1390` → after: `L674-L678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L674-L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/136.js#L674-L678) · [Before (L1387-L1390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/136.js#L1387-L1390)

```diff
-       return (0, mT.jsxs)("tr", {
-         className: yT()({
-           Mine: dT,
-           Dead: rT
+       Tp.NotificationProvider.showCustomPopup({
+         body: pp => (0, lp.jsx)(jp, {
+           ownedSchematics: op,
+           currentWorldSchematicId: gp,
+           onClose: pp
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1392-L1408` → after: `L680-L682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L680-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/136.js#L680-L682) · [Before (L1392-L1408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/136.js#L1392-L1408)

```diff
-         style: oT,
-         children: [(0, mT.jsx)("td", {
-           children: (0, mT.jsxs)("span", {
-             className: "MatchBoardName",
-             children: [YT, (0, mT.jsx)(hT.b, {
-               playerId: wT
-             }), (0, mT.jsx)("span", {
-               className: "MatchBoardNameText",
-               children: NT
-             }), GT && (0, mT.jsx)("small", {
-               className: "MatchBoardNote",
-               children: GT
-             })]
-           })
-         }), xT.map(((TT, wT) => (0, mT.jsx)("td", {
-           children: TT
- ... (1 more removed lines; see GitHub link above)
+         middleScreenPopupClassName: "SchematicPopup",
+         onClose: Zp,
+         unlockPointerKey: "schematicListPopup"
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1412` → after: `L686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/136.js#L686) · [Before (L1412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/136.js#L1412)

```diff
-   64232: (TT, wT, NT) => {
+   7537: (pp, op, gp) => {
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1414` → after: `L688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/136.js#L688) · [Before (L1414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/136.js#L1414)

```diff
-       b: () => oT
+       e: () => bp
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1416` → after: `L690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/136.js#L690) · [Before (L1416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/136.js#L1416)

```diff
-     var dT = NT(1318),
+     var Zp = gp(1396),
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1418-L1421` → after: `L692-L698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L692-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/136.js#L692-L698) · [Before (L1418-L1421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/136.js#L1418-L1421)

```diff
-       rT = NT(1763),
-       xT = NT(1513);
-     const YT = 19,
-       GT = 2 * Math.PI * YT;
+       zp = gp(1875),
+       Op = gp(1962),
+       Dp = gp(5043),
+       ap = gp(848),
+       Bp = gp(4986),
+       Ip = gp(6288),
+       lp = gp(1620);
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1425-L1428` → after: `L702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/136.js#L702) · [Before (L1425-L1428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/136.js#L1425-L1428)

```diff
-         secondsLeft: wT,
-         totalSeconds: NT,
-         done: dT,
-         className: oT
+         game: op
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1430` → after: `L704-L707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L704-L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/136.js#L704-L707) · [Before (L1430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/136.js#L1430)

```diff
-       const VT = NT > 0 ? Math.min(1, wT / NT) : 0;
+       const gp = (0, ap.is99NightsCrazyGamesBundle)() ? "large" : "small",
+         Zp = (0, Bp.f)(op, gp),
+         bp = (0, Dp.c)(Zp),
+         jp = void 0 !== bp.blurhash;
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1432-L1452` → after: `L709-L724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L709-L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/136.js#L709-L724) · [Before (L1432-L1452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/136.js#L1432-L1452)

```diff
-         className: yT()("MatchCountdownRing", oT),
-         children: [(0, xT.jsxs)("svg", {
-           viewBox: "0 0 44 44",
-           children: [(0, xT.jsx)("circle", {
-             className: "MatchCountdownRingTrack",
-             cx: "22",
-             cy: "22",
-             r: YT
-           }), (0, xT.jsx)("circle", {
-             className: "MatchCountdownRingFill",
-             cx: "22",
-             cy: "22",
-             r: YT,
-             strokeDasharray: GT,
-             strokeDashoffset: GT * (1 - (dT ? 0 : VT))
-           })]
- ... (5 more removed lines; see GitHub link above)
+         className: "SchematicImageContainer",
+         children: [bp.isLoading && !jp && (0, lp.jsx)(Op.d, {
+           loaderType: "Secondary"
+         }), !bp.failed && (null !== bp.src || jp) && (0, lp.jsx)("div", {
+           className: Tp()("SchematicImage", Ip.j, {
+             SchematicImageFadeIn: bp.fadeIn && !jp
+           }),
+           style: (0, Ip.f)(bp),
+           children: (0, lp.jsx)(Ip.c, {
+             image: bp
+           })
+         }), bp.failed && (0, lp.jsx)("div", {
+           className: "SchematicImageError",
+           children: (0, lp.jsx)(zp.e, {
+             name: "face-dizzy"
+           })
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1457` → after: `L729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/136.js#L729) · [Before (L1457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/136.js#L1457)

```diff
-   64224: (TT, wT, NT) => {
+   7631: (pp, op, gp) => {
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1459` → after: `L731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/136.js#L731) · [Before (L1459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/136.js#L1459)

```diff
-       b: () => GT
+       d: () => ip
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1461-L1465` → after: `L733-L745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L733-L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/136.js#L733-L745) · [Before (L1461-L1465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/136.js#L1461-L1465)

```diff
-     var dT = NT(1763),
-       yT = NT(1501),
-       rT = NT(64232),
-       xT = NT(64150),
-       YT = NT(1513);
+     var Zp = gp(64),
+       Tp = gp(1396),
+       zp = gp.n(Tp),
+       Op = gp(7593),
+       Dp = gp(1962),
+       ap = gp(1521),
+       Bp = gp(5936),
+       Ip = gp(6059),
+       lp = gp(1875),
+       bp = gp(5942),
+       jp = gp(7634),
+       qp = gp(7642),
+       Cp = gp(1620);
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1469-L1473` → after: `L749-L753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L749-L753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/136.js#L749-L753) · [Before (L1469-L1473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/136.js#L1469-L1473)

```diff
-         killerId: wT,
-         eyebrow: NT,
-         title: GT,
-         detail: oT,
-         state: VT
+         folderName: op,
+         onTexturePackUpdated: Tp,
+         disabled: ip = !1,
+         maxFileSizeMb: Up,
+         packOwner: rp
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1475-L1488` → after: `L755-L823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L755-L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/136.js#L755-L823) · [Before (L1475-L1488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/136.js#L1475-L1488)

```diff
-       return (0, YT.jsxs)(yT.d, {
-         level: 3,
-         surface: "panel",
-         className: "MatchDeathKiller",
-         children: [null !== wT && (0, YT.jsx)("div", {
-           className: "MatchDeathHead",
-           children: (0, YT.jsx)(xT.b, {
-             playerId: wT
-           })
-         }), null === wT && (0, YT.jsx)("div", {
-           className: "MatchDeathHead MatchDeathSkull",
-           children: (0, YT.jsx)(dT.d, {
-             name: "skull"
-           })
+       const {
+         t: dp
+       } = (0, ap.D)(), [Vp, vp] = (0, Zp.useState)(!1), [Sp, Rp] = (0, Zp.useState)(null), [Fp, Ap] = (0, Zp.useState)(null), yp = (0, Zp.useRef)(null);
+       async function sp(pp) {
+         vp(!0);
+         try {
+           const op = await (0, Bp.o)(pp);
+           if ("customGame" === rp && (0, Ip.h)(op)) return void Rp(dp(Ip.c));
+           if (void 0 !== Up) {
+             const pp = JSON.stringify(op).length / 1048576;
+             if (pp > Up) return void Rp(dp("customTexturePack:packTooBig", {
+               size: pp.toFixed(1),
+               max: Up
+             }))
+           }
+           Rp(null), Ap(null), Tp(op), yp.current = op,
+ ... (53 more added lines; see GitHub link above)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1490-L1496` → after: `L825-L834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L825-L834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/136.js#L825-L834) · [Before (L1490-L1496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/136.js#L1490-L1496)

```diff
-           className: "MatchDeathWho",
-           children: [NT && (0, YT.jsx)("div", {
-             className: "MatchDeathEyebrow SmallTextBold",
-             children: NT
-           }), (0, YT.jsx)("div", {
-             className: "MatchDeathName FullyFancyText",
-             children: GT
+           ...Jp({
+             className: zp()("CustomTextureFolderUpload", {
+               ActiveDrag: kp,
+               Disabled: ip
+             })
+           }),
+           children: [(0, Cp.jsx)("input", {
+             ...Lp({
+               webkitdirectory: "true"
+             })
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1498-L1499` → after: `L836-L863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L836-L863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/136.js#L836-L863) · [Before (L1498-L1499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/136.js#L1498-L1499)

```diff
-             className: "MatchDeathDetail SmallTextBold",
-             children: oT
+             className: "CustomTextureFolderUploadLoading",
+             children: (0, Cp.jsx)(Dp.d, {})
+           }), !Vp && !kp && op && (0, Cp.jsxs)(Cp.Fragment, {
+             children: [(0, Cp.jsx)("div", {
+               className: "CustomTextureFolderUploadIcon Active",
+               children: (0, Cp.jsx)(lp.e, {
+                 name: "folder-image"
+               })
+             }), (0, Cp.jsx)("div", {
+               className: "CustomTextureFolderUploadInstructions Active",
+               children: op
+             })]
+           }), !Vp && (kp || !op) && (0, Cp.jsxs)(Cp.Fragment, {
+             children: [(0, Cp.jsx)("div", {
+               className: "CustomTextureFolderUploadIcon",
+               children: (0, Cp.jsx)(lp.e, {
+ ... (12 more added lines; see GitHub link above)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1509` → after: `L869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/136.js#L869) · [Before (L1509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/136.js#L1509)

```diff
-   64150: (TT, wT, NT) => {
+   7642: (pp, op, gp) => {
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1513-L1516` → after: `L923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/136.js#L923) · [Before (L1513-L1516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/136.js#L1513-L1516)

```diff
-       e: () => FT,
-       g: () => WT,
-       j: () => BT,
-       l: () => hT
+       f: () => ip
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1518-L1519` → after: `L925-L928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L925-L928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/136.js#L925-L928) · [Before (L1518-L1519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/136.js#L1518-L1519)

```diff
-     var dT = NT(78),
-       yT = NT(1318),
+     var Zp = gp(5936),
+       Tp = gp(2994),
+       zp = gp(64),
+       Op = gp(1396),
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1521-L1525` → after: `L930-L936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L930-L936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/136.js#L930-L936) · [Before (L1521-L1525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/136.js#L1521-L1525)

```diff
-       xT = NT(2541),
-       YT = NT(4026),
-       GT = NT(1501),
-       oT = NT(1487),
-       VT = NT(1513);
+       ap = gp(1607),
+       Bp = gp(1962),
+       Ip = gp(5932),
+       lp = gp(1840),
+       bp = gp(7631),
+       jp = gp(7646),
+       qp = gp(1620);
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1528-L1529` → after: `L939-L987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L939-L987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/136.js#L939-L987) · [Before (L1528-L1529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/136.js#L1528-L1529)

```diff
-       const TT = (0, xT.m)("hiddenPlayerNames");
-       return (0, dT.useCallback)((wT => "" === wT ? "" : (0, oT.f)(wT, TT)), [TT])
+       var pp;
+       const [, op] = (0, zp.useReducer)((pp => pp + 1), 0);
+ 
+       function gp(pp) {
+         Ip.c.setFromJson(pp, "player");
+         const gp = Ip.c.saveTexturePack(),
+           Zp = Ip.c.toJson();
+         gp.then((pp => {
+           pp && (0, jp.b)(Zp)
+         })), op()
+       }
+       async function Op(pp) {
+         if (Ip.c.getId() !== pp.metaData.id) {
+           if (Ip.c.getId() === Tp.o.CUSTOM && Ip.c.getFromFolderName()) {
+             const pp = lp.NotificationProvider.showPromptPopup({
+               title: "settingsMenu:loseChangesTitle",
+ ... (33 more added lines; see GitHub link above)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1535` → after: `L992-L995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L992-L995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/136.js#L992-L995) · [Before (L1535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/136.js#L1535)

```diff
-         playerId: NT
+         id: op,
+         isSelected: gp,
+         setSelected: Op,
+         disabled: Ip = !1
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1537-L1539` → after: `L997-L1031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L997-L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/136.js#L997-L1031) · [Before (L1537-L1539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/136.js#L1537-L1539)

```diff
-       const dT = null === (wT = (0, xT.m)("players").byId[NT]) || void 0 === wT ? void 0 : wT.cosmetics;
-       return (0, VT.jsx)(YT.d, {
-         cosmetics: null !== dT && void 0 !== dT ? dT : {}
+       const [lp, bp] = (0, zp.useState)(!0), [jp, Cp] = (0, zp.useState)(""), [ip, Up] = (0, zp.useState)(""), [rp, dp] = (0, zp.useState)(""), Vp = (0, zp.useRef)({});
+       return (0, zp.useEffect)((() => {
+         (0, Zp.l)(op).then((pp => {
+           var op;
+           pp && (Vp.current = pp, bp(!1), Cp(Vp.current.metaData.name), Up(Vp.current.metaData.author), dp(null !== (op = Vp.current.metaData.previewImage) && void 0 !== op ? op : ""))
+         })).catch((pp => {
+           console.warn(`Failed to fetch texture pack ${op}`, pp)
+         }))
+       }), [op]), (0, qp.jsxs)(ap.b, {
+         level: 3,
+         "data-pad-focusable": !0,
+         "aria-disabled": Ip || void 0,
+         className: Dp()("TexturePack", {
+           Selected: gp,
+           Custom: op === Tp.o.CUSTOM,
+           Disabled: Ip
+ ... (19 more added lines; see GitHub link above)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1543-L1544` → after: `L1044-L1048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R1044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L1044-L1048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/136.js#L1044-L1048) · [Before (L1543-L1544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/136.js#L1543-L1544)

```diff
-     function WT() {
-       return (0, xT.i)("players", (TT => TT.localId))
+     function zp(pp, op) {
+       let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+       const Zp = {};
+       for (const Tp in gp) Zp[Tp] = `\0${Tp}\0`;
+       return pp(op, Zp).replace(/\0(\w+)\0/g, ((pp, op) => gp[op]))
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1547-L1548` → after: `L1051-L1088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R1051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L1051-L1088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/136.js#L1051-L1088) · [Before (L1547-L1548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/136.js#L1547-L1548)

```diff
-     function BT() {
-       return (0, xT.i)("connectedGame", (TT => TT.replay))
+     function Op(pp) {
+       return null === pp.file ? null : pp.line > 0 ? `${pp.file}:${pp.line}` : pp.file
+     }
+ 
+     function Dp(pp) {
+       const op = new Map(pp.map((pp => [ap(pp).join("."), pp])));
+       if (0 === op.size) return [];
+       const gp = Ip([...op.values()]);
+       return 0 === gp[0].length ? [] : gp
+     }
+ 
+     function ap(pp) {
+       return Tp.map((op => op(pp)))
+     }
+     const Bp = Tp.map((pp => new Set(Zp.d.map(pp)).size));
+ 
+ ... (22 more added lines; see GitHub link above)
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1555-L1557` → after: `L1107-L1109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R1107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L1107-L1109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/136.js#L1107-L1109) · [Before (L1555-L1557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/136.js#L1555-L1557)

```diff
-         label: dT,
-         gold: yT = !1,
-         surface: xT
+         onChange: gp,
+         showAll: Tp,
+         disabled: Ip = !1
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1559-L1570` → after: `L1111-L1137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R1111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L1111-L1137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/136.js#L1111-L1137) · [Before (L1559-L1570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/136.js#L1559-L1570)

```diff
-       return (0, VT.jsxs)(GT.d, {
-         level: 2,
-         surface: xT,
-         className: "MatchStat",
-         children: [(0, VT.jsxs)("b", {
-           className: rT()("FullyFancyText", {
-             Gold: yT
-           }),
-           children: [wT, NT]
-         }), (0, VT.jsx)("span", {
-           className: "SmallTextBold",
-           children: dT
+       const {
+         t: lp
+       } = (0, ap.D)();
+       return (0, Bp.jsxs)("div", {
+         className: zp()("BloxdForm GamemodeForm", {
+           BasicOptions: !Tp
+         }),
+         children: [(0, Bp.jsx)("div", {
+           className: "SectionTitle",
+           children: lp("classic:defaultGamemode")
+         }), (0, Bp.jsx)(Zp.b, {
+           level: 2,
+           className: "SectionBody",
+           children: Op.C.map((pp => Tp || (0, Op.y)(pp) ? (0, Bp.jsx)("button", {
+             type: "button",
+             className: zp()("WorldGamemode", {
+ ... (11 more added lines; see GitHub link above)
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1579-L1581` → after: `L1151-L1178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R1151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L1151-L1178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/136.js#L1151-L1178) · [Before (L1579-L1581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/136.js#L1579-L1581)

```diff
-       return (0, VT.jsx)("div", {
-         className: "MatchResultsTitle FullyFancyText",
-         children: wT
+       const {
+         t: jp
+       } = (0, ap.D)();
+       return (0, Bp.jsxs)("div", {
+         className: zp()("BloxdForm MapTypeForm", {
+           BasicOptions: !Ip
+         }),
+         children: [(0, Bp.jsx)("div", {
+           className: "SectionTitle",
+           children: jp("customLobby:mapType")
+         }), (0, Bp.jsx)(Zp.b, {
+           level: 2,
+           className: "SectionBody",
+           children: op.map((pp => Ip || (0, Op.A)(pp) ? (0, Bp.jsx)("button", {
+             type: "button",
+             className: zp()("MapType", {
+ ... (12 more added lines; see GitHub link above)
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1585-L1599` → after: `L1182-L1184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R1182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L1182-L1184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/136.js#L1182-L1184) · [Before (L1585-L1599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/136.js#L1585-L1599)

```diff
-   64216: (TT, wT, NT) => {
-     NT.d(wT, {
-       c: () => rT
-     });
-     var dT = NT(78),
-       yT = NT(4103);
- 
-     function rT(TT) {
-       (0, dT.useEffect)((() => {
-         if (!TT) return;
-         const wT = (0, yT.N)(yT.F);
-         return () => {
-           wT(), (0, yT.m)()
-         }
-       }), [TT])
+   7649: (pp, op, gp) => {
+     function Zp(pp, op) {
+       return Op(pp, op)
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1611` → after: `L1188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R1188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L1188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/136.js#L1188) · [Before (L1611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/136.js#L1611)

```diff
-       return TT >= wT - yT
+       return Op(zp(pp), zp(op))
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1614-L1623` → after: `L1191-L1202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R1191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L1191-L1202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/136.js#L1191-L1202) · [Before (L1614-L1623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/136.js#L1614-L1623)

```diff
-     function xT(TT, wT) {
-       var NT;
-       const yT = (0, dT.useRef)(performance.now()),
-         xT = (0, dT.useRef)(wT);
-       !wT && xT.current && (yT.current = performance.now()), xT.current = wT;
-       const YT = (0, dT.useRef)(null);
-       return TT && rT(TT.at, yT.current) && (YT.current = {
-         diedAt: yT.current,
-         wire: TT.wire
-       }), (null === (NT = YT.current) || void 0 === NT ? void 0 : NT.diedAt) === yT.current ? YT.current.wire : null
+     function zp(pp) {
+       var op, gp, Zp, Tp, zp;
+       return {
+         textureOverrides: null !== (op = pp.textureOverrides) && void 0 !== op ? op : {},
+         modelOverrides: null !== (gp = pp.modelOverrides) && void 0 !== gp ? gp : {},
+         skyBoxes: null !== (Zp = pp.skyBoxes) && void 0 !== Zp ? Zp : {},
+         customCss: null !== (Tp = pp.customCss) && void 0 !== Tp ? Tp : {
+           fontFaces: [],
+           classStyles: {}
+         },
+         animations: null !== (zp = pp.animations) && void 0 !== zp ? zp : {}
+       }
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1638` → after: `L1206-L1211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R1206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L1206-L1211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/136.js#L1206-L1211) · [Before (L1638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/136.js#L1638)

```diff
-       (0, dT.c)(null === wT ? null : TT, wT, yT)
+       if (pp === op) return !0;
+       if ("object" !== typeof pp || "object" !== typeof op || null === pp || null === op || Array.isArray(pp) !== Array.isArray(op)) return !1;
+       const gp = pp,
+         Zp = op,
+         Tp = Object.keys(gp);
+       return Tp.length === Object.keys(Zp).length && Tp.every((pp => Object.prototype.hasOwnProperty.call(Zp, pp) && Op(gp[pp], Zp[pp])))
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1644-L1690` → after: `L1216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R1216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L1216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/136.js#L1216) · [Before (L1644-L1690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/136.js#L1644-L1690)

```diff
-     });
-     var dT = NT(78),
-       yT = NT(37589),
-       rT = NT(32),
-       xT = NT(2230);
- 
-     function YT(TT, wT, NT, YT) {
-       const GT = (0, dT.useRef)(YT);
-       GT.current = YT, (0, dT.useLayoutEffect)((() => {
-         if (!TT) return;
-         const {
-           offsetVar: wT,
-           gapRem: dT,
-           find: YT,
-           watch: oT
-         } = NT, VT = TT => {
- ... (31 more removed lines; see GitHub link above)
+     })
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1692` → after: `L1218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R1218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L1218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/136.js#L1218) · [Before (L1692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/136.js#L1692)

```diff
-   64207: (TT, wT, NT) => {
+   7646: (pp, op, gp) => {
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1694` → after: `L1220-L1221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R1220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L1220-L1221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/136.js#L1220-L1221) · [Before (L1694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/136.js#L1694)

```diff
-       b: () => yT
+       b: () => Op,
+       e: () => Dp
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1696` → after: `L1223-L1225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R1223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L1223-L1225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/136.js#L1223-L1225) · [Before (L1696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/136.js#L1696)

```diff
-     var dT = NT(78);
+     var Zp = gp(2994),
+       Tp = gp(7649);
+     let zp = null;
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1699-L1737` → after: `L1228-L1229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R1228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L1228-L1229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/136.js#L1228-L1229) · [Before (L1699-L1737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/136.js#L1699-L1737)

```diff
-       const [wT, NT] = (0, dT.useReducer)((TT => TT + 1), 0);
-       (0, dT.useEffect)((() => {
-         const wT = TT - performance.now();
-         if (0 === TT || wT <= 0) return;
-         const dT = window.setTimeout(NT, Math.ceil(wT));
-         return () => {
-           window.clearTimeout(dT)
-         }
-       }), [TT, wT])
-     }
-   },
-   40089: (TT, wT, NT) => {
-     NT.d(wT, {
-       e: () => yT,
-       h: () => rT
-     });
- ... (23 more removed lines; see GitHub link above)
+       zp = {
+         pack: pp.metaData.id === Zp.e ? null : pp
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1742-L1745` → after: `L1234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R1234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L1234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/136.js#L1234) · [Before (L1742-L1745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/136.js#L1742-L1745)

```diff
-       const [wT, NT] = (0, dT.useState)((() => TT.get()));
-       return (0, dT.useEffect)((() => (NT(TT.get()), TT.subscribe((() => {
-         NT(TT.get())
-       })))), [TT]), wT
+       return !(null === zp || !(0, Tp.c)(zp.pack, pp)) && (zp = null, !0)
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1748-L1765` → after: `L1237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R1237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L1237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/136.js#L1237) · [Before (L1748-L1765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/136.js#L1748-L1765)

```diff
-   64143: (TT, wT, NT) => {
-     NT.d(wT, {
-       e: () => YT,
-       f: () => rT,
-       h: () => xT,
-       k: () => dT,
-       n: () => yT
-     });
-     const dT = "lobbyMapVote";
- 
-     function yT(TT, wT) {
-       const NT = TT.reduce(((TT, wT) => TT + wT[5]), 0);
-       return 0 === NT ? 0 === TT.length ? 0 : Math.round(100 / TT.length) : Math.round(TT[wT][5] / NT * 100)
-     }
-     const rT = "lobbyMapAdd",
-       xT = "lobbyMapAddShown",
- ... (2 more removed lines; see GitHub link above)
+   37600: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/137.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/137.js` (73 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L4-L17` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/137.js#L4-L5) · [Before (L4-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/137.js#L4-L17)

```diff
-   7374: (TT, wT, NT) => {
-     NT.d(wT, {
-       c: () => mT,
-       f: () => hT,
-       j: () => WT
-     });
-     var dT = NT(1501),
-       yT = (NT(7383), NT(1414)),
-       rT = NT(1318),
-       xT = NT.n(rT),
-       YT = NT(1734),
-       GT = (NT(78), NT(6327)),
-       oT = NT(1763),
-       VT = NT(1513);
+   7603: (pp, op, gp) => {
+     var Zp = gp(7610);
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L19-L54` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/137.js#L7) · [Before (L19-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/137.js#L19-L54)

```diff
-     function hT(TT) {
-       let {
-         children: wT,
-         label: NT,
-         className: rT,
-         circleInfoText: GT,
-         disabled: hT,
-         onLabelClick: mT
-       } = TT;
-       const {
-         t: WT
-       } = (0, yT.G)(), BT = (0, VT.jsxs)(dT.d, {
-         level: 2,
-         surface: "panel",
-         className: xT()("Label", {
-           ClickableLabel: void 0 !== mT
- ... (20 more removed lines; see GitHub link above)
+     function Tp() {}
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L56-L79` → after: `L9-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L9-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/137.js#L9-L16) · [Before (L56-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/137.js#L56-L79)

```diff
-     function mT(TT) {
-       let {
-         checked: wT,
-         setChecked: NT,
-         disabled: yT = !1
-       } = TT;
-       return (0, VT.jsx)(dT.d, {
-         level: 2,
-         surface: "panel",
-         className: "OtherInput ClickableOtherInput",
-         "data-pad-focusable": !0,
-         "aria-disabled": yT || void 0,
-         onClick: TT => {
-           yT || NT(!wT)
-         },
-         children: (0, VT.jsx)(GT.e, {
- ... (8 more removed lines; see GitHub link above)
+     function zp() {}
+     zp.resetWarningCache = Tp, pp.exports = function() {
+       function pp(pp, op, gp, Tp, zp, Op) {
+         if (Op !== Zp) {
+           var Dp = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
+           throw Dp.name = "Invariant Violation", Dp
+         }
+       }
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L81-L101` → after: `L18-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L18-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/137.js#L18-L45) · [Before (L81-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/137.js#L81-L101)

```diff
-     function WT(TT) {
-       let {
-         checked: wT,
-         setChecked: NT,
-         disabled: dT
-       } = TT;
-       return (0, VT.jsx)("div", {
-         className: xT()("SwitchContainer", {
-           SwitchContainerDisabled: dT
-         }),
-         onClick: () => {
-           dT || NT(!wT)
-         },
-         children: (0, VT.jsx)(GT.e, {
-           checked: wT,
-           onChange: TT => {
- ... (5 more removed lines; see GitHub link above)
+       function op() {
+         return pp
+       }
+       pp.isRequired = pp;
+       var gp = {
+         array: pp,
+         bigint: pp,
+         bool: pp,
+         func: pp,
+         number: pp,
+         object: pp,
+         string: pp,
+         symbol: pp,
+         any: pp,
+         arrayOf: op,
+         element: pp,
+ ... (12 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L104-L207` → after: `L48-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L48-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/137.js#L48-L49) · [Before (L104-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/137.js#L104-L207)

```diff
-   7387: (TT, wT, NT) => {
-     NT.d(wT, {
-       e: () => VT
-     });
-     var dT = NT(1318),
-       yT = NT.n(dT),
-       rT = NT(6587),
-       xT = NT(1414),
-       YT = NT(1501),
-       GT = NT(1513);
-     const oT = [...rT.l, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];
- 
-     function VT(TT) {
-       const {
-         disabled: wT,
-         hideWrapper: NT
- ... (88 more removed lines; see GitHub link above)
+   7600: (pp, op, gp) => {
+     pp.exports = gp(7603)()
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L209-L252` → after: `L51-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L51-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/137.js#L51-L52) · [Before (L209-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/137.js#L209-L252)

```diff
-   7405: (TT, wT, NT) => {
-     NT.d(wT, {
-       c: () => oT
-     });
-     var dT = NT(1318),
-       yT = NT.n(dT),
-       rT = NT(1414),
-       xT = NT(1763),
-       YT = NT(1513);
- 
-     function GT(TT) {
-       let {
-         textKey: wT,
-         allowed: NT
-       } = TT;
-       const {
- ... (28 more removed lines; see GitHub link above)
+   7610: pp => {
+     pp.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L254` → after: `L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/137.js#L54) · [Before (L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/137.js#L254)

```diff
-   7399: (TT, wT, NT) => {
+   37602: (pp, op, gp) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L256-L257` → after: `L56-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L56-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/137.js#L56-L57) · [Before (L256-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/137.js#L256-L257)

```diff
-       d: () => MT,
-       g: () => uT
+       b: () => bp,
+       d: () => qp
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L259-L303` → after: `L59-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L59-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/137.js#L59-L67) · [Before (L259-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/137.js#L259-L303)

```diff
-     var dT = NT(78),
-       yT = NT(1318),
-       rT = NT.n(yT),
-       xT = NT(93),
-       YT = NT(3786),
-       GT = NT(1414),
-       oT = NT(7374),
-       VT = NT(1763),
-       hT = NT(1725),
-       mT = NT(1828),
-       WT = NT(6542),
-       BT = NT(7405),
-       FT = NT(1513);
- 
-     function RT(TT) {
-       return (0, xT.createPortal)((0, FT.jsx)(hT.b, {
- ... (29 more removed lines; see GitHub link above)
+     var Zp = gp(64),
+       Tp = gp(1840),
+       zp = gp(1521),
+       Op = gp(1962),
+       Dp = gp(6261),
+       ap = gp(7556),
+       Bp = gp(1607),
+       Ip = gp(1655),
+       lp = gp(1620);
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L307` → after: `L71-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L71-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/137.js#L71-L75) · [Before (L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/137.js#L307)

```diff
-         onAnswer: wT
+         loading: op,
+         schematics: gp,
+         onSchematicPicked: Zp,
+         selectedSchematicIdList: Tp = [],
+         disableAutoExport: ap
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L356-L361` → after: `L79-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L79-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/137.js#L79-L88) · [Before (L356-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/137.js#L356-L361)

```diff
-       } = (0, GT.G)(), [wT, NT] = (0, dT.useState)(!1);
-       return (0, FT.jsxs)(FT.Fragment, {
-         children: [(0, FT.jsxs)(mT.W, {
-           className: "PublishingPolicyLink",
-           onClick: () => {
-             NT(!0)
+       } = (0, zp.D)();
+       return (0, lp.jsxs)("div", {
+         className: "SchematicList",
+         children: [op && (0, lp.jsx)(Op.d, {}), !op && 0 === gp.length && (0, lp.jsx)("div", {
+           className: "NoSchematicsText",
+           children: Bp("worldBuilder:noSavedSchematic")
+         }), !op && gp.map((pp => (0, lp.jsx)(Dp.e, {
+           source: {
+             type: "schematic",
+             schematic: pp
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L363-L368` → after: `L90-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L90-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/137.js#L90-L93) · [Before (L363-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/137.js#L363-L368)

```diff
-           children: [(0, FT.jsx)(VT.d, {
-             name: "shield-halved"
-           }), " ", TT("worldBuilder:publishingPolicy")]
-         }), wT && (0, FT.jsx)(RT, {
-           close: () => {
-             NT(!1)
+           gameWidth: "25%",
+           useLongRatio: !0,
+           onClick: () => {
+             Zp(pp)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L370-L455` → after: `L95-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L95-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/137.js#L95-L102) · [Before (L370-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/137.js#L370-L455)

```diff
-           body: (0, FT.jsx)(hT.g, {
-             className: "PublishingPolicyPopup",
-             title: "worldBuilder:publishingPolicy",
-             children: (0, FT.jsx)(DT, {})
-           })
-         })]
-       })
-     }
-   },
-   7372: (TT, wT, NT) => {
-     NT.d(wT, {
-       l: () => fw,
-       d: () => uw,
-       h: () => Mw,
-       p: () => kw
-     });
- ... (70 more removed lines; see GitHub link above)
+           isSelected: Tp.includes(pp.schematicId),
+           hideCcu: !0,
+           hideFavourites: !0,
+           showPublishedChip: !0,
+           hideUnpublishedChip: !0,
+           disabled: pp.isAutoExported && ap,
+           disabledReason: "worldBuilder:autoExportDisabled"
+         }, pp.schematicId)))]
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L461-L492` → after: `L108-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L108-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/137.js#L108-L110) · [Before (L461-L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/137.js#L461-L492)

```diff
-         label: wT,
-         caption: NT,
-         disabled: dT,
-         children: yT
-       } = TT;
-       return (0, uT.jsxs)("div", {
-         className: WT()("ManageField", {
-           ManageFieldDisabled: dT
-         }),
-         children: [(0, uT.jsxs)("div", {
-           className: "ManageFieldText",
-           children: [(0, uT.jsx)("div", {
-             className: "ManageFieldLabel",
-             children: wT
-           }), (0, uT.jsx)("div", {
-             className: "ManageFieldCaption",
- ... (16 more removed lines; see GitHub link above)
+         ownedSchematics: op,
+         currentWorldSchematicId: gp,
+         onClose: Tp
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L496-L650` → after: `L114-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L114-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/137.js#L114-L136) · [Before (L496-L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/137.js#L496-L650)

```diff
-       } = (0, YT.G)(), oT = !rT, VT = {
-         tpRequests: {
-           isEnabled: () => !dT.disableTpRequests,
-           PU: TT => yT("disableTpRequests", !TT)
-         },
-         spawnProtection: {
-           isEnabled: () => !dT.disableSpawnProtection,
-           PU: TT => yT("disableSpawnProtection", !TT)
-         },
-         spawnReset: {
-           isEnabled: () => !!dT.enableSpawnReset,
-           PU: TT => yT("enableSpawnReset", TT)
-         },
-         smpMarketplace: {
-           isEnabled: () => !!dT.enableSmpMarketplace,
-           PU: TT => yT("enableSmpMarketplace", TT)
- ... (139 more removed lines; see GitHub link above)
+       } = (0, zp.D)(), [Dp, jp] = (0, Zp.useState)(null);
+       return (0, lp.jsxs)("div", {
+         className: "SchematicListWindow",
+         children: [null === Dp && (0, lp.jsxs)(lp.Fragment, {
+           children: [(0, lp.jsx)(Ip.b, {
+             role: "heading",
+             "aria-level": 1,
+             children: Op("worldBuilder:schematicList")
+           }), (0, lp.jsxs)("div", {
+             className: "SchematicPopupBody",
+             children: [(0, lp.jsx)("h2", {
+               className: "SchematicPopupSubtitle",
+               children: Op("worldBuilder:clickSchematicForOptions")
+             }), (0, lp.jsx)(Bp.b, {
+               level: 2,
+               className: "SchematicPopupSchematicListContainer",
+ ... (7 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L654-L663` → after: `L140-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L140-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/137.js#L140-L148) · [Before (L654-L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/137.js#L654-L663)

```diff
-         }), (0, uT.jsx)(fT, {
-           icon: "layer-group",
-           title: GT("worldBuilder:pluginsSection"),
-           disabled: !xT,
-           children: (0, uT.jsx)(DT.e, {
-             callbacks: VT,
-             disabled: oT,
-             advancedMode: !0,
-             hideWrapper: !0
-           })
+         }), null !== Dp && (0, lp.jsx)(ap.l, {
+           schematic: Dp,
+           inSourceWorld: Dp.schematicId === gp,
+           onSchematicUpdate: pp => {
+             jp(pp)
+           },
+           onClose: () => {
+             jp(null), Tp()
+           }
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L750-L1736` → after: `L155-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L155-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/137.js#L155-L157) · [Before (L750-L1736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/137.js#L750-L1736)

```diff
-         schematicId: NT,
-         hasReadUploadPolicy: yT,
-         onPolicyValidationError: GT,
-         onThumbnailReady: oT
-       } = TT;
-       const {
-         t: mT
-       } = (0, YT.G)(), [BT, FT] = (0, dT.useState)(null), [RT, ST] = (0, dT.useState)(""), [AT, DT] = (0, dT.useState)(""), [MT, fT] = (0, dT.useState)(!0), [kT, XT] = (0, dT.useState)(!1), UT = (0, dT.useRef)(!1), [lT, bT] = (0, dT.useState)(null), [gT, eT] = (0, dT.useState)(!1 … [truncated]
-         getRootProps: PT,
-         getInputProps: qT,
-         isDragActive: pT
-       } = (0, iT.b)({
-         accept: {
-           "image/*": nT
-         },
-         multiple: !1,
- ... (971 more removed lines; see GitHub link above)
+         ownedSchematics: op,
+         currentWorldSchematicId: gp,
+         onClose: Zp
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L1739-L1985` → after: `L160-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L160-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/137.js#L160-L167) · [Before (L1739-L1985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/137.js#L1739-L1985)

```diff
-         body: TT => (0, uT.jsx)(fw, {
-           schematic: wT,
-           onSchematicUpdate: NT,
-           onClose: TT,
-           inSourceWorld: rT,
-           presetGameCategory: xT
-         }),
-         middleScreenPopupClassName: "SchematicPopup",
-         onClose: dT,
-         unlockPointerKey: "schematicPagePopup"
-       })
-     }
-   },
-   7390: (TT, wT, NT) => {
-     NT.d(wT, {
-       c: () => RT
- ... (231 more removed lines; see GitHub link above)
+         body: pp => (0, lp.jsx)(jp, {
+           ownedSchematics: op,
+           currentWorldSchematicId: gp,
+           onClose: pp
+         }),
+         middleScreenPopupClassName: "SchematicPopup",
+         onClose: Zp,
+         unlockPointerKey: "schematicListPopup"
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L2006` → after: `L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/137.js#L171) · [Before (L2006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/137.js#L2006)

```diff
-   7475: (TT, wT, NT) => {
+   7537: (pp, op, gp) => {
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L2008` → after: `L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/137.js#L173) · [Before (L2008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/137.js#L2008)

```diff
-       c: () => DT
+       e: () => bp
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L2010-L2050` → after: `L175-L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L175-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/137.js#L175-L183) · [Before (L2010-L2050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/137.js#L2010-L2050)

```diff
-     var dT = NT(78),
-       yT = NT(136),
-       rT = NT(741),
-       xT = NT(714),
-       YT = NT(3786),
-       GT = NT(1926),
-       oT = NT(26),
-       VT = NT(2496),
-       hT = NT(1876),
-       mT = NT(2918),
-       WT = NT(1720),
-       BT = NT(2051),
-       FT = NT(1337),
-       RT = NT(1891),
-       ST = NT(7410);
- 
- ... (25 more removed lines; see GitHub link above)
+     var Zp = gp(1396),
+       Tp = gp.n(Zp),
+       zp = gp(1875),
+       Op = gp(1962),
+       Dp = gp(5043),
+       ap = gp(848),
+       Bp = gp(4986),
+       Ip = gp(6288),
+       lp = gp(1620);
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L2055-L2153` → after: `L187-L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L187-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/137.js#L187-L211) · [Before (L2055-L2153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/137.js#L2055-L2153)

```diff
-         onNavigateAway: DT,
-         inSourceWorld: MT = !1,
-         canManage: uT = !0,
-         presetGameCategory: fT = null
-       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-       const {
-         userContext: kT
-       } = (0, FT.b)(), XT = (0, RT.useNavigatePreserveSearch)(), [UT, lT] = (0, dT.useState)({
-         ...TT,
-         gameCategory: null !== fT && void 0 !== fT ? fT : TT.gameCategory
-       }), [bT, gT] = (0, dT.useState)("Enter"), [eT, LT] = (0, dT.useState)(void 0), [ET, iT] = (0, dT.useState)(!1), cT = (0, dT.useRef)(AT(TT, TT.gamePublished)), KT = (0, dT.useRef)(void 0), jT = "Enter" === bT, PT = null !== (wT = null === (NT = (0, ST.c)(uT).eligibility) ||  … [truncated]
- 
-       function sT(TT, wT) {
-         lT((NT => ({
-           ...NT,
-           [TT]: wT
- ... (83 more removed lines; see GitHub link above)
+         game: op
+       } = pp;
+       const gp = (0, ap.is99NightsCrazyGamesBundle)() ? "large" : "small",
+         Zp = (0, Bp.f)(op, gp),
+         bp = (0, Dp.c)(Zp),
+         jp = void 0 !== bp.blurhash;
+       return (0, lp.jsxs)("div", {
+         className: "SchematicImageContainer",
+         children: [bp.isLoading && !jp && (0, lp.jsx)(Op.d, {
+           loaderType: "Secondary"
+         }), !bp.failed && (null !== bp.src || jp) && (0, lp.jsx)("div", {
+           className: Tp()("SchematicImage", Ip.j, {
+             SchematicImageFadeIn: bp.fadeIn && !jp
+           }),
+           style: (0, Ip.f)(bp),
+           children: (0, lp.jsx)(Ip.c, {
+ ... (9 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L2156` → after: `L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/137.js#L214) · [Before (L2156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/137.js#L2156)

```diff
-   7459: (TT, wT, NT) => {
+   7631: (pp, op, gp) => {
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L2158` → after: `L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/137.js#L216) · [Before (L2158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/137.js#L2158)

```diff
-       c: () => RT
+       d: () => ip
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L2160-L2161` → after: `L218-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L218-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/137.js#L218-L219) · [Before (L2160-L2161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/137.js#L2160-L2161)

```diff
-     var dT = NT(78),
-       yT = NT(1318),
+     var Zp = gp(64),
+       Tp = gp(1396),
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L2163-L2172` → after: `L221-L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L221-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/137.js#L221-L230) · [Before (L2163-L2172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/137.js#L2163-L2172)

```diff
-       xT = NT(7414),
-       YT = NT(1842),
-       GT = NT(1414),
-       oT = NT(5705),
-       VT = NT(5839),
-       hT = NT(1763),
-       mT = NT(5707),
-       WT = NT(7462),
-       BT = NT(7465),
-       FT = NT(1513);
+       Op = gp(7593),
+       Dp = gp(1962),
+       ap = gp(1521),
+       Bp = gp(5936),
+       Ip = gp(6059),
+       lp = gp(1875),
+       bp = gp(5942),
+       jp = gp(7634),
+       qp = gp(7642),
+       Cp = gp(1620);
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L2184` → after: `L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/137.js#L242) · [Before (L2184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/137.js#L2184)

```diff
-       } = (0, GT.G)(), [MT, uT] = (0, dT.useState)(!1), [fT, kT] = (0, dT.useState)(null), [XT, UT] = (0, dT.useState)(null), lT = (0, dT.useRef)(null);
+       } = (0, ap.D)(), [Vp, vp] = (0, Zp.useState)(!1), [Sp, Rp] = (0, Zp.useState)(null), [Fp, Ap] = (0, Zp.useState)(null), yp = (0, Zp.useRef)(null);
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L2188-L2189` → after: `L246-L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L246-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/137.js#L246-L247) · [Before (L2188-L2189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/137.js#L2188-L2189)

```diff
-           const wT = await (0, oT.p)(TT);
-           if ("customGame" === AT && (0, VT.m)(wT)) return void kT(DT(VT.d));
+           const op = await (0, Bp.o)(pp);
+           if ("customGame" === rp && (0, Ip.h)(op)) return void Rp(dp(Ip.c));
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L2200` → after: `L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/137.js#L258) · [Before (L2200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/137.js#L2200)

```diff
-               dT && Promise.all([NT.e(280), NT.e(279)]).then((() => NT(37620))).then((NT => {
+               Zp && Promise.all([gp.e(287), gp.e(286)]).then((() => gp(38626))).then((gp => {
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L2215-L2217` → after: `L273-L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L273-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/137.js#L273-L275) · [Before (L2215-L2217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/137.js#L2215-L2217)

```diff
-           if (wT instanceof mT.e) {
-             const TT = "customTexturePack:invalidPack" !== wT.translationKey || (0, BT.e)() ? wT.translationKey : "customTexturePack:invalidPackZip";
-             kT((0, WT.l)(DT, TT, wT.params))
+           if (op instanceof bp.d) {
+             const pp = "customTexturePack:invalidPack" !== op.translationKey || (0, qp.d)() ? op.translationKey : "customTexturePack:invalidPackZip";
+             Rp((0, jp.m)(dp, pp, op.params))
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L2228` → after: `L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/137.js#L286) · [Before (L2228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/137.js#L2228)

```diff
-       } = (0, xT.b)({
+       } = (0, Op.d)({
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L2264` → after: `L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/137.js#L322) · [Before (L2264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/137.js#L2264)

```diff
-             children: (0, FT.jsx)(YT.b, {})
+             children: (0, Cp.jsx)(Dp.d, {})
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L2268` → after: `L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/137.js#L326) · [Before (L2268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/137.js#L2268)

```diff
-               children: (0, FT.jsx)(hT.d, {
+               children: (0, Cp.jsx)(lp.e, {
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L2278` → after: `L336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/137.js#L336) · [Before (L2278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/137.js#L2278)

```diff
-               children: (0, FT.jsx)(hT.d, {
+               children: (0, Cp.jsx)(lp.e, {
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L2283` → after: `L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/137.js#L341) · [Before (L2283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/137.js#L2283)

```diff
-               children: DT((0, BT.e)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
+               children: dp((0, qp.d)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L2296` → after: `L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/137.js#L354) · [Before (L2296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/137.js#L2296)

```diff
-   7465: (TT, wT, NT) => {
+   7642: (pp, op, gp) => {
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L2299` → after: `L357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/137.js#L357) · [Before (L2299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/137.js#L2299)

```diff
-       e: () => oT
+       d: () => Bp
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L2301-L2306` → after: `L359-L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L359-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/137.js#L359-L364) · [Before (L2301-L2306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/137.js#L2301-L2306)

```diff
-     var dT = NT(78),
-       yT = NT(1828),
-       rT = NT(1414),
-       xT = NT(120),
-       YT = NT(5658),
-       GT = NT(1513);
+     var Zp = gp(64),
+       Tp = gp(1954),
+       zp = gp(1521),
+       Op = gp(106),
+       Dp = gp(5889),
+       ap = gp(1620);
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L2320` → after: `L378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/137.js#L378) · [Before (L2320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/137.js#L2320)

```diff
-       } = (0, rT.G)(), hT = (0, dT.useRef)(null);
+       } = (0, zp.D)(), lp = (0, Zp.useRef)(null);
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L2333` → after: `L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/137.js#L391) · [Before (L2333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/137.js#L2333)

```diff
-         }), oT() && (0, GT.jsx)(yT.f, {
+         }), Bp() && (0, ap.jsx)(Tp.d, {
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L2337` → after: `L395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/137.js#L395) · [Before (L2337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/137.js#L2337)

```diff
-         }), (0, GT.jsx)(yT.f, {
+         }), (0, ap.jsx)(Tp.d, {
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L2347` → after: `L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/137.js#L405) · [Before (L2347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/137.js#L2347)

```diff
-   7451: (TT, wT, NT) => {
+   7625: (pp, op, gp) => {
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L2349` → after: `L407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/137.js#L407) · [Before (L2349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/137.js#L2349)

```diff
-       e: () => FT,
+       c: () => Cp,
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L2352-L2355` → after: `L410-L413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L410-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/137.js#L410-L413) · [Before (L2352-L2355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/137.js#L2352-L2355)

```diff
-     var dT = NT(5705),
-       yT = NT(2859),
-       rT = NT(78),
-       xT = NT(1318),
+     var Zp = gp(5936),
+       Tp = gp(2994),
+       zp = gp(64),
+       Op = gp(1396),
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L2357-L2363` → after: `L415-L421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L415-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/137.js#L415-L421) · [Before (L2357-L2363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/137.js#L2357-L2363)

```diff
-       GT = NT(1501),
-       oT = NT(1842),
-       VT = NT(5698),
-       hT = NT(1720),
-       mT = NT(7459),
-       WT = NT(7471),
-       BT = NT(1513);
+       ap = gp(1607),
+       Bp = gp(1962),
+       Ip = gp(5932),
+       lp = gp(1840),
+       bp = gp(7631),
+       jp = gp(7646),
+       qp = gp(1620);
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L2370-L2372` → after: `L428-L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L428-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/137.js#L428-L430) · [Before (L2370-L2372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/137.js#L2370-L2372)

```diff
-         VT.d.setFromJson(TT, "player");
-         const NT = VT.d.saveTexturePack(),
-           dT = VT.d.toJson();
+         Ip.c.setFromJson(pp, "player");
+         const gp = Ip.c.saveTexturePack(),
+           Zp = Ip.c.toJson();
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L2378-L2379` → after: `L436-L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L436-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/137.js#L436-L437) · [Before (L2378-L2379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/137.js#L2378-L2379)

```diff
-         if (VT.d.getId() !== TT.metaData.id) {
-           if (VT.d.getId() === yT.m.CUSTOM && VT.d.getFromFolderName()) {
+         if (Ip.c.getId() !== pp.metaData.id) {
+           if (Ip.c.getId() === Tp.o.CUSTOM && Ip.c.getFromFolderName()) {
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L2394-L2395` → after: `L452-L453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L452-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/137.js#L452-L453) · [Before (L2394-L2395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/137.js#L2394-L2395)

```diff
-       const YT = dT.e,
-         GT = [YT, ...Object.values(yT.m).filter((TT => TT !== YT))];
+       const Dp = Zp.b,
+         ap = [Dp, ...Object.values(Tp.o).filter((pp => pp !== Dp))];
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L2403` → after: `L461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/137.js#L461) · [Before (L2403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/137.js#L2403)

```diff
-               isSelected: TT === VT.d.getId(),
+               isSelected: pp === Ip.c.getId(),
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L2406-L2407` → after: `L464-L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L464-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/137.js#L464-L465) · [Before (L2406-L2407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/137.js#L2406-L2407)

```diff
-           }), VT.d.getId() === yT.m.CUSTOM && (0, BT.jsx)(mT.c, {
-             folderName: null !== (TT = VT.d.getFromFolderName()) && void 0 !== TT ? TT : null,
+           }), Ip.c.getId() === Tp.o.CUSTOM && (0, qp.jsx)(bp.d, {
+             folderName: null !== (pp = Ip.c.getFromFolderName()) && void 0 !== pp ? pp : null,
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L2426` → after: `L484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/137.js#L484) · [Before (L2426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/137.js#L2426)

```diff
-         (0, dT.o)(wT).then((TT => {
+         (0, Zp.l)(op).then((pp => {
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L2428` → after: `L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/137.js#L486) · [Before (L2428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/137.js#L2428)

```diff
-           TT && (MT.current = TT, mT(!1), FT(MT.current.metaData.name), ST(MT.current.metaData.author), DT(null !== (wT = MT.current.metaData.previewImage) && void 0 !== wT ? wT : ""))
+           pp && (Vp.current = pp, bp(!1), Cp(Vp.current.metaData.name), Up(Vp.current.metaData.author), dp(null !== (op = Vp.current.metaData.previewImage) && void 0 !== op ? op : ""))
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L2430` → after: `L488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/137.js#L488) · [Before (L2430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/137.js#L2430)

```diff
-           console.warn(`Failed to fetch texture pack ${wT}`, TT)
+           console.warn(`Failed to fetch texture pack ${op}`, pp)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L2432` → after: `L490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/137.js#L490) · [Before (L2432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/137.js#L2432)

```diff
-       }), [wT]), (0, BT.jsxs)(GT.d, {
+       }), [op]), (0, qp.jsxs)(ap.b, {
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L2438` → after: `L496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/137.js#L496) · [Before (L2438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/137.js#L2438)

```diff
-           Custom: wT === yT.m.CUSTOM,
+           Custom: op === Tp.o.CUSTOM,
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L2447` → after: `L505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/137.js#L505) · [Before (L2447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/137.js#L2447)

```diff
-             backgroundImage: AT ? `url(${AT})` : void 0
+             backgroundImage: rp ? `url(${rp})` : void 0
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L2451` → after: `L509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/137.js#L509) · [Before (L2451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/137.js#L2451)

```diff
-           children: (0, BT.jsx)(oT.b, {})
+           children: (0, qp.jsx)(Bp.d, {})
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L2462` → after: `L520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/137.js#L520) · [Before (L2462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/137.js#L2462)

```diff
-   7462: (TT, wT, NT) => {
+   7634: (pp, op, gp) => {
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L2466` → after: `L524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/137.js#L524) · [Before (L2466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/137.js#L2466)

```diff
-       l: () => rT
+       m: () => zp
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L2468` → after: `L526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/137.js#L526) · [Before (L2468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/137.js#L2468)

```diff
-     var dT = NT(5405);
+     var Zp = gp(5607);
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L2474` → after: `L532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/137.js#L532) · [Before (L2474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/137.js#L2474)

```diff
-       for (const yT in NT) dT[yT] = `\0${yT}\0`;
+       for (const Tp in gp) Zp[Tp] = `\0${Tp}\0`;
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L2479` → after: `L537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/137.js#L537) · [Before (L2479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/137.js#L2479)

```diff
-       return null === TT.file ? null : TT.line > 0 ? `${TT.file}:${TT.line}` : TT.file
+       return null === pp.file ? null : pp.line > 0 ? `${pp.file}:${pp.line}` : pp.file
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L2492` → after: `L550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/137.js#L550) · [Before (L2492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/137.js#L2492)

```diff
-     const oT = yT.map((TT => new Set(dT.f.map(TT)).size));
+     const Bp = Tp.map((pp => new Set(Zp.d.map(pp)).size));
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L2513` → after: `L571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/137.js#L571) · [Before (L2513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/137.js#L2513)

```diff
-         NT.set(TT, [...null !== (dT = NT.get(TT)) && void 0 !== dT ? dT : [], yT])
+         gp.set(pp, [...null !== (Zp = gp.get(pp)) && void 0 !== Zp ? Zp : [], Tp])
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L2518` → after: `L576-L1089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L576-L1089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/137.js#L576-L1089) · [Before (L2518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/137.js#L2518)

```diff
-   7473: (TT, wT, NT) => {
+   54967: (pp, op, gp) => {
+     gp.r(op), gp.d(op, {
+       runClientGameMessage: () => wp
+     });
+     var Zp = gp(3384),
+       Tp = gp(792),
+       zp = gp(3415),
+       Op = gp(1817),
+       Dp = gp(37602),
+       ap = gp(7593),
+       Bp = gp(1396),
+       Ip = gp.n(Bp),
+       lp = gp(64),
+       bp = gp(1840),
+       jp = gp(1954),
+       qp = gp(441),
+ ... (498 more added lines; see GitHub link above)
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L2530-L2533` → after: `L1101-L1104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R1101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L1101-L1104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/137.js#L1101-L1104) · [Before (L2530-L2533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/137.js#L2530-L2533)

```diff
-         textureOverrides: null !== (wT = TT.textureOverrides) && void 0 !== wT ? wT : {},
-         modelOverrides: null !== (NT = TT.modelOverrides) && void 0 !== NT ? NT : {},
-         skyBoxes: null !== (dT = TT.skyBoxes) && void 0 !== dT ? dT : {},
-         customCss: null !== (yT = TT.customCss) && void 0 !== yT ? yT : {
+         textureOverrides: null !== (op = pp.textureOverrides) && void 0 !== op ? op : {},
+         modelOverrides: null !== (gp = pp.modelOverrides) && void 0 !== gp ? gp : {},
+         skyBoxes: null !== (Zp = pp.skyBoxes) && void 0 !== Zp ? Zp : {},
+         customCss: null !== (Tp = pp.customCss) && void 0 !== Tp ? Tp : {
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L2537` → after: `L1108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R1108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L1108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/137.js#L1108) · [Before (L2537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/137.js#L2537)

```diff
-         animations: null !== (rT = TT.animations) && void 0 !== rT ? rT : {}
+         animations: null !== (zp = pp.animations) && void 0 !== zp ? zp : {}
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L2550-L2551` → after: `L1121-L1122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R1121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L1121-L1122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/137.js#L1121-L1122) · [Before (L2550-L2551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/137.js#L2550-L2551)

```diff
-       d: () => yT,
-       g: () => dT
+       b: () => Tp,
+       c: () => Zp
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L2554` → after: `L1125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R1125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L1125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/137.js#L1125) · [Before (L2554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/137.js#L2554)

```diff
-   7471: (TT, wT, NT) => {
+   7646: (pp, op, gp) => {
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L2559-L2560` → after: `L1130-L1131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R1130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L1130-L1131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/137.js#L1130-L1131) · [Before (L2559-L2560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/137.js#L2559-L2560)

```diff
-     var dT = NT(2859),
-       yT = NT(7473);
+     var Zp = gp(2994),
+       Tp = gp(7649);
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L2565` → after: `L1136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R1136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L1136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/137.js#L1136) · [Before (L2565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/137.js#L2565)

```diff
-         pack: TT.metaData.id === dT.d ? null : TT
+         pack: pp.metaData.id === Zp.e ? null : pp
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L2570` → after: `L1141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R1141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L1141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/137.js#L1141) · [Before (L2570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/137.js#L2570)

```diff
-       return !(null === rT || !(0, yT.g)(rT.pack, TT)) && (rT = null, !0)
+       return !(null === zp || !(0, Tp.c)(zp.pack, pp)) && (zp = null, !0)
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L2572-L2573` → after: `L1143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R1143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L1143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/137.js#L1143) · [Before (L2572-L2573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/137.js#L2572-L2573)

```diff
-   },
-   7383: () => {}
+   }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/138.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/138.js` (77 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad)

#### 1. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/138.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/138.js#L2)

```diff
- export const ids = [138, 272];
+ export const ids = [138];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L4-L14432` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/138.js#L4) · [Before (L4-L14432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/138.js#L4-L14432)

```diff
-   37188: (TT, wT, NT) => {
-     NT.r(wT), NT.d(wT, {
-       EverythingMenu: () => iW
-     });
-     var dT = NT(78),
-       yT = NT(93),
-       rT = NT(1318),
-       xT = NT.n(rT),
-       YT = NT(1763),
-       GT = NT(1414),
-       oT = NT(2703),
-       VT = NT(1828),
-       hT = NT(1332),
-       mT = NT(1513);
- 
-     function WT(TT) {
- ... (14413 more removed lines; see GitHub link above)
+   38531: (pp, op, gp) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L14437-L14441` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/138.js#L8-L9) · [Before (L14437-L14441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/138.js#L14437-L14441)

```diff
-       h: () => oT,
-       k: () => GT,
-       m: () => VT,
-       n: () => YT,
-       o: () => xT
+       j: () => wp,
+       l: () => Gp
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L14443-L14519` → after: `L11-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L11-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/138.js#L11-L23) · [Before (L14443-L14519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/138.js#L14443-L14519)

```diff
-     const dT = {
-         opacity: {
-           min: 5,
-           max: 100,
-           step: 1
-         },
-         outline: {
-           min: 0,
-           max: 4,
-           step: .1
-         },
-         size: {
-           min: 25,
-           max: 400,
-           step: 5
-         },
- ... (61 more removed lines; see GitHub link above)
+     var Zp = gp(64),
+       Tp = gp(432),
+       zp = gp(4239),
+       Op = gp(1607),
+       Dp = gp(1954),
+       ap = gp(1875),
+       Bp = gp(1521),
+       Ip = gp(18),
+       lp = gp(1415),
+       bp = gp(38536),
+       jp = gp(38543),
+       qp = gp(38577);
+     const Cp = ["", "postMatch:potgKill", "postMatch:potgDoubleKill", "postMatch:potgTripleKill", "postMatch:potgQuadKill"];
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L14522-L14540` → after: `L26-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L26-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/138.js#L26-L49) · [Before (L14522-L14540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/138.js#L14522-L14540)

```diff
-       var NT;
-       const {
-         min: rT,
-         max: xT,
-         step: YT
-       } = dT[TT];
-       if (!Number.isFinite(wT)) return yT[TT];
-       const GT = (null !== (NT = String(YT).split(".")[1]) && void 0 !== NT ? NT : "").length,
-         oT = Number((Math.round(wT / YT) * YT).toFixed(GT));
-       return Math.min(xT, Math.max(rT, oT))
-     }
- 
-     function xT(TT, wT, NT) {
-       const dT = "number" === typeof NT ? rT(wT, NT) : NT;
-       return {
-         ...TT,
- ... (3 more removed lines; see GitHub link above)
+       const gp = 0 === pp.kills ? null : op(1 === pp.kills && pp.finalKill ? "postMatch:potgFinalKill" : Cp[Math.min(pp.kills, Cp.length - 1)]);
+       if (0 === pp.beds) return null !== gp && void 0 !== gp ? gp : "";
+       if (null === gp) return 1 === pp.beds ? op("postMatch:potgBedBreak") : op("postMatch:potgBedBreaks", {
+         count: String(pp.beds)
+       });
+       const Zp = 1 === pp.beds ? op("postMatch:potgBedBreakJoined") : op("postMatch:potgBedBreaks", {
+         count: String(pp.beds)
+       });
+       return op("postMatch:potgKillsAndBeds", {
+         kills: gp,
+         beds: Zp
+       })
+     }
+     var Up = gp(38586),
+       rp = gp(1946),
+       dp = gp(38592),
+ ... (8 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L14543-L14549` → after: `L52-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L52-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/138.js#L52-L58) · [Before (L14543-L14549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/138.js#L14543-L14549)

```diff
-       let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
-       return Object.keys(yT).every((dT => NT.includes(dT) || TT[dT] === wT[dT]))
-     }
- 
-     function GT(TT) {
-       return YT(TT, yT)
-     }
+       (0, Zp.useLayoutEffect)((() => {
+         const gp = pp.current;
+         if (!op || null === gp) return;
+         const Zp = new ResizeObserver((() => {
+           Op()
+         }));
+         let Tp = [];
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L14551-L14553` → after: `L60-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L60-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/138.js#L60-L62) · [Before (L14551-L14553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/138.js#L14551-L14553)

```diff
-     function oT(TT) {
-       return `#${TT.toString(16).padStart(6,"0")}`
-     }
+         function zp(pp) {
+           return pp.map((pp => document.querySelector(pp))).filter((pp => null !== pp))
+         }
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L14555-L14557` → after: `L64-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L64-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/138.js#L64-L104) · [Before (L14555-L14557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/138.js#L14555-L14557)

```diff
-     function VT(TT) {
-       const wT = /^#?([0-9a-f]{6})$/i.exec(TT.trim());
-       return wT ? parseInt(wT[1], 16) : null
+         function Op() {
+           var pp;
+           const op = function() {
+               const pp = zp(Ap),
+                 op = [...pp, ...zp(yp)];
+               for (const gp of op) Tp.includes(gp) || Zp.observe(gp);
+               for (const gp of Tp) op.includes(gp) || Zp.unobserve(gp);
+               return Tp = op, pp
+             }(),
+             Op = gp.offsetParent;
+           if (gp.style.removeProperty(Rp), gp.removeAttribute(sp), null === Op) return;
+           const Dp = gp.getBoundingClientRect(),
+             ap = Op.getBoundingClientRect(),
+             Bp = function(pp, op, gp) {
+               const Zp = op.filter((op => op.height > 0 && op.left < pp.right && op.right > pp.left));
+               let Tp = pp.top,
+ ... (25 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L14559-L14571` → after: `L106-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L106-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/138.js#L106-L107) · [Before (L14559-L14571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/138.js#L14559-L14571)

```diff
-   },
-   37321: (TT, wT, NT) => {
-     NT.d(wT, {
-       d: () => VT,
-       h: () => hT,
-       k: () => mT,
-       n: () => WT
-     });
-     var dT = NT(78),
-       yT = NT(46),
-       rT = NT(37312),
-       xT = NT(37291);
-     const YT = "crosshairCode";
+     gp(2564);
+     var Lp = gp(1620);
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L14585` → after: `L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/138.js#L112) · [Before (L14585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/138.js#L14585)

```diff
-       GT = TT, (0, xT.k)(TT) ? yT.i.removeItem(YT) : yT.i.setItem(YT, (0, rT.h)(TT));
+       kp = pp;
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L14589-L14592` → after: `L116-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L116-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/138.js#L116-L134) · [Before (L14589-L14592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/138.js#L14589-L14592)

```diff
-     function mT(TT) {
-       return oT.add(TT), () => {
-         oT.delete(TT)
-       }
+     function Xp() {
+       const pp = Gp(),
+         op = function() {
+           const [pp, op] = (0, Zp.useState)(kp);
+           return (0, Zp.useEffect)((() => {
+             const pp = () => {
+               op(kp)
+             };
+             return Mp.add(pp), pp(), () => {
+               Mp.delete(pp)
+             }
+           }), []), pp
+         }(),
+         gp = (0, Up.i)(),
+         Tp = (0, bp.c)(),
+         {
+ ... (3 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L14596-L14602` → after: `L138-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L138-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/138.js#L138-L142) · [Before (L14596-L14602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/138.js#L14596-L14602)

```diff
-       const [TT, wT] = (0, dT.useState)(VT);
-       return (0, dT.useEffect)((() => {
-         const TT = () => {
-           wT(VT())
-         };
-         return TT(), mT(TT)
-       }), []), TT
+       const {
+         isTouchScreen: pp,
+         menuStack: op
+       } = (0, Ip.m)(["isTouchScreen", "menuStack"]);
+       return !pp && (0, lp.j)(op) && !(0, lp.m)(op, Tp.t.SHOP) && !(0, lp.m)(op, Tp.t.WORLD_CODE)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L14604-L14616` → after: `L144-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L144-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/138.js#L144-L160) · [Before (L14604-L14616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/138.js#L14604-L14616)

```diff
-   },
-   37336: (TT, wT, NT) => {
-     NT.d(wT, {
-       e: () => rT,
-       h: () => xT,
-       k: () => GT,
-       o: () => oT,
-       q: () => YT
-     });
-     var dT = NT(120),
-       yT = NT(2242);
-     const rT = ".bloxdreplay",
-       xT = "application/octet-stream";
+     const Wp = (0, Zp.memo)((function() {
+       const pp = Xp(),
+         op = mp(),
+         gp = null !== pp && !op,
+         Tp = (0, Zp.useRef)(null);
+       return Jp(Tp, gp), gp ? (0, Lp.jsx)("div", {
+         ref: Tp,
+         className: "MatchReplayCardStandalone",
+         children: (0, Lp.jsx)(wp, {
+           offer: pp,
+           escHint: !0,
+           close: () => {
+             np(pp.key)
+           }
+         })
+       }) : null
+ ... (1 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L14619` → after: `L163-L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L163-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/138.js#L163-L176) · [Before (L14619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/138.js#L14619)

```diff
-       return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${rT}`
+       const pp = Xp(),
+         op = mp(),
+         {
+           crosshairGameView: gp
+         } = (0, Ip.m)(["crosshairGameView"]);
+       return null === pp || !op || gp ? null : (0, Lp.jsx)("div", {
+         className: "MatchReplayMenuRow",
+         children: (0, Lp.jsx)(wp, {
+           offer: pp,
+           close: () => {
+             np(pp.key)
+           }
+         })
+       })
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L14623` → after: `L180-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L180-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/138.js#L180-L181) · [Before (L14623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/138.js#L14623)

```diff
-       return !(0, dT.isMobileApp)()
+       const pp = (0, zp.h)("matchReplay");
+       return null !== pp && (0, jp.c)(pp.key) ? null : pp
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L14627-L14630` → after: `L185-L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L185-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/138.js#L185-L231) · [Before (L14627-L14630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/138.js#L14627-L14630)

```diff
-       let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : YT();
-       return (0, yT.d)(new Blob([TT], {
-         type: xT
-       }), wT), wT
+       let {
+         offer: op,
+         close: gp,
+         escHint: Zp = !1
+       } = pp;
+       const {
+         t: Tp
+       } = (0, Bp.D)(), zp = (0, rp.h)("pointerLockUpdate", Boolean(document.pointerLockElement)), {
+         isTouchScreen: lp
+       } = (0, Ip.m)(["isTouchScreen"]);
+       return (0, Lp.jsxs)(Op.b, {
+         level: 2,
+         surface: "hud",
+         className: "MatchReplayCard",
+         children: [null !== op.play && (0, Lp.jsxs)("div", {
+           className: "MatchReplayCardText",
+ ... (31 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L14633` → after: `L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/138.js#L234) · [Before (L14633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/138.js#L14633)

```diff
-   37548: (TT, wT, NT) => {
+   38586: (pp, op, gp) => {
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L14636` → after: `L237-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L237-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/138.js#L237-L240) · [Before (L14636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/138.js#L14636)

```diff
-       g: () => rT
+       g: () => Cp,
+       i: () => ap,
+       j: () => Ip,
+       l: () => jp
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L14638-L14651` → after: `L242-L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L242-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/138.js#L242-L246) · [Before (L14638-L14651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/138.js#L14638-L14651)

```diff
-     var dT = NT(11707);
-     let yT = {
-       open: async () => {
-         throw new Error(dT.e.viewerLoadFailed.text)
-       },
-       replayKey: () => (console.warn("No game client has loaded to save a replay from"), null),
-       encode: async () => null,
-       fileHandle: () => null,
-       markSaved: () => {}
-     };
- 
-     function rT(TT) {
-       yT = TT
-     }
+     var Zp = gp(64),
+       Tp = gp(1670),
+       zp = gp(18);
+     let Op = !1;
+     const Dp = new Tp.b;
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L14654` → after: `L249-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L249-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/138.js#L249-L250) · [Before (L14654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/138.js#L14654)

```diff
-       return yT
+       const [pp, op] = (0, Zp.useState)(Op);
+       return (0, Zp.useEffect)((() => (op(Op), Dp.add(op))), []), pp
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L14656-L14776` → after: `L252-L270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L252-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/138.js#L252-L270) · [Before (L14656-L14776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/138.js#L14656-L14776)

```diff
-   },
-   11707: (TT, wT, NT) => {
-     NT.d(wT, {
-       e: () => xT,
-       h: () => oT,
-       i: () => VT,
-       j: () => GT
-     });
-     var dT = NT(32);
-     const yT = 1500,
-       rT = 1e3,
-       xT = {
-         recordingStarted: {
-           text: "Started recording",
-           type: "Success"
-         },
- ... (105 more removed lines; see GitHub link above)
+     const Bp = 800;
+ 
+     function Ip(pp) {
+       return function(pp) {
+         const [op, gp] = (0, Zp.useState)((() => performance.now() >= pp));
+         return (0, Zp.useEffect)((() => {
+           const op = pp - performance.now();
+           if (op <= 0) return void gp(!0);
+           const Zp = window.setTimeout((() => {
+             gp(!0)
+           }), op);
+           return () => {
+             window.clearTimeout(Zp)
+           }
+         }), [pp]), op
+       }(pp + Bp)
+ ... (3 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L14779` → after: `L273-L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L273-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/138.js#L273-L277) · [Before (L14779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/138.js#L14779)

```diff
-       return TT instanceof Error && YT.has(TT.message) ? TT.message : void 0
+       (0, Zp.useEffect)((() => {
+         if (pp) return ip(lp + 1, bp), () => {
+           ip(lp - 1, bp)
+         }
+       }), [pp])
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L14783` → after: `L281-L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L281-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/138.js#L281-L289) · [Before (L14783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/138.js#L14783)

```diff
-       dT.h.Xh("hideBottomMessage", TT.text)
+       (0, Zp.useEffect)((() => {
+         if (pp) return zp.b.set({
+           isChatFoldedByPostMatch: !0
+         }), () => {
+           zp.b.set({
+             isChatFoldedByPostMatch: !1
+           })
+         }
+       }), [pp])
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L14787-L14793` → after: `L293-L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L293-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/138.js#L293-L297) · [Before (L14787-L14793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/138.js#L14787-L14793)

```diff
-       var wT;
-       const NT = null !== (wT = TT.timeoutMs) && void 0 !== wT ? wT : "Error" === TT.type ? yT : rT;
-       dT.h.Xh("showBottomMessage", {
-         message: TT.text,
-         timeoutLength: NT,
-         type: TT.type
-       })
+       (0, Zp.useEffect)((() => {
+         if (pp) return ip(lp, bp + 1), () => {
+           ip(lp, bp - 1)
+         }
+       }), [pp])
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L14804` → after: `L301-L307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L301-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/138.js#L301-L307) · [Before (L14804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/138.js#L14804)

```diff
-       return TT && !wT
+       lp = pp, bp = op, zp.b.set({
+         isUiHiddenByPostMatch: pp > 0
+       });
+       const gp = pp + op > 0;
+       gp !== Op && (Op = gp, Dp.forEach((pp => {
+         pp(gp)
+       })))
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L14808` → after: `L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/138.js#L317) · [Before (L14808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/138.js#L14808)

```diff
-       return yT(dT.b.get("isTouchScreen"), dT.b.get("clientEscMenuOptions").touchActionButtons)
+       return (0, Zp.e)("Leave current game and play recording?")
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L14811` → after: `L320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/138.js#L320) · [Before (L14811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/138.js#L14811)

```diff
-   37395: (TT, wT, NT) => {
+   38577: (pp, op, gp) => {
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L14813-L14826` → after: `L322-L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L322-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/138.js#L322-L324) · [Before (L14813-L14826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/138.js#L14813-L14826)

```diff
-       A: () => WT,
-       B: () => mT,
-       E: () => GT,
-       I: () => VT,
-       K: () => AT,
-       d: () => rT,
-       h: () => yT,
-       k: () => YT,
-       l: () => hT,
-       m: () => oT,
-       p: () => xT,
-       r: () => FT,
-       u: () => RT,
-       x: () => DT
+       c: () => zp,
+       f: () => Dp,
+       i: () => Op
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L14828-L14889` → after: `L326-L328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L326-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/138.js#L326-L328) · [Before (L14828-L14889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/138.js#L14828-L14889)

```diff
-     var dT = NT(433);
-     const yT = "bedwarsHud:",
-       rT = ["Coal", "Iron Bar", "Diamond", "Moonstone"];
- 
-     function xT(TT) {
-       if ("" !== TT) return {
-         "--team": (0, dT.W)(TT),
-         "--teamText": (0, dT.Z)(TT)
-       }
-     }
- 
-     function YT(TT) {
-       return `${(0,dT.S)(TT)} Bed`
-     }
- 
-     function GT(TT) {
- ... (46 more removed lines; see GitHub link above)
+     var Zp = gp(1840),
+       Tp = gp(11990);
+     const zp = "Failed to load recording";
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L14892-L14905` → after: `L331-L336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L331-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/138.js#L331-L336) · [Before (L14892-L14905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/138.js#L14892-L14905)

```diff
-       return BT.has(wT) ? TT(`${yT}upgrade_${wT}`, {
-         level: (0, dT.L)(NT)
-       }) : TT("alarm" === wT && NT >= 2 ? `${yT}upgrade_recallAlarm` : `${yT}upgrade_${wT}`)
-     }
- 
-     function RT(TT) {
-       return TT.chest ? null : rT.map((wT => {
-         let NT = 0;
-         for (const yT of TT.player) {
-           var dT;
-           if ((null === yT || void 0 === yT ? void 0 : yT.name) === wT) NT += null !== (dT = yT.amount) && void 0 !== dT ? dT : 1
-         }
-         return NT
-       })).join(",")
+       var zp;
+       console.error(op), Zp.NotificationProvider.showAlertPopup({
+         title: pp,
+         subtitle: null !== (zp = (0, Tp.k)(op)) && void 0 !== zp ? zp : gp,
+         confirmText: "OK"
+       })
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L14909-L14933` → after: `L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/138.js#L340) · [Before (L14909-L14933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/138.js#L14909-L14933)

```diff
-       return TT.split(",").map(Number)
-     }
- 
-     function AT(TT, wT) {
-       const NT = null === wT ? void 0 : ST(wT);
-       return Object.fromEntries(rT.map(((wT, dT) => {
-         var yT;
-         const rT = TT[wT],
-           xT = null !== (yT = null === rT || void 0 === rT ? void 0 : rT.amount) && void 0 !== yT ? yT : 0,
-           YT = null === rT || void 0 === rT ? void 0 : rT.inventoryAmount;
-         return [wT, NT && void 0 !== YT ? Math.max(0, xT + NT[dT] - YT) : xT]
-       })))
-     }
- 
-     function DT(TT, wT) {
-       const NT = ST(wT);
- ... (9 more removed lines; see GitHub link above)
+       Op(zp, pp, Tp.c.cantOpen.text)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L14939` → after: `L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/138.js#L343) · [Before (L14939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/138.js#L14939)

```diff
-   37205: (TT, wT, NT) => {
+   38547: (pp, op, gp) => {
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L14942-L14944` → after: `L347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/138.js#L347) · [Before (L14942-L14944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/138.js#L14942-L14944)

```diff
-       g: () => oT,
-       k: () => FT,
-       o: () => BT
+       g: () => jp
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L14946-L14959` → after: `L349-L445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L349-L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/138.js#L349-L445) · [Before (L14946-L14959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/138.js#L14946-L14959)

```diff
-     var dT = NT(714),
-       yT = NT(1492),
-       rT = NT(1424),
-       xT = NT(1345),
-       YT = NT(2221);
-     const GT = {
-       offline: "homePage:onboardingNameNoAccount",
-       outdated: "general:updatedReloading",
-       busy: "homePage:changeNameTooFast",
-       server: "homePage:changeNameFailed"
-     };
- 
-     function oT(TT) {
-       return GT[TT]
+     var Zp = gp(64),
+       Tp = gp(2611),
+       zp = gp(38556),
+       Op = gp(441);
+     const Dp = "Someone";
+     class ap {
+       constructor(pp, op) {
+         this.found = pp, this.scope = op, this.me = void 0, this.myTeam = void 0, this.subject = void 0, this.me = pp.me, this.myTeam = null === pp.me ? void 0 : pp.teams.get(pp.me), this.subject = pp.ownRecording || "me" === op ? pp.me : null
+       }
+       shows(pp) {
+         const {
+           me: op,
+           myTeam: gp
+         } = this, Zp = "me" === this.scope;
+         switch (pp.kind) {
+           case "kill":
+ ... (81 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L14962-L14963` → after: `L579-L580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L579-L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/138.js#L579-L580) · [Before (L14962-L14963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/138.js#L14962-L14963)

```diff
-     function VT(TT) {
-       return (0, YT.b)(TT) ? "outdated" : TT instanceof dT.e ? 429 === TT.httpCode ? "busy" : "server" : "offline"
+     function lp(pp, op) {
+       return Ip.open(pp, (() => (0, zp.d)().open(pp, op)))
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L14967-L14972` → after: `L584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/138.js#L584) · [Before (L14967-L14972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/138.js#L14967-L14972)

```diff
-       return (0, xT.postJsonWithMetricsCookiesAndJsonResponse)(`${rT.clientSideServerUrls.indexUrl}${wT}`, NT, {
-         retries: 3
-       }, TT.getMetricsCookies()).catch((TT => (console.error("Bad response from the server when trying to change name:", wT, TT), {
-         outcome: "failed",
-         failure: VT(TT)
-       })))
+       Ip.noteCrop(pp, op, gp)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L14976` → after: `L588-L627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L588-L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/138.js#L588-L627) · [Before (L14976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/138.js#L14976)

```diff
-       return "outcome" in TT && "failed" === TT.outcome
+       const [, op] = (0, Zp.useReducer)((pp => pp + 1), 0);
+       (0, Zp.useEffect)((() => (op(), Ip.subscribe(op))), []), (0, Zp.useEffect)((() => {
+         Ip.noteReplayId(pp)
+       }), [pp]);
+       const gp = Ip.momentsFor(pp),
+         Tp = Ip.openedMarkFor(pp),
+         zp = Ip.scopeFor(pp),
+         Op = null === gp || null === gp.me ? "all" : null !== zp && void 0 !== zp ? zp : gp.ownRecording ? "me" : "all",
+         Bp = (0, Zp.useMemo)((() => null === gp ? [] : function(pp, op) {
+           const gp = new ap(pp, null === pp.me ? "all" : op);
+           return pp.moments.filter((pp => gp.shows(pp))).map((pp => gp.marker(pp)))
+         }(gp, Op)), [gp, Op]),
+         lp = (0, Zp.useCallback)((op => {
+           null !== pp && Ip.chooseScope(pp, op)
+         }), [pp]);
+       return (0, Zp.useMemo)((() => {
+ ... (24 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L14980-L14983` → after: `L649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/138.js#L649) · [Before (L14980-L14983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/138.js#L14980-L14983)

```diff
-       return console.error("Error when trying to get with new name from DB", TT), {
-         outcome: "refused",
-         message: TT
-       }
+       return jp.has(pp)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L14986-L14990` → after: `L652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/138.js#L652) · [Before (L14986-L14990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/138.js#L14986-L14990)

```diff
-       const wT = await hT(TT, "/index/name/random", {});
-       return mT(wT) ? wT : "err" in wT ? WT(wT.err) : (TT.setPlayerName(wT.name), {
-         outcome: "changed",
-         name: wT.name
-       })
+       await dp(await (0, zp.e)(pp))
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L14993-L15001` → after: `L655-L687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L655-L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/138.js#L655-L687) · [Before (L14993-L15001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/138.js#L14993-L15001)

```diff
-       const NT = await hT(TT, "/index/name/update", {
-         name: wT
-       });
-       return mT(NT) ? NT : "err" in NT ? WT(NT.err) : NT.nameExists ? {
-         outcome: "taken"
-       } : (TT.setPlayerName(wT), {
-         outcome: "changed",
-         name: wT
-       })
+       if (!bp && Up(pp)) {
+         bp = !0;
+         try {
+           if (!await (0, Bp.d)() || !Up(pp)) return;
+           const Zp = await (0, zp.e)(pp).catch((op => {
+             var gp;
+             op instanceof Error && op.message === Op.c.matchNotKept.text && (jp.add(pp), (null === (gp = Tp.d.values.matchReplay) || void 0 === gp ? void 0 : gp.key) === pp && Tp.d.apply({
+               matchReplay: null
+             }));
+             throw op
+           }));
+           if (!Up(pp)) return;
+           (0, lp.j)();
+           const {
+             pathname: Dp,
+             search: ap
+ ... (17 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L15004-L15008` → after: `L690-L692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L690-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/138.js#L690-L692) · [Before (L15004-L15008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/138.js#L15004-L15008)

```diff
-     function RT(TT, wT) {
-       let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
-       const dT = 1 === wT ? 1 : 10 ** (wT - 1),
-         rT = String(dT + Math.floor(NT() * (10 ** wT - dT)));
-       return `${TT.slice(0,yT.i-wT)}${rT}`
+     function Up(pp) {
+       var op;
+       return (null === (op = Tp.d.values.matchReplay) || void 0 === op ? void 0 : op.key) === pp && rp() && !(0, Dp.h)()
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L15010-L15021` → after: `L694-L703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L694-L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/138.js#L694-L703) · [Before (L15010-L15021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/138.js#L15010-L15021)

```diff
-     const ST = [1, 2, 3, 4];
-     async function AT(TT, wT) {
-       const NT = await FT(TT, wT);
-       if ("taken" !== NT.outcome) return NT;
-       for (const dT of ST) {
-         const NT = RT(wT, dT),
-           yT = await FT(TT, NT);
-         if ("taken" !== yT.outcome) return yT
-       }
-       return {
-         outcome: "taken"
-       }
+ 
+     function rp() {
+       const {
+         websocketUrl: pp,
+         replay: op
+       } = Zp.gameBridge.latest("connectedGame");
+       return null !== pp && !op
+     }
+     async function dp(pp) {
+       (0, Dp.k)(!0), await (0, ap.e)(pp.bytes, pp.source), Zp.gameBridge.send("setReplayPlaying", !0)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L15024` → after: `L706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/138.js#L706) · [Before (L15024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/138.js#L15024)

```diff
-   37279: (TT, wT, NT) => {
+   7537: (pp, op, gp) => {
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L15026-L15028` → after: `L708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/138.js#L708) · [Before (L15026-L15028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/138.js#L15026-L15028)

```diff
-       e: () => YT,
-       f: () => rT,
-       j: () => xT
+       e: () => bp
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L15030-L15037` → after: `L710-L718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L710-L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/138.js#L710-L718) · [Before (L15030-L15037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/138.js#L15030-L15037)

```diff
-     var dT = NT(37259);
-     let yT = null;
- 
-     function rT(TT) {
-       yT = null === TT ? null : {
-         ...TT
-       }
-     }
+     var Zp = gp(1396),
+       Tp = gp.n(Zp),
+       zp = gp(1875),
+       Op = gp(1962),
+       Dp = gp(5043),
+       ap = gp(848),
+       Bp = gp(4986),
+       Ip = gp(6288),
+       lp = gp(1620);
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L15040-L15043` → after: `L721-L746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L721-L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/138.js#L721-L746) · [Before (L15040-L15043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/138.js#L15040-L15043)

```diff
-       return null === yT ? TT : {
-         horizontal: Math.min(TT.horizontal, yT.horizontal),
-         vertical: Math.min(TT.vertical, yT.vertical)
-       }
+       let {
+         game: op
+       } = pp;
+       const gp = (0, ap.is99NightsCrazyGamesBundle)() ? "large" : "small",
+         Zp = (0, Bp.f)(op, gp),
+         bp = (0, Dp.c)(Zp),
+         jp = void 0 !== bp.blurhash;
+       return (0, lp.jsxs)("div", {
+         className: "SchematicImageContainer",
+         children: [bp.isLoading && !jp && (0, lp.jsx)(Op.d, {
+           loaderType: "Secondary"
+         }), !bp.failed && (null !== bp.src || jp) && (0, lp.jsx)("div", {
+           className: Tp()("SchematicImage", Ip.j, {
+             SchematicImageFadeIn: bp.fadeIn && !jp
+           }),
+           style: (0, Ip.f)(bp),
+ ... (10 more added lines; see GitHub link above)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L15047-L15048` → after: `L757-L765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L757-L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/138.js#L757-L765) · [Before (L15047-L15048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/138.js#L15047-L15048)

```diff
-       const [wT, NT] = (0, dT.d)(TT);
-       return null === yT ? [wT, NT] : [Math.max(TT[0], Math.min(wT, yT.horizontal)), Math.max(TT[1], Math.min(NT, yT.vertical))]
+       let {
+         children: op,
+         showing: gp,
+         globallyUniqueKey: zp,
+         alwaysMountChildren: Op = !1,
+         doGameplayStartStopOnShow: Dp = !0,
+         keepsMovement: ap = !1
+       } = pp;
+       return (0, Tp.d)(!0, gp, zp, ap), (0, Zp.e)(Dp, gp), gp || Op ? op : null
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L15051` → after: `L768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/138.js#L768) · [Before (L15051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/138.js#L15051)

```diff
-   37271: (TT, wT, NT) => {
+   38592: (pp, op, gp) => {
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L15054` → after: `L775-L782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L775-L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/138.js#L775-L782) · [Before (L15054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/138.js#L15054)

```diff
-       i: () => GT
+       i: () => Cp,
+       j: () => ip,
+       n: () => ap,
+       o: () => Bp,
+       q: () => Ip,
+       u: () => lp,
+       y: () => dp,
+       z: () => Vp
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L15056-L15058` → after: `L784-L819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L784-L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/138.js#L784-L819) · [Before (L15056-L15058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/138.js#L15056-L15058)

```diff
-     var dT = NT(26);
-     const yT = 24,
-       rT = "farNametags",
+     var Zp = gp(64),
+       Tp = gp(4870),
+       zp = gp(4344),
+       Op = gp(20),
+       Dp = gp(6386);
+     const ap = 8,
+       Bp = "InGameHeaderContainer",
+       Ip = "TopRightElements",
+       lp = "TopRightAlerts";
+ 
+     function bp(pp) {
+       const [op] = (0, Tp.c)(), [gp, zp] = (0, Zp.useState)(!1);
+       return (0, Zp.useLayoutEffect)((() => {
+         if (!pp) return;
+         const op = document.querySelector(`.${Bp}`),
+           gp = document.querySelector(`.${Ip}`),
+ ... (20 more added lines; see GitHub link above)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L15061-L15063` → after: `L822-L825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L822-L825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/138.js#L822-L825) · [Before (L15061-L15063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/138.js#L15061-L15063)

```diff
-     function YT() {
-       var TT;
-       return null === (TT = dT.b.get("showDistantNametags")) || void 0 === TT || TT
+     function dp(pp, op, gp) {
+       for (const Zp of gp) op.includes(Zp) || pp.observe(Zp);
+       for (const Zp of op) gp.includes(Zp) || pp.unobserve(Zp);
+       return gp
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L15077` → after: `L829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/138.js#L829) · [Before (L15077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/138.js#L15077)

```diff
-       return xT(TT, wT)
+       return Sp(pp).some((pp => Rp(pp, op)))
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L15081` → after: `L833-L836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L833-L836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/138.js#L833-L836) · [Before (L15081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/138.js#L15081)

```diff
-       return xT(rT(TT), rT(wT))
+       return Sp(pp).some((pp => {
+         var gp;
+         return pp.getBoundingClientRect().bottom > op.top && 0 !== (null === (gp = pp.closest(`.${Dp.g}-exit`)) || void 0 === gp ? void 0 : gp.getBoundingClientRect().height) && Rp(pp, op)
+       }))
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L15085-L15095` → after: `L840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/138.js#L840) · [Before (L15085-L15095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/138.js#L15085-L15095)

```diff
-       var wT, NT, dT, yT, rT;
-       return {
-         textureOverrides: null !== (wT = TT.textureOverrides) && void 0 !== wT ? wT : {},
-         modelOverrides: null !== (NT = TT.modelOverrides) && void 0 !== NT ? NT : {},
-         skyBoxes: null !== (dT = TT.skyBoxes) && void 0 !== dT ? dT : {},
-         customCss: null !== (yT = TT.customCss) && void 0 !== yT ? yT : {
-           fontFaces: [],
-           classStyles: {}
-         },
-         animations: null !== (rT = TT.animations) && void 0 !== rT ? rT : {}
-       }
+       return Array.from(pp.querySelectorAll(`:scope > .${Dp.g} .NotificationToast`))
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L15099-L15104` → after: `L844-L846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L844-L846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/138.js#L844-L846) · [Before (L15099-L15104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/138.js#L15099-L15104)

```diff
-       if (TT === wT) return !0;
-       if ("object" !== typeof TT || "object" !== typeof wT || null === TT || null === wT || Array.isArray(TT) !== Array.isArray(wT)) return !1;
-       const NT = TT,
-         dT = wT,
-         yT = Object.keys(NT);
-       return yT.length === Object.keys(dT).length && yT.every((TT => Object.prototype.hasOwnProperty.call(dT, TT) && xT(NT[TT], dT[TT])))
+       const gp = pp.getBoundingClientRect(),
+         Zp = new DOMMatrixReadOnly(getComputedStyle(pp).transform).m41;
+       return gp.width > 0 && op.left < gp.right - Zp + ap && op.right > gp.left - Zp - ap
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L15106-L15118` → after: `L848-L852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L848-L852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/138.js#L848-L852) · [Before (L15106-L15118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/138.js#L15106-L15118)

```diff
-     NT.d(wT, {
-       d: () => yT,
-       g: () => dT
-     })
-   },
-   7471: (TT, wT, NT) => {
-     NT.d(wT, {
-       b: () => xT,
-       e: () => YT
-     });
-     var dT = NT(2859),
-       yT = NT(7473);
-     let rT = null;
+     const Fp = {
+       top: null,
+       bottom: null,
+       belowToasts: null
+     };
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L15121-L15124` → after: `L855-L874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L855-L874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/138.js#L855-L874) · [Before (L15121-L15124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/138.js#L15121-L15124)

```diff
-       rT = {
-         pack: TT.metaData.id === dT.d ? null : TT
-       }
-     }
+       let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pp,
+         gp = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+         Tp = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+       const [Dp, Bp] = (0, Zp.useState)(Fp), Ip = (0, Zp.useRef)(null);
+       return (0, Zp.useLayoutEffect)((() => {
+         if (!pp) return;
+         const Zp = new ResizeObserver((() => {
+           Sp()
+         }));
+         Zp.observe(pp), op && op !== pp && Zp.observe(op);
+         let Dp = [],
+           bp = null;
+ 
+         function Up(pp, op, gp) {
+           Bp((Zp => Zp.top === pp && Zp.bottom === op && Zp.belowToasts === gp ? Zp : {
+             top: pp,
+ ... (4 more added lines; see GitHub link above)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L15126-L15127` → after: `L876-L917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L876-L917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/138.js#L876-L917) · [Before (L15126-L15127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/138.js#L15126-L15127)

```diff
-     function YT(TT) {
-       return !(null === rT || !(0, yT.g)(rT.pack, TT)) && (rT = null, !0)
+         function vp(pp) {
+           var gp, Zp;
+           const Tp = null !== (gp = null === op || void 0 === op || null === (Zp = op.offsetParent) || void 0 === Zp ? void 0 : Zp.getBoundingClientRect().top) && void 0 !== gp ? gp : 0;
+           return Math.ceil(pp + ap / 2) - Math.round(Tp)
+         }
+ 
+         function Sp() {
+           var op;
+           const zp = pp.getBoundingClientRect(),
+             Op = Math.ceil(zp.bottom),
+             Bp = function() {
+               var pp, op;
+               const gp = qp.map((pp => document.querySelector(pp))).filter((pp => null !== pp));
+               bp = Tp ? document.querySelector(ip) : null;
+               const zp = null === (pp = bp) || void 0 === pp ? void 0 : pp.closest(Cp),
+                 Op = null === (op = bp) || void 0 === op ? void 0 : op.closest(`.${lp}`);
+ ... (26 more added lines; see GitHub link above)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L15130` → after: `L920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/138.js#L920) · [Before (L15130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/138.js#L15130)

```diff
-   37282: (TT, wT, NT) => {
+   11983: (pp, op, gp) => {
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L15132-L15134` → after: `L922-L925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L922-L925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/138.js#L922-L925) · [Before (L15132-L15134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/138.js#L15132-L15134)

```diff
-       d: () => GT,
-       f: () => VT,
-       j: () => oT
+       e: () => Cp,
+       h: () => qp,
+       j: () => jp,
+       k: () => bp
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L15136` → after: `L927-L934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L927-L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/138.js#L927-L934) · [Before (L15136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/138.js#L15136)

```diff
-     var dT = NT(918),
+     const Zp = {
+       reason: "matchNotKept"
+     };
+     const Tp = "replays/m/",
+       zp = "A-Za-z0-9_",
+       Op = new RegExp(`^${Tp.replace(/\//g,"\\/")}\\d{8}\\/[${zp}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);
+     var Dp = gp(762),
+       ap = gp(2011),
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L15138-L15140` → after: `L936-L937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L936-L937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/138.js#L936-L937) · [Before (L15138-L15140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/138.js#L15138-L15140)

```diff
-       rT = NT(779),
-       xT = NT(1031);
-     const YT = new Set;
+       Ip = gp(1446),
+       lp = gp(11990);
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L15143-L15152` → after: `L940-L943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L940-L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/138.js#L940-L943) · [Before (L15143-L15152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/138.js#L15143-L15152)

```diff
-       let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : YT;
-       if (xT.f) return;
-       const wT = (0, yT.pageOperatingSystem)();
-       if ("android" !== wT && "windows" !== wT) return;
-       if ("windows" === wT) {
-         if ((0, xT.d)("webgl_default")) return;
-         return TT => "qualcomm" === (0, yT.normaliseGpuVendor)((0, rT.e)(TT).vendor)
-       }
-       const NT = (0, dT.m)();
-       return null !== NT && TT.has(NT) ? TT => (0, dT.l)((0, rT.e)(TT).vendor, NT) : void 0
+       const pp = Bp.currentUrl.getSearchParam(Bp.MATCH_REPLAY_PARAM);
+       return null === pp ? null : (Bp.currentUrl.removeSearchParam(Bp.MATCH_REPLAY_PARAM), function(pp) {
+         return "string" === typeof pp && Op.test(pp)
+       }(pp) ? pp : null)
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L15155-L15156` → after: `L946-L947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L946-L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/138.js#L946-L947) · [Before (L15155-L15156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/138.js#L15155-L15156)

```diff
-     function oT(TT, wT) {
-       return "override" === TT ? () => !0 : wT()
+     function jp() {
+       return Bp.currentUrl.getSearchParam(Bp.MATCH_REPLAY_PARAM)
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L15158` → after: `L949-L957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L949-L957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/138.js#L949-L957) · [Before (L15158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/138.js#L15158)

```diff
-     async function VT() {
+ 
+     function qp(pp) {
+       let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : jp();
+       if (null === op) return pp;
+       const gp = new URL(pp, window.location.origin);
+       return gp.searchParams.set(Bp.MATCH_REPLAY_PARAM, op), gp.pathname + gp.search + gp.hash
+     }
+     async function Cp(pp) {
+       (0, lp.h)(lp.c.matchDownloading);
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L15160-L15167` → after: `L959-L964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L959-L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/138.js#L959-L964) · [Before (L15160-L15167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/138.js#L15160-L15167)

```diff
-         const TT = GT(),
-           wT = navigator.gpu;
-         if (void 0 === TT || void 0 === wT) return !1;
-         const NT = await (0, rT.q)(wT, {
-           seed: !1,
-           compatibility: TT
-         });
-         return "string" !== typeof NT && NT.compatibility && !(0, rT.k)(NT.adapter)
+         return {
+           bytes: await ap.d.getMatchReplay(await Ip.userContextManager.getCurrentUserContext(), pp),
+           source: {
+             fileName: pp.slice(pp.lastIndexOf("/") + 1)
+           }
+         }
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L15169` → after: `L966-L971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L966-L971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/138.js#L966-L971) · [Before (L15169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/138.js#L15169)

```diff
-         return console.error("WebGPU compatibility-mode adapter request failed.", TT), !1
+         const pp = gp instanceof Dp.b && 435 === gp.httpCode && ("object" === typeof(op = gp.responseBody) && null !== op && op.reason === Zp.reason) ? lp.c.matchNotKept : lp.c.matchDownloadFailed;
+         throw new Error(pp.text, {
+           cause: gp
+         })
+       } finally {
+         (0, lp.d)(lp.c.matchDownloading)
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L15173` → after: `L976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/138.js#L976) · [Before (L15173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/138.js#L15173)

```diff
-   37398: (TT, wT, NT) => {
+   38568: (pp, op, gp) => {
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L15178-L15403` → after: `L982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/138.js#L982) · [Before (L15178-L15403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/138.js#L15178-L15403)

```diff
-     const dT = [{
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
-       suffix: "SQig"
-     }, {
-       threshold: 10n ** 168n,
-       suffix: "QiQig"
-     }, {
- ... (210 more removed lines; see GitHub link above)
+     let Zp = "/";
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L15406-L15418` → after: `L985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/138.js#L985) · [Before (L15406-L15418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/138.js#L15406-L15418)

```diff
-       const wT = Math.abs(TT),
-         NT = TT < 0 ? "-" : "";
-       for (const {
-           threshold: dT,
-           suffix: yT
-         }
-         of rT)
-         if (wT >= dT) {
-           const TT = wT / dT;
-           if (TT >= 1e3) return `${NT}${wT.toExponential(2).replace("e+","e")}`;
-           let rT;
-           return rT = TT >= 100 ? Math.floor(TT).toString() : TT >= 10 ? TT.toFixed(1).replace(/\.0$/, "") : TT.toFixed(2).replace(/\.?0+$/, ""), `${NT}${rT}${yT}`
-         } return `${NT}${wT}`
+       Zp = pp
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L15427-L15428` → after: `L988-L989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L988-L989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/138.js#L988-L989) · [Before (L15427-L15428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/138.js#L15427-L15428)

```diff
-     function yT(TT) {
-       return [Math.max(dT.e.maxChunkHorizAddDistance, TT[0]), Math.max(dT.e.maxChunkVertAddDistance, TT[1])]
+     function zp() {
+       return Zp
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L15430-L15511` → after: `L991-L1010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L991-L1010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/138.js#L991-L1010) · [Before (L15430-L15511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/138.js#L15430-L15511)

```diff
-   },
-   37355: (TT, wT, NT) => {
-     NT.d(wT, {
-       d: () => hT,
-       h: () => xT,
-       i: () => oT,
-       j: () => GT
-     });
-     var dT = NT(433);
-     const yT = ["Wood Enchanting Table", "Stone Enchanting Table", "Iron Enchanting Table", "Gold Enchanting Table", "Diamond Enchanting Table"],
-       rT = {
-         Damage: {
-           translationKey: "enchantments:damageDescription"
-         },
-         "Attack Speed": {
-           translationKey: "enchantments:attackSpeedDescription"
- ... (66 more removed lines; see GitHub link above)
+     let Op = !1;
+     async function Dp(pp, op) {
+       if (!Op) {
+         Op = !0;
+         try {
+           const [{
+             reloadBloxd: Zp
+           }, {
+             NotificationProvider: Tp
+           }] = await Promise.all([Promise.resolve().then((() => gp(2348))), Promise.resolve().then((() => gp(1840)))]);
+           if (!pp || !0 === await Tp.showPromptPopup({
+               title: "Unsaved changes",
+               subtitle: "Exit and lose your unsaved changes?",
+               confirmText: "Exit",
+               destructive: !0,
+               cancelText: "Cancel",
+ ... (4 more added lines; see GitHub link above)
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L15513-L15620` → after: `L1012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR1012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L1012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/138.js#L1012) · [Before (L15513-L15620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/138.js#L15513-L15620)

```diff
-       };
- 
-     function xT(TT) {
-       var wT;
-       return null !== (wT = rT[TT]) && void 0 !== wT ? wT : {
-         translationKey: ""
-       }
-     }
-     const YT = {
-       "Wood Enchanting Table": [{
-         min: 1,
-         max: 2
-       }, {
-         min: 3,
-         max: 4
-       }, {
- ... (92 more removed lines; see GitHub link above)
+         Op = !1
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L15624-L15644` → after: `L1016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR1016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L1016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/138.js#L1016) · [Before (L15624-L15644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/138.js#L15624-L15644)

```diff
-   37467: (TT, wT, NT) => {
-     NT.d(wT, {
-       d: () => dT
-     });
-     const dT = 10
-   },
-   37344: (TT, wT, NT) => {
-     NT.d(wT, {
-       b: () => dT,
-       c: () => yT,
-       g: () => YT,
-       h: () => rT,
-       j: () => xT
-     });
-     const dT = 4194304,
-       yT = 16777216,
- ... (5 more removed lines; see GitHub link above)
+   38565: (pp, op, gp) => {
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L15648-L15653` → after: `L1019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR1019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/138.js#L1019) · [Before (L15648-L15653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/138.js#L15648-L15653)

```diff
-       g: () => yT,
-       k: () => YT,
-       o: () => xT,
-       q: () => VT,
-       r: () => oT,
-       t: () => hT
+       e: () => Op
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L15655-L15665` → after: `L1021-L1028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR1021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L1021-L1028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/138.js#L1021-L1028) · [Before (L15655-L15665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/138.js#L15655-L15665)

```diff
-     var dT = NT(37344);
-     const yT = "/v1/part",
-       rT = "/v1/finish",
-       xT = "/v1/release",
-       YT = "/v1/relay",
-       GT = dT.b,
-       oT = 6e4,
-       VT = 15e3;
- 
-     function hT(TT) {
-       return Math.ceil(TT / 16384 * 1e3)
+     var Zp = gp(2611),
+       Tp = gp(1840);
+     async function zp(pp) {
+       return !0 === await Tp.NotificationProvider.showPromptPopup({
+         title: pp,
+         confirmText: "general:yes",
+         cancelText: "general:no"
+       }).getResult()
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L15667-L15669` → after: `L1030-L1033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR1030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L1030-L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/138.js#L1030-L1033) · [Before (L15667-L15669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/138.js#L15667-L15669)

```diff
-   },
-   37305: () => {},
-   37451: () => {}
+     async function Op(pp) {
+       return null === Zp.gameBridge.latest("connectedGame").websocketUrl || zp(pp)
+     }
+   }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/139.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/139.js` (166 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226)

#### 1. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L2)

```diff
- export const ids = [87, 139];
+ export const ids = [139];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L4)

```diff
-   40733: (TT, wT, NT) => {
+   41491: (pp, op, gp) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L9-L169` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L8) · [Before (L9-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L9-L169)

```diff
-       i: () => RT,
-       k: () => DT
-     });
-     var dT = NT(78),
-       yT = NT(93),
-       rT = NT(3873),
-       xT = NT(40326),
-       YT = NT(11521),
-       GT = NT(2496),
-       oT = NT(4684),
-       VT = NT(1608),
-       hT = NT(26),
-       mT = NT(425),
-       WT = NT(1826),
-       BT = NT(11528),
-       FT = (NT(40314), NT(1513));
- ... (145 more removed lines; see GitHub link above)
+       h: () => jp,
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L172-L174` → after: `L11-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L11-L12) · [Before (L172-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L172-L174)

```diff
-       o: () => mT,
-       r: () => DT,
-       t: () => ST
+       n: () => dp,
+       q: () => Up
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L176-L184` → after: `L14-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L14-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L14-L22) · [Before (L176-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L176-L184)

```diff
-     var dT = NT(37346),
-       yT = NT(4103),
-       rT = NT(4105),
-       xT = NT(11384),
-       YT = NT(1826),
-       GT = NT(40089),
-       oT = NT(78),
-       VT = NT(93),
-       hT = NT(1513);
+     var Zp = gp(38201),
+       Tp = gp(4273),
+       zp = gp(4281),
+       Op = gp(11654),
+       Dp = gp(1946),
+       ap = gp(41109),
+       Bp = gp(64),
+       Ip = gp(79),
+       lp = gp(1620);
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L188-L189` → after: `L26-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L26-L27) · [Before (L188-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L188-L189)

```diff
-       return (0, YT.j)(yT.h, (0, yT.D)()), (0, hT.jsx)(hT.Fragment, {
-         children: null === (TT = (0, yT.D)()) || void 0 === TT ? void 0 : TT.content
+       return (0, Dp.h)(Tp.c, (0, Tp.C)()), (0, lp.jsx)(lp.Fragment, {
+         children: null === (pp = (0, Tp.C)()) || void 0 === pp ? void 0 : pp.content
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L198-L199` → after: `L36-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L36-L37) · [Before (L198-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L198-L199)

```diff
-       (0, YT.j)(yT.h, (0, yT.D)());
-       const GT = null === (wT = (0, yT.D)()) || void 0 === wT ? void 0 : wT.menu;
+       (0, Dp.h)(Tp.c, (0, Tp.C)());
+       const ap = null === (op = (0, Tp.C)()) || void 0 === op ? void 0 : op.menu;
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L202-L203` → after: `L40-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L40-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L40-L41) · [Before (L202-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L202-L203)

```diff
-         NT || (null === GT || void 0 === GT || null === (TT = GT.onClose) || void 0 === TT || TT.call(GT), (0, rT.o)())
-       }), [NT, GT]), (0, oT.useEffect)((() => NT ? (0, xT.f)(rT.u, rT.f) : void 0), [NT]), (0, hT.jsx)(dT.e, {
+         gp || (null === ap || void 0 === ap || null === (pp = ap.onClose) || void 0 === pp || pp.call(ap), (0, zp.p)())
+       }), [gp, ap]), (0, Bp.useEffect)((() => gp ? (0, Op.d)(zp.y, zp.g) : void 0), [gp]), (0, lp.jsx)(Zp.e, {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L213` → after: `L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L51) · [Before (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L213)

```diff
-       return wT || (wT = new GT.e, BT.set(TT, wT)), wT
+       return op || (op = new ap.d, qp.set(pp, op)), op
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L223` → after: `L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L61) · [Before (L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L223)

```diff
-         id: `clientGameHud-${wT}`,
+         id: `clientGameHud-${op}`,
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L231` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L69) · [Before (L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L231)

```diff
-       return (0, GT.h)(FT(TT))
+       return (0, ap.e)(Cp(pp))
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L242` → after: `L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L80) · [Before (L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L242)

```diff
-     const DT = new GT.e;
+     const dp = new ap.d;
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L245` → after: `L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L83) · [Before (L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L245)

```diff
-       const TT = (0, GT.h)(DT);
+       const pp = (0, ap.e)(dp);
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L249` → after: `L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L87) · [Before (L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L249)

```diff
-           "--top-hud-floor": `${TT}px`
+           "--top-hud-floor": `${pp}px`
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L257` → after: `L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L95) · [Before (L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L257)

```diff
-   40695: (TT, wT, NT) => {
+   38237: (pp, op, gp) => {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L259-L260` → after: `L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L97) · [Before (L259-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L259-L260)

```diff
-       d: () => hT,
-       g: () => VT
+       d: () => bp
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L262-L263` → after: `L99-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L99-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L99-L100) · [Before (L262-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L262-L263)

```diff
-     var dT = NT(78),
-       yT = NT(1318),
+     var Zp = gp(1607),
+       Tp = gp(1396),
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L265-L268` → after: `L102-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L102-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L102-L106) · [Before (L265-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L265-L268)

```diff
-       xT = NT(1828),
-       YT = NT(1513);
-     const GT = 200,
-       oT = 160;
+       Op = gp(1981),
+       Dp = gp(1977),
+       ap = gp(2784),
+       Bp = gp(2552),
+       Ip = gp(1620);
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L270-L271` → after: `L108-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L108-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L108-L116) · [Before (L270-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L270-L271)

```diff
-     function VT() {
-       return window.matchMedia("(max-width: 900px)").matches
+     function lp(pp) {
+       return Array.isArray(pp) ? pp.map((pp => "object" === typeof pp && "style" in pp && pp.style ? {
+         ...pp,
+         style: {
+           ...pp.style,
+           colour: void 0,
+           color: void 0
+         }
+       } : pp)) : pp
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L276-L281` → after: `L122-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L122-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L122-L127) · [Before (L276-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L276-L281)

```diff
-         side: wT,
-         defaultSize: NT,
-         covers: yT,
-         onClose: VT,
-         className: hT,
-         children: mT
+         title: Tp,
+         buttonText: bp,
+         onClick: jp,
+         analyticsClick: qp,
+         touchPressOn: Cp,
+         compact: ip = !1
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L283-L298` → after: `L129-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L129-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L129-L132) · [Before (L283-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L283-L298)

```diff
-       const WT = (0, dT.useRef)(null),
-         [BT, FT] = (0, dT.useState)(null),
-         [RT, ST] = (0, dT.useState)(NT);
-       RT !== NT && (ST(NT), FT(null));
-       const AT = (0, dT.useRef)(null),
-         DT = "top" === wT || "bottom" === wT,
-         MT = TT => DT ? TT.clientY : TT.clientX,
-         uT = () => {
-           AT.current = null
-         };
-       return (0, YT.jsxs)("div", {
-         ref: WT,
-         className: rT()("ResizableSidePanel", wT && `ResizableSidePanel-${wT}`, hT, {
-           Covers: "always" === yT,
-           CoversWhenNarrow: "narrow" === yT,
-           Dragged: null !== BT
+       return (0, Ip.jsxs)(Zp.b, {
+         level: 2,
+         className: zp()("ShopHyperOffer", {
+           Compact: ip
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L300-L340` → after: `L134-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L134-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L134-L136) · [Before (L300-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L300-L340)

```diff
-         style: {
-           [DT ? "height" : "width"]: null !== BT && void 0 !== BT ? BT : NT
-         },
-         children: [mT, wT && (0, YT.jsx)("div", {
-           className: "ResizableSidePanelHandle",
-           role: "separator",
-           "aria-orientation": DT ? "horizontal" : "vertical",
-           onPointerDown: TT => {
-             if (0 !== TT.button) return;
-             TT.preventDefault();
-             const wT = WT.current,
-               NT = Array.from(wT.parentElement.children).reduce(((TT, NT) => {
-                 const dT = getComputedStyle(NT);
-                 if (NT === wT || "0" === dT.flexGrow) return TT;
-                 const yT = DT ? dT.minHeight : dT.minWidth,
-                   rT = parseFloat(yT);
- ... (25 more removed lines; see GitHub link above)
+         "data-pad-focusable": !0,
+         ...(0, Op.getAnalyticsClickAttributes)(qp),
+         ...Cp ? (0, Dp.h)(jp, Cp) : {
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L346-L420` → after: `L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L155) · [Before (L346-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L346-L420)

```diff
-   40660: (TT, wT, NT) => {
-     NT.d(wT, {
-       b: () => GT,
-       c: () => YT,
-       f: () => xT
-     });
-     var dT = NT(40667),
-       yT = NT(40674),
-       rT = NT(1513);
-     const xT = new dT.c("aiHelperMistralSafetyCheck"),
-       YT = new yT.e((() => {
-         xT.set(!0)
-       }), {
-         title: "aiHelperSafetyCheck:title",
-         confirmText: "aiHelperSafetyCheck:turnOn",
-         notice: async () => {
- ... (59 more removed lines; see GitHub link above)
+   7539: (pp, op, gp) => {
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L422-L423` → after: `L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L157) · [Before (L422-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L422-L423)

```diff
-       b: () => yT,
-       e: () => dT
+       b: () => Dp
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L425-L429` → after: `L159-L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L159-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L159-L162) · [Before (L425-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L425-L429)

```diff
-     const dT = {
-       key: "worldCode",
-       label: "World Code",
-       codeBlock: !1
-     };
+     var Zp = gp(64),
+       Tp = gp(1396),
+       zp = gp.n(Tp),
+       Op = gp(1620);
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L431-L438` → after: `L164-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L164-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L164-L185) · [Before (L431-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L431-L438)

```diff
-     function yT(TT, wT, NT) {
-       return {
-         key: TT,
-         label: `Code block at ${wT.join(", ")}`,
-         codeBlock: !0,
-         pos: wT,
-         canChangePos: NT
-       }
+     function Dp(pp) {
+       let {
+         columns: op,
+         rows: gp,
+         getRowKey: Tp,
+         renderRow: Dp,
+         className: ap
+       } = pp;
+       return (0, Op.jsxs)("table", {
+         className: zp()("Table", ap),
+         children: [(0, Op.jsx)("thead", {
+           children: (0, Op.jsx)("tr", {
+             children: op.map((pp => (0, Op.jsx)("th", {
+               children: pp.header
+             }, pp.key)))
+           })
+ ... (6 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L441` → after: `L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L188) · [Before (L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L441)

```diff
-   40709: (TT, wT, NT) => {
+   41516: (pp, op, gp) => {
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L445-L446` → after: `L191-L192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L191-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L191-L192) · [Before (L445-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L445-L446)

```diff
-       h: () => xT,
-       j: () => yT
+       e: () => Tp,
+       i: () => zp
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L448-L449` → after: `L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L194) · [Before (L448-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L448-L449)

```diff
-     const dT = "code block",
-       yT = "World Code/";
+     var Zp = gp(64);
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L452` → after: `L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L197) · [Before (L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L452)

```diff
-       return TT.trim().toLowerCase().startsWith(yT.toLowerCase())
+       return Dp(pp, ap)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L456-L510` → after: `L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L201) · [Before (L456-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L456-L510)

```diff
-       return TT.trim().slice(yT.length).replace(/^\.?\//, "")
-     }
-   },
-   40667: (TT, wT, NT) => {
-     NT.d(wT, {
-       c: () => GT,
-       d: () => VT
-     });
-     var dT = NT(78),
-       yT = NT(32),
-       rT = NT(46);
-     let xT = null;
-     async function YT() {
-       var TT, wT;
-       return xT ??= Promise.resolve().then((() => NT(1345))).then((TT => TT.userContextManager)), null !== (TT = null === (wT = (await xT).peekCurrentUserContextOwner()) || void 0 === wT ? void 0 : wT.whamm) && void 0 !== TT ? TT : null
-     }
- ... (39 more removed lines; see GitHub link above)
+       return Dp(pp, Bp)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L514-L517` → after: `L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L205) · [Before (L514-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L514-L517)

```diff
-       return {
-         answer: TT.get(),
-         hasPlayer: null !== TT.getPlayer()
-       }
+       return `${Math.floor(pp/60)}:${String(pp%60).padStart(2,"0")}`
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L520-L521` → after: `L208-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L208-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L208-L209) · [Before (L520-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L520-L521)

```diff
-     function VT(TT) {
-       const [wT, NT] = (0, dT.useState)((() => oT(TT)));
+     function Dp(pp, op) {
+       const [, gp] = (0, Zp.useState)(null);
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L523-L556` → after: `L211-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L211-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L211-L220) · [Before (L523-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L523-L556)

```diff
-         const wT = TT.subscribe((() => {
-           NT(oT(TT))
-         }));
-         return TT.refresh(), wT
-       }), [TT]), wT
-     }
-   },
-   40682: (TT, wT, NT) => {
-     NT.d(wT, {
-       d: () => xT,
-       g: () => oT,
-       i: () => VT,
-       k: () => GT,
-       m: () => hT
-     });
-     var dT = NT(78),
- ... (18 more removed lines; see GitHub link above)
+         if (0 === pp) return;
+         const Zp = window.setInterval((() => {
+           const Zp = op(pp);
+           gp((op => (null === op || void 0 === op ? void 0 : op.endsAt) === pp && op.value === Zp ? op : {
+             endsAt: pp,
+             value: Zp
+           }))
+         }), 250);
+         return () => {
+           window.clearInterval(Zp)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L558` → after: `L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L222) · [Before (L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L558)

```diff
-       }
+       }), [pp, op]), op(pp)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L562` → after: `L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L226) · [Before (L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L562)

```diff
-       return "boolean" === typeof TT ? TT : null
+       return (pp - performance.now()) / 1e3
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L569-L573` → after: `L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L230) · [Before (L569-L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L569-L573)

```diff
-       const [wT, NT] = (0, dT.useState)(TT.get);
-       return (0, dT.useEffect)((() => {
-         const wT = TT.subscribe(NT);
-         return NT(TT.get()), wT
-       }), [TT]), [wT, TT.set]
+       return Math.max(0, Math.ceil(ap(pp)))
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L576` → after: `L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L233) · [Before (L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L576)

```diff
-   40637: (TT, wT, NT) => {
+   11654: (pp, op, gp) => {
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L578` → after: `L235-L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L235-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L235-L236) · [Before (L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L578)

```diff
-       e: () => dT
+       c: () => zp,
+       d: () => Tp
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L580` → after: `L238-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L238-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L238-L251) · [Before (L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L580)

```diff
-     const dT = "CodeEditorPopup"
+     let Zp = null;
+     const Tp = function(pp) {
+         const op = {
+           cycle: pp,
+           canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
+         };
+         return Zp = op, () => {
+           Zp === op && (Zp = null)
+         }
+       },
+       zp = () => {
+         var pp;
+         return null !== (pp = Zp) && void 0 !== pp && pp.canCycle() ? Zp.cycle : null
+       }
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L582` → after: `L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L253) · [Before (L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L582)

```diff
-   40689: (TT, wT, NT) => {
+   65367: (pp, op, gp) => {
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L584-L585` → after: `L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L255) · [Before (L584-L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L584-L585)

```diff
-       b: () => oT,
-       f: () => GT
+       c: () => Tp
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L587-L608` → after: `L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L257) · [Before (L587-L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L587-L608)

```diff
-     var dT = NT(1720),
-       yT = NT(40660),
-       rT = NT(40682),
-       xT = NT(40637);
- 
-     function YT(TT, wT, NT) {
-       TT ? NT(!0) : dT.NotificationProvider.showPromptPopup({
-         title: wT,
-         confirmText: "general:yes",
-         destructive: !0,
-         cancelText: "general:no",
-         middleScreenPopupContainerClassName: xT.e
-       }).getResult().then((TT => {
-         !0 === TT && NT(!1)
-       }))
-     }
- ... (6 more removed lines; see GitHub link above)
+     const Zp = 1e3;
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L610-L611` → after: `L259-L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L259-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L259-L261) · [Before (L610-L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L610-L611)

```diff
-     function oT(TT) {
-       YT(TT, "codeEditorAiKeySafetyCheck:offWarning", rT.i.set)
+     function Tp(pp, op) {
+       const gp = performance.now() + pp;
+       return 0 !== op && Math.abs(gp - op) < Zp ? op : gp
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L614` → after: `L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L264) · [Before (L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L614)

```diff
-   40655: (TT, wT, NT) => {
+   41290: (pp, op, gp) => {
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L626-L631` → after: `L270-L272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L270-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L270-L272) · [Before (L626-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L626-L631)

```diff
-       l: () => YT,
-       o: () => VT,
-       s: () => WT,
-       u: () => RT,
-       w: () => MT,
-       z: () => gT
+       m: () => ap,
+       p: () => jp,
+       r: () => Bp
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L633-L642` → after: `L274-L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L274-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L274-L277) · [Before (L633-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L633-L642)

```diff
-     var dT = NT(4075),
-       yT = NT(40649);
-     const rT = "bloxd-world-code-directory-sync",
-       xT = "handles",
-       YT = "[INVALID SCHEMATIC PLACEHOLDER]";
- 
-     function GT(TT, wT) {
-       return `${TT}::${wT}`
-     }
-     const oT = new Set(["node_modules", ".git"]);
+     var Zp = gp(20),
+       Tp = gp(1817);
+     const zp = "clientGameKillfeedChanged";
+     let Op = null;
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L645` → after: `L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L280) · [Before (L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L645)

```diff
-       return "undefined" !== typeof window && "function" === typeof window.showDirectoryPicker
+       return (0, Tp.f)() ? null : Op
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L649-L709` → after: `L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L284) · [Before (L649-L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L649-L709)

```diff
-       return new Promise(((TT, wT) => {
-         const NT = indexedDB.open(rT, 1);
-         NT.onupgradeneeded = () => {
-           const TT = NT.result;
-           TT.objectStoreNames.contains(xT) || TT.createObjectStore(xT)
-         }, NT.onsuccess = () => {
-           TT(NT.result)
-         }, NT.onerror = () => {
-           var TT;
-           wT(null !== (TT = NT.error) && void 0 !== TT ? TT : new Error("Failed to open directory sync IndexedDB"))
-         }
-       }))
-     }
-     async function mT(TT, wT) {
-       const NT = await hT();
-       try {
- ... (45 more removed lines; see GitHub link above)
+       Zp.e.Zl(zp)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L711-L728` → after: `L286-L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L286-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L286-L289) · [Before (L711-L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L711-L728)

```diff
-     async function FT(TT) {
-       const wT = {
-         mode: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "readwrite"
-       };
-       return "granted" === await TT.queryPermission(wT) || "granted" === await TT.requestPermission(wT)
-     }
-     async function RT(TT) {
-       if (!VT()) return null;
-       try {
-         const wT = await window.showDirectoryPicker({
-           mode: "readwrite"
-         });
-         return await mT(TT, wT), wT
-       } catch (wT) {
-         if (function(TT) {
-             return TT instanceof DOMException && "AbortError" === TT.name
- ... (2 more removed lines; see GitHub link above)
+ 
+     function Bp(pp) {
+       return Op = pp, ap(), () => {
+         Op === pp && (Op = null, ap())
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L732-L733` → after: `L295-L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L295-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L295-L296) · [Before (L732-L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L732-L733)

```diff
-     function ST(TT) {
-       return TT.startsWith(".") || oT.has(TT)
+     function bp() {
+       return (0, Tp.f)() ? null : lp
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L737-L741` → after: `L300-L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L300-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L300-L302) · [Before (L737-L741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L737-L741)

```diff
-       if (!TT) return !0;
-       const wT = TT.split("/");
-       for (const NT of wT)
-         if ("" === NT || "." === NT || ".." === NT) return !1;
-       return !0
+       return lp = pp, Zp.e.Zl(Ip), () => {
+         lp === pp && (lp = null, Zp.e.Zl(Ip))
+       }
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L743-L750` → after: `L304-L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L304-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L304-L326) · [Before (L743-L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L743-L750)

```diff
-     async function DT(TT, wT, NT) {
-       for await (const [rT, xT] of TT.entries()) {
-         if ("directory" === xT.kind) {
-           if (ST(rT)) continue;
-           const TT = wT ? `${wT}/${rT}` : rT;
-           if (!AT(TT)) continue;
-           await DT(xT, TT, NT);
-           continue
+   },
+   65362: (pp, op, gp) => {
+     gp.d(op, {
+       d: () => zp,
+       e: () => Op
+     });
+     var Zp = gp(20),
+       Tp = gp(1901);
+     class zp {
+       constructor(pp, op) {
+         this.sliceEvent = pp, this.slices = op, this.seq = 0
+       }
+       get(pp) {
+         return this.slices[pp]
+       }
+       set(pp, op) {
+ ... (7 more added lines; see GitHub link above)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L763-L867` → after: `L331-L332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L331-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L331-L332) · [Before (L763-L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L763-L867)

```diff
-     function uT(TT) {
-       return !(!TT || TT !== TT.trim() || TT.startsWith("/") || TT.includes("\\") || TT.includes("\0")) && AT(TT)
-     }
-     async function fT(TT, wT, NT) {
-       const dT = wT.split("/"),
-         yT = dT[dT.length - 1];
-       let rT = TT;
-       for (let xT = 0; xT < dT.length - 1; xT++) rT = await rT.getDirectoryHandle(dT[xT], {
-         create: NT
-       });
-       return {
-         dir: rT,
-         fileName: yT
-       }
-     }
-     async function kT(TT, wT, NT) {
- ... (89 more removed lines; see GitHub link above)
+     function Op(pp, op) {
+       return (0, Tp.b)(pp.sliceEvent(op), (() => pp.get(op)))
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L870-L899` → after: `L344-L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L344-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L344-L361) · [Before (L870-L899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L870-L899)

```diff
-     function iT(TT, wT) {
-       var NT, dT;
-       let yT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-       const rT = null !== (NT = yT.debounceMs) && void 0 !== NT ? NT : 300,
-         xT = null !== (dT = yT.pollMs) && void 0 !== dT ? dT : 1e3;
-       let YT = !1,
-         GT = null,
-         oT = null,
-         VT = null;
-       const hT = () => {
-           YT || (GT && clearTimeout(GT), GT = setTimeout((() => {
-             GT = null, mT()
-           }), rT))
-         },
-         mT = async () => {
-           if (!YT) try {
- ... (14 more removed lines; see GitHub link above)
+     function Dp(pp) {
+       let {
+         place: op,
+         hidden: gp = !1,
+         children: Zp
+       } = pp;
+       return "OverHotbar" !== op ? (0, Op.jsx)("div", {
+         className: Tp()("ClientGameCentreSlot", op, {
+           Hidden: gp
+         }),
+         children: Zp
+       }) : (0, Op.jsx)(zp.f, {
+         children: (0, Op.jsx)("div", {
+           className: "ClientGameOverHotbar",
+           children: (0, Op.jsx)("div", {
+             className: "ClientGameCentreSlot OverHotbar",
+ ... (2 more added lines; see GitHub link above)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L901-L908` → after: `L363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L363) · [Before (L901-L908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L901-L908)

```diff
-       } catch (BT) {
-         console.warn("[WorldCodeDirectorySync] FileSystemObserver unavailable, falling back to polling", BT), VT = null
-       }
-       return VT || (oT = setInterval((() => {
-         hT()
-       }), xT)), () => {
-         YT = !0, GT && clearTimeout(GT), oT && clearInterval(oT), VT && VT.disconnect()
-       }
+       })
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L911` → after: `L366-L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L366-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L366-L385) · [Before (L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L911)

```diff
-   40262: (TT, wT, NT) => {
+   65375: (pp, op, gp) => {
+     gp.d(op, {
+       c: () => Op
+     });
+     var Zp = gp(2670),
+       Tp = gp(65353),
+       zp = gp(1620);
+ 
+     function Op(pp) {
+       let {
+         status: op,
+         cards: gp
+       } = pp;
+       const Op = (0, Zp.i)("localPlayerAlive");
+       return (0, Tp.l)() ? null : (0, zp.jsxs)(zp.Fragment, {
+         children: [op, Op && gp]
+ ... (4 more added lines; see GitHub link above)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L915` → after: `L388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L388) · [Before (L915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L915)

```diff
-       h: () => lT,
+       g: () => rp,
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L917` → after: `L390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L390) · [Before (L917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L917)

```diff
-       j: () => XT
+       k: () => Up
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L919-L920` → after: `L392-L393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L392-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L392-L393) · [Before (L919-L920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L919-L920)

```diff
-     var dT = NT(78),
-       yT = NT(1318),
+     var Zp = gp(64),
+       Tp = gp(1396),
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L922-L947` → after: `L395-L402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L395-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L395-L402) · [Before (L922-L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L922-L947)

```diff
-       xT = NT(4720),
-       YT = NT(425),
-       GT = NT(4081),
-       oT = NT(5984),
-       VT = NT(32),
-       hT = NT(2517),
-       mT = NT(46),
-       WT = NT(2541),
-       BT = NT(26),
-       FT = NT(2454),
-       RT = NT(1777),
-       ST = NT(11546),
-       AT = NT(2485),
-       DT = NT(1414),
-       MT = NT(40266),
-       uT = NT(1513);
- ... (10 more removed lines; see GitHub link above)
+       Op = gp(1875),
+       Dp = gp(1607),
+       ap = gp(38592),
+       Bp = gp(41516),
+       Ip = gp(18),
+       lp = gp(1521),
+       bp = gp(1620);
+     const jp = 10;
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L949-L999` → after: `L404-L421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L404-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L404-L421) · [Before (L949-L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L949-L999)

```diff
-     function XT(TT, wT, NT) {
-       const yT = (0, dT.useRef)(NT);
-       yT.current = NT;
-       const rT = (0, dT.useRef)({
-         card: TT,
-         ms: 0
-       });
-       (0, dT.useEffect)((() => {
-         if (wT || null === TT) return;
-         rT.current.card !== TT && (rT.current = {
-           card: TT,
-           ms: 0
-         });
-         const NT = rT.current,
-           dT = performance.now(),
-           xT = setTimeout((() => {
- ... (35 more removed lines; see GitHub link above)
+     function qp(pp) {
+       let {
+         waiting: op,
+         waitingFor: gp,
+         startsAt: Tp,
+         lead: zp,
+         children: Op
+       } = pp;
+       const [Bp, Ip] = (0, Zp.useState)(null), [lp, jp] = (0, Zp.useState)(null), {
+         top: qp
+       } = (0, ap.I)(Bp, lp);
+       return (0, bp.jsx)("div", {
+         ref: jp,
+         className: "LobbyStatusContainer",
+         style: null === qp ? void 0 : {
+           top: qp
+ ... (2 more added lines; see GitHub link above)
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L1001-L1009` → after: `L423-L433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L423-L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L423-L433) · [Before (L1001-L1009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L1001-L1009)

```diff
-           className: rT()("ControlsTutorialDiv", {
-             Covered: FT
-           }),
-           children: [(0, uT.jsx)(lT, {}), (0, uT.jsx)(gT, {
-             header: "Sprint",
-             noaAction: "sprint"
-           }), (0, uT.jsx)(gT, {
-             header: "Jump",
-             noaAction: "jump"
+           className: "LobbyStatus",
+           children: [(0, bp.jsx)(Cp, {
+             waiting: op,
+             waitingFor: gp,
+             startsAt: Tp,
+             lead: zp
+           }), void 0 !== Op && (0, bp.jsx)(Dp.b, {
+             level: 3,
+             surface: "hud",
+             className: "LobbyStatusRow",
+             children: Op
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L1011-L1015` → after: `L435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L435) · [Before (L1011-L1015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L1011-L1015)

```diff
-         }) : null, DT && (0, uT.jsx)(bT, {
-           covered: FT
-         }), (0, uT.jsx)(eT, {
-           showingMovementControls: "done" !== yT
-         })]
+         })
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L1017` → after: `L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L437) · [Before (L1017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L1017)

```diff
-     }));
+     }
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L1019-L1027` → after: `L439-L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L439-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L439-L460) · [Before (L1019-L1027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L1019-L1027)

```diff
-     function lT() {
-       const TT = (0, RT.y)();
-       return (0, uT.jsxs)("div", {
-         className: "KeyControlDiv",
-         children: [(0, uT.jsx)("div", {
-           className: "KeyHeader",
-           children: "Move"
-         }), TT && (0, uT.jsx)(FT.b, {
-           noaAction: "forward"
+     function Cp(pp) {
+       let {
+         waiting: op,
+         waitingFor: gp,
+         startsAt: Zp,
+         lead: Tp
+       } = pp;
+       const {
+         t: Op
+       } = (0, lp.D)(), ap = (0, Bp.i)(op ? 0 : Zp);
+       return (0, bp.jsxs)(Dp.b, {
+         level: 3,
+         surface: "hud",
+         className: "LobbyCountdown",
+         children: [void 0 !== Tp && (0, bp.jsx)("span", {
+           className: "LobbyCountdownLead",
+ ... (6 more added lines; see GitHub link above)
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L1029-L1042` → after: `L462-L469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L462-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L462-L469) · [Before (L1029-L1042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L1029-L1042)

```diff
-           children: [(0, uT.jsx)("div", {
-             className: "WasdKeysTopRow",
-             children: (0, uT.jsx)(FT.b, {
-               noaAction: "forward"
-             })
-           }), (0, uT.jsxs)("div", {
-             className: "WasdKeysBottomRow",
-             children: [(0, uT.jsx)(FT.b, {
-               noaAction: "left"
-             }), (0, uT.jsx)(FT.b, {
-               noaAction: "backward"
-             }), (0, uT.jsx)(FT.b, {
-               noaAction: "right"
-             })]
+           children: [(0, bp.jsx)("span", {
+             className: "LobbyCountdownLabel",
+             children: Op("clientGameLobby:startingIn")
+           }), (0, bp.jsx)("span", {
+             className: zp()("LobbyCountdownTime", {
+               Soon: ap < jp
+             }),
+             children: (0, Bp.d)(ap)
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L1050` → after: `L477-L483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L477-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L477-L483) · [Before (L1050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L1050)

```diff
-         covered: wT
+         count: op,
+         cap: gp,
+         mine: Zp,
+         style: Tp,
+         label: Op,
+         className: Dp,
+         title: ap
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L1054-L1057` → after: `L487-L491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L487-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L487-L491) · [Before (L1054-L1057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L1054-L1057)

```diff
-       } = (0, DT.G)(), dT = (0, GT.l)("useInventory");
-       return (0, uT.jsxs)("div", {
-         className: rT()("ControlsTutorialDiv", {
-           Covered: wT
+       } = (0, lp.D)();
+       return (0, bp.jsxs)("span", {
+         className: zp()("LobbyPad", Dp, {
+           Mine: Zp,
+           Full: op >= gp
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L1059-L1070` → after: `L493-L500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L493-L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L493-L500) · [Before (L1059-L1070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L1059-L1070)

```diff
-         children: [(0, uT.jsx)(gT, {
-           header: NT("controller:tutorialMine"),
-           noaAction: "primary-fire"
-         }), (0, uT.jsx)(gT, {
-           header: NT("controller:tutorialPlace"),
-           noaAction: "alt-fire"
-         }), !1 !== dT && (0, uT.jsx)(gT, {
-           header: NT("controller:tutorialInventory"),
-           noaAction: "OpenInventory"
-         }), (0, uT.jsx)(gT, {
-           header: NT("controller:tutorialPause"),
-           noaAction: "OpenSettings"
+         style: Tp,
+         title: ap,
+         children: [Op, (0, bp.jsx)("span", {
+           className: "LobbyPadCount",
+           children: Bp("clientGameLobby:teamCount", {
+             count: op,
+             cap: gp
+           })
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L1077-L1078` → after: `L507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L507) · [Before (L1077-L1078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L1077-L1078)

```diff
-         header: wT,
-         noaAction: NT
+         onPad: op
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L1080-L1087` → after: `L509-L516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L509-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L509-L516) · [Before (L1080-L1087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L1080-L1087)

```diff
-       return (0, uT.jsxs)("div", {
-         className: "KeyControlDiv",
-         children: [(0, uT.jsx)("div", {
-           className: "KeyHeader",
-           children: wT
-         }), (0, uT.jsx)(FT.b, {
-           noaAction: NT
-         })]
+       const {
+         t: gp
+       } = (0, lp.D)(), {
+         isTouchScreen: Zp
+       } = (0, Ip.m)(["isTouchScreen"]);
+       return (0, bp.jsx)("span", {
+         className: "LobbyTeamHint",
+         children: gp(Zp ? "clientGameLobby:teamHintTouch" : op ? "clientGameLobby:teamHintSwitch" : "clientGameLobby:teamHintPick")
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L1093` → after: `L522-L523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L522-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L522-L523) · [Before (L1093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L1093)

```diff
-         showingMovementControls: wT
+         count: op,
+         max: gp
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L1096-L1134` → after: `L526-L535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L526-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L526-L535) · [Before (L1096-L1134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L1096-L1134)

```diff
-         isTouchScreen: NT
-       } = (0, BT.i)(["isTouchScreen"]), yT = (0, RT.y)(), rT = (0, AT.e)("OpenShop"), [xT, YT] = (0, dT.useState)(!1), oT = `SeenShopControls|${(0,WT.i)("connectedGame",(TT=>TT.gameNameWithVariation))}`, FT = () => (!(0, RT.j)() || null !== (0, ST.b)("OpenShop")) && !mT.i.getItem … [truncated]
-         YT(!1)
-       }), 7e3));
-       (0, dT.useEffect)((() => {
-         let TT;
-         const wT = VT.h.subscribe("showShopTutorial", (() => {
-           FT() && (TT = DT())
-         }));
-         return () => {
-           clearTimeout(TT), VT.h.unsubscribe(wT)
-         }
-       }), [wT]);
-       const MT = (0, dT.useRef)();
-       return (0, GT.h)("currencyAmounts", (TT => {
-         if (FT()) {
- ... (23 more removed lines; see GitHub link above)
+         t: Zp
+       } = (0, lp.D)();
+       return (0, bp.jsxs)("span", {
+         className: "LobbyPlayers",
+         children: [(0, bp.jsx)(Op.e, {
+           name: "user-group"
+         }), Zp("clientGameLobby:players", {
+           count: op,
+           max: gp
+         })]
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L1138` → after: `L539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L539) · [Before (L1138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L1138)

```diff
-   40326: (TT, wT, NT) => {
+   65341: (pp, op, gp) => {
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L1141` → after: `L542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L542) · [Before (L1141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L1141)

```diff
-       c: () => lT
+       d: () => ap
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L1143-L1190` → after: `L544-L588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L544-L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L544-L588) · [Before (L1143-L1190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L1143-L1190)

```diff
-     var dT = NT(78);
-     const yT = NT.p + "static/media/aurora-cyan.ec10744a9576b86dd038.webp",
-       rT = NT.p + "static/media/aurora-green.0b41aab0b7e9678f0336.webp",
-       xT = NT.p + "static/media/aurora-ridge.12dfd899e33ef0a49cb4.webp",
-       YT = NT.p + "static/media/aurora-violet.f36766b37636be583b9b.webp",
-       GT = NT.p + "static/media/bee-comb.7ca584cc243d65315fda.webp",
-       oT = NT.p + "static/media/candy-cane.6a2cb77dba454db36370.webp",
-       VT = NT.p + "static/media/halloween-bat-body.c7f8ffdc73eac142abf1.webp",
-       hT = NT.p + "static/media/halloween-bat-wing.5fad5ac68a247a29cde5.webp",
-       mT = NT.p + "static/media/halloween-bat-wing-right.e368a95cf9a625d68f64.webp",
-       WT = NT.p + "static/media/halloween-hills-far.2a9db4b21c8e60356203.webp",
-       BT = NT.p + "static/media/halloween-hills-near.443ece8fd230d5e58b49.webp",
-       FT = NT.p + "static/media/halloween-manor.1e8ae22e6cf85dde79ba.webp",
-       RT = NT.p + "static/media/halloween-manor-windows.8bf88979cc65bdb11fd8.webp",
-       ST = NT.p + "static/media/halloween-tree.b09fcecbb3f005e2c89b.webp",
-       AT = NT.p + "static/media/jingle-bell.d1f586c0008cb19f7204.webp",
- ... (32 more removed lines; see GitHub link above)
+     var Zp = gp(65346),
+       Tp = gp(45343),
+       zp = gp(20);
+     const Op = "clientGame:mapVote";
+     class Dp {
+       constructor(pp, op) {
+         this.Zl = pp, this.api = op, this.view = {
+           hidden: !1,
+           pending: null
+         }, this.unsent = !1, this.spacingTimer = null, this.cardsKey = "", this.pendingTimer = null, this.vote = pp => {
+           this.unsent = !0, this.set({
+             hidden: !0,
+             pending: pp
+           }), this.flush()
+         }, this.addMap = (pp, op) => {
+           this.api.sendMessageToServer(Zp.e, {
+ ... (29 more added lines; see GitHub link above)
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L1192` → after: `L590-L612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L590-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L590-L612) · [Before (L1192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L1192)

```diff
-       }), [])
+       }
+       dispose() {
+         this.clearPendingTimer(), null !== this.spacingTimer && (clearTimeout(this.spacingTimer), this.spacingTimer = null)
+       }
+       flush() {
+         const pp = this.view.pending;
+         this.unsent && null !== pp && null === this.spacingTimer && (this.unsent = !1, this.api.sendMessageToServer(Zp.l, {
+           lobbyMapKey: pp
+         }), this.spacingTimer = setTimeout((() => {
+           this.spacingTimer = null, this.flush()
+         }), 1e3), this.clearPendingTimer(), this.pendingTimer = setTimeout((() => {
+           this.pendingTimer = null, this.unsent || this.view.pending !== pp || this.set({
+             ...this.view,
+             pending: null
+           })
+         }), Tp.b))
+ ... (7 more added lines; see GitHub link above)
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L1215-L1302` → after: `L616-L618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L616-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L616-L618) · [Before (L1215-L1302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L1215-L1302)

```diff
-       let {
-         className: wT,
-         triggerElementRef: NT,
-         options: YT
-       } = TT;
-       const {
-         t: ST
-       } = (0, xT.G)(), [AT, DT] = (0, yT.useState)(!1), [MT, uT] = (0, yT.useState)({
-         x: 0,
-         y: 0
-       }), fT = (0, yT.useRef)(null);
-       (0, yT.useEffect)((() => {
-         let TT = null;
-         const wT = wT => {
-             TT = {
-               x: wT.clientX,
- ... (72 more removed lines; see GitHub link above)
+       return new Dp((pp => {
+         zp.e.Zl(Op, pp, !0)
+       }), pp)
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L1305` → after: `L621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L621) · [Before (L1305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L1305)

```diff
-   40255: (TT, wT, NT) => {
+   65383: (pp, op, gp) => {
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L1307` → after: `L623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L623) · [Before (L1307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L1307)

```diff
-       d: () => GD
+       c: () => io
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L1309-L1312` → after: `L625-L626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L625-L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L625-L626) · [Before (L1309-L1312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L1309-L1312)

```diff
-     NT(40252);
-     var dT = NT(2363),
-       yT = NT(78),
-       rT = NT(1318),
+     var Zp = gp(64),
+       Tp = gp(1396),
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L1314-L1317` → after: `L628-L676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L628-L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L628-L676) · [Before (L1314-L1317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L1314-L1317)

```diff
-       YT = NT(3254),
-       GT = NT(1826),
-       oT = NT(2445),
-       VT = NT(1513);
+       Op = gp(65346),
+       Dp = gp(41491),
+       ap = gp(1875),
+       Bp = gp(38237),
+       Ip = gp(2699),
+       lp = gp(2682),
+       bp = gp(7537),
+       jp = gp(1607),
+       qp = gp(4191),
+       Cp = gp(2561),
+       ip = gp(6651),
+       Up = gp(5196),
+       rp = gp(1946),
+       dp = gp(1662),
+       Vp = gp(1678),
+       vp = gp(18),
+ ... (33 more added lines; see GitHub link above)
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L1320-L1351` → after: `L679-L680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L679-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L679-L680) · [Before (L1320-L1351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L1320-L1351)

```diff
-       const TT = 2e3,
-         [wT, NT] = (0, yT.useState)(null),
-         [dT, rT] = (0, yT.useState)(null),
-         hT = (0, yT.useRef)(null);
-       (0, GT.i)("showBottomMessage", (wT => {
-         let {
-           message: NT,
-           timeoutLength: dT = TT,
-           type: yT
-         } = wT;
-         rT({
-           message: NT,
-           type: yT
-         }), clearTimeout(hT.current), hT.current = setTimeout((() => {
-           rT(null)
-         }), dT)
- ... (16 more removed lines; see GitHub link above)
+       var pp, op;
+       return null !== (pp = null === (op = kp(Op.d)) || void 0 === op ? void 0 : op.price) && void 0 !== pp ? pp : null
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L1359-L1368` → after: `L683-L701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L683-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L683-L701) · [Before (L1359-L1368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L1359-L1368)

```diff
-     function ST() {
-       let TT;
-       const wT = () => {
-           clearTimeout(TT), TT = setTimeout((() => {
-             BT.gameBridge.latest("connectedGame").replay || (WT.h.Xh("kickedForAfk"), BT.gameBridge.send("leaveGame", {
-               reloadPath: "/"
-             }), (0, FT.navigatePreserveSearch)("/"))
-           }), 3e5)
-         },
-         NT = () => {
+     function Ep(pp, op, gp, Tp) {
+       const {
+         t: zp
+       } = (0, Fp.D)(), [Dp, ap] = (0, Zp.useState)(!1), [Bp, Ip] = (0, Zp.useState)(!1), lp = Tp && "open" === (null === pp || void 0 === pp ? void 0 : pp[0]) ? pp[1] : null, bp = Tp && "pending" === (null === pp || void 0 === pp ? void 0 : pp[0]);
+       (0, Zp.useEffect)((() => {
+         if (!Tp) return;
+         op.showAddMap(!0);
+         const pp = setInterval((() => {
+           op.showAddMap(!0)
+         }), Hp);
+         return () => {
+           clearInterval(pp), op.showAddMap(!1)
+         }
+       }), [Tp, op]), (0, Zp.useEffect)((() => {
+         if (!Bp) return;
+         const pp = setTimeout((() => {
+ ... (3 more added lines; see GitHub link above)
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L1370-L1372` → after: `L703-L752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L703-L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L703-L752) · [Before (L1370-L1372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L1370-L1372)

```diff
-         };
-       return window.addEventListener("focus", NT), window.addEventListener("blur", wT), () => {
-         window.removeEventListener("blur", wT), window.removeEventListener("focus", NT), clearTimeout(TT)
+         }
+       }), [Bp, pp]);
+       const jp = bp || void 0 !== pp && null !== pp && "open" !== pp[0];
+       (0, Zp.useEffect)((() => {
+         jp && Bp && Ip(!1)
+       }), [jp, Bp]), (0, Zp.useEffect)((() => {
+         null === lp && ap(!1)
+       }), [lp]);
+       return {
+         maps: lp,
+         adding: bp || Bp,
+         pickerOpen: Dp && null !== lp,
+         pressAdd: () => {
+           (0, np.f)({
+             id: "map_vote.add_map"
+           }), ap(!0)
+ ... (34 more added lines; see GitHub link above)
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L1383-L1395` → after: `L756-L760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L756-L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L756-L760) · [Before (L1383-L1395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L1383-L1395)

```diff
-     function UT() {
-       return (0, VT.jsx)("svg", {
-         className: "TouchHand",
-         viewBox: "0 0 64 64",
-         "aria-hidden": !0,
-         children: (0, VT.jsx)("path", {
-           d: "M24 6c3 0 5 2 5 5v17l2-1c0-3 2-5 5-5s5 2 5 5l2-1c1-2 3-3 5-3 3 0 5 2 5 5l1 0c3 0 5 2 5 5v9c0 11-8 20-19 20h-4c-7 0-12-3-16-9L8 39c-2-3-1-6 2-7 2-1 5 0 6 2l3 4V11c0-3 2-5 5-5z",
-           strokeWidth: "3",
-           strokeLinejoin: "round"
-         })
-       })
-     }
-     const lT = (0, yT.memo)((function() {
+     function hp(pp) {
+       let {
+         name: op,
+         src: gp
+       } = pp;
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L1398-L1569` → after: `L763-L809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L763-L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L763-L809) · [Before (L1398-L1569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L1398-L1569)

```diff
-       } = (0, kT.G)(), wT = (0, DT.i)(), [NT, dT] = (0, yT.useState)((() => !fT.i.getItem(XT))), rT = (0, yT.useRef)(0);
-       if ((0, yT.useEffect)((() => {
-           if (!NT || wT) return;
-           fT.i.setItem(XT, !0);
-           const TT = performance.now(),
-             yT = setTimeout((() => {
-               dT(!1)
-             }), 9e3 - rT.current);
-           return () => {
-             clearTimeout(yT), rT.current += performance.now() - TT
-           }
-         }), [NT, wT]), !NT) return null;
-       const YT = [
-         ["Stick", TT("controls:touchCardMove")],
-         ["Swipe", TT("controls:touchCardLook")],
-         ["Hold", TT("controls:touchCardBreak")],
- ... (156 more removed lines; see GitHub link above)
+       } = (0, Fp.D)();
+       return (0, Pp.jsxs)("div", {
+         className: "MapAddConfirmCard",
+         children: [(0, Pp.jsx)("img", {
+           alt: "",
+           src: gp
+         }), (0, Pp.jsx)("div", {
+           className: "MapAddConfirmName",
+           children: op
+         }), (0, Pp.jsx)("div", {
+           className: "MapAddConfirmText",
+           children: Zp("mapPick:confirmText")
+         })]
+       })
+     }
+ 
+ ... (31 more added lines; see GitHub link above)
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L1573` → after: `L813-L816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L813-L816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L813-L816) · [Before (L1573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L1573)

```diff
-         goals: wT
+         maps: op,
+         imageDir: gp,
+         onPick: Zp,
+         onBack: Tp
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L1577-L1580` → after: `L820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L820) · [Before (L1577-L1580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L1577-L1580)

```diff
-       } = (0, kT.G)(), {
-         steps: dT,
-         current: yT
-       } = wT, rT = dT.filter((TT => TT.done)).length, YT = dT[yT];
+       } = (0, Fp.D)();
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L1582-L1584` → after: `L822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L822) · [Before (L1582-L1584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L1582-L1584)

```diff
-         className: xT()("StarterGoalsCard", {
-           AllDone: void 0 === YT
-         }),
+         className: "MapAddPicker",
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L1586` → after: `L824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L824) · [Before (L1586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L1586)

```diff
-           className: "StarterGoalsHeader",
+           className: "MapVoteHeader MapAddPickerHeader",
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L1588-L1607` → after: `L826-L834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L826-L834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L826-L834) · [Before (L1588-L1607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L1588-L1607)

```diff
-             children: NT("classicGame:starterGoalsTitle")
-           }), (0, VT.jsxs)("span", {
-             children: [rT, "/", dT.length]
-           })]
-         }), YT && (0, VT.jsxs)("div", {
-           className: "StarterGoalsStep",
-           children: [(0, VT.jsx)("div", {
-             className: "StarterGoalsIcon",
-             children: (0, VT.jsx)(cT.b, {
-               itemName: YT.icon,
-               amount: 0
-             })
-           }), (0, VT.jsxs)("div", {
-             className: "StarterGoalsText",
-             children: [(0, VT.jsx)("div", {
-               children: NT(YT.textKey)
- ... (4 more removed lines; see GitHub link above)
+             className: "MapVoteTitle",
+             children: zp("mapPick:pickTitle")
+           }), (0, Pp.jsxs)("button", {
+             type: "button",
+             className: "MapVoteHide",
+             ...(0, Ap.h)(Tp, "pointerup"),
+             children: [(0, Pp.jsx)(ap.e, {
+               name: "arrow-left"
+             }), zp("mapPick:back")]
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L1609` → after: `L836-L848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L836-L848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L836-L848) · [Before (L1609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L1609)

```diff
-         }, YT.textKey)]
+         }), (0, Pp.jsx)("div", {
+           className: "MapAddPickerMaps",
+           children: op.map((pp => {
+             const [op, Tp, zp] = pp;
+             return (0, Pp.jsx)(Kp, {
+               name: Tp,
+               src: `/textures/games/${gp}/${zp}`,
+               onPick: () => {
+                 Zp(pp)
+               }
+             }, op)
+           }))
+         })]
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L1797` → after: `L854-L856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L854-L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L854-L856) · [Before (L1797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L1797)

```diff
-         slotIdx: YT
+         name: op,
+         src: gp,
+         onPick: Tp
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L1799-L1845` → after: `L858-L872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L858-L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L858-L872) · [Before (L1799-L1845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L1799-L1845)

```diff
-       const hT = (0, ZT.i)("hotbar", (TT => {
-           var wT;
-           return null !== (wT = TT.items[YT]) && void 0 !== wT ? wT : null
-         })),
-         mT = (0, ZT.i)("hotbar", (TT => TT.ammo)),
-         [WT, BT] = (0, yT.useState)(!1),
-         FT = (0, yT.useRef)(null),
-         [RT, ST] = (0, yT.useState)(null),
-         [AT, DT] = (0, yT.useState)(null),
-         MT = (0, uT.g)("maxAuraLevel"),
-         fT = (0, vT.f)(),
-         kT = (0, sT.c)(),
-         XT = (0, yT.useCallback)((() => {
-           if (clearTimeout(FT.current), hT) {
-             var TT, wT, NT, dT;
-             const YT = hT.displayName,
- ... (31 more removed lines; see GitHub link above)
+       const [zp, Op] = (0, Zp.useState)(!1);
+       return (0, Pp.jsxs)(jp.b, {
+         as: "button",
+         level: 2,
+         surface: "tint",
+         type: "button",
+         className: "MapAddPickerMap",
+         ...(0, Ap.h)(Tp, "pointerup"),
+         children: [(0, Pp.jsx)("span", {
+           className: "MapAddPickerMapImage",
+           children: !zp && (0, Pp.jsx)("img", {
+             alt: "",
+             src: gp,
+             onError: () => {
+               Op(!0)
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L1847-L1887` → after: `L874-L878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L874-L878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L874-L878) · [Before (L1847-L1887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L1847-L1887)

```diff
-             ST(GT), DT(null !== (NT = null === (dT = hT.attributes.customAttributes) || void 0 === dT ? void 0 : dT.enchantmentTier) && void 0 !== NT ? NT : null)
-           } else ST(null), DT(null);
-           BT(!0), kT();
-           const YT = null === hT || void 0 === hT ? void 0 : hT.attributes.customAttributes;
-           void 0 === (null === YT || void 0 === YT ? void 0 : YT.shotsLeft) && (FT.current = setTimeout((() => {
-             BT(!1)
-           }), 2e3))
-         }), [null === hT || void 0 === hT ? void 0 : hT.name, YT, null === hT || void 0 === hT ? void 0 : hT.instance, null === hT || void 0 === hT ? void 0 : hT.displayName]);
-       (0, yT.useEffect)((() => (XT(), () => {
-         clearTimeout(FT.current), BT(!1)
-       })), [null === hT || void 0 === hT ? void 0 : hT.name, YT, null === hT || void 0 === hT ? void 0 : hT.instance, XT]);
-       const UT = null === hT || void 0 === hT || null === (wT = hT.attributes.customAttributes) || void 0 === wT ? void 0 : wT.shotsLeft,
-         lT = void 0 === UT ? null : (0, VT.jsx)("div", {
-           className: "SelectedItemShotsLeft",
-           children: `${UT}|${hT.requiresAmmo?`${mT}x${hT.clipSize}`:hT.clipSize}`
-         }),
- ... (25 more removed lines; see GitHub link above)
+           })
+         }), (0, Pp.jsx)("span", {
+           className: "MapAddPickerMapName",
+           children: op
+         })]
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L1906` → after: `L883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L883) · [Before (L1906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L1906)

```diff
-       var wT, NT;
+       var op;
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L1908-L1909` → after: `L885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L885) · [Before (L1908-L1909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L1908-L1909)

```diff
-         anim: dT,
-         onComplete: rT
+         addedBy: gp
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L1911-L1952` → after: `L887-L899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L887-L899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L887-L899) · [Before (L1911-L1952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L1911-L1952)

```diff
-       const YT = null !== (wT = dT.delayMs) && void 0 !== wT ? wT : 0,
-         GT = null !== (NT = dT.durationMs) && void 0 !== NT ? NT : 350,
-         [oT, hT] = (0, yT.useState)(dT.from),
-         [mT, WT] = (0, yT.useState)(0 === YT),
-         [BT, FT] = (0, yT.useState)(!1),
-         RT = (0, yT.useRef)(!1);
-       return (0, yT.useEffect)((() => {
-         let TT, wT;
-         const NT = () => {
-             RT.current = !0, WT(!0), TT = requestAnimationFrame((() => {
-               wT = requestAnimationFrame((() => {
-                 hT({
-                   x: dT.to.x,
-                   y: dT.to.y
-                 }), FT(!0)
-               }))
- ... (26 more removed lines; see GitHub link above)
+       const {
+         t: Zp
+       } = (0, Fp.D)(), Tp = null === (op = (0, Rp.i)("players").byId[gp]) || void 0 === op ? void 0 : op.name, zp = Tp ? Zp("mapPick:addedBy", {
+         player: (0, Gp.d)(Tp, Wp.gameBridge.latest("hiddenPlayerNames"))
+       }) : Zp("mapPick:addedTag");
+       return (0, Pp.jsxs)("span", {
+         className: "MapVoteCardAdded",
+         children: [(0, Pp.jsx)(ap.e, {
+           name: "plus"
+         }), (0, Pp.jsx)("span", {
+           className: "MapVoteCardAddedText",
+           children: zp
+         })]
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L1955-L1965` → after: `L902-L915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L902-L915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L902-L915) · [Before (L1955-L1965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L1955-L1965)

```diff
-     var ow = NT(727),
-       Vw = NT(5928),
-       hw = NT(5936);
-     var mw = NT(1134),
-       Ww = NT(1332),
-       Bw = NT(4203),
-       Fw = NT(11640);
- 
-     function Rw(TT) {
-       return parseFloat(getComputedStyle(document.documentElement).getPropertyValue(TT)) >= 0
-     }
+     var po = gp(4344),
+       oo = gp(2777),
+       go = gp(6167),
+       Zo = gp(1432),
+       To = gp(20);
+     const zo = 4,
+       Oo = 1e3,
+       Do = [".LobbyStatus"],
+       ao = [...Do, ".ChatIconWrapper", ".ChatInputWrapper"],
+       Bo = [...ao, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
+       Io = [".BottomMiddleElements > *", "#clientGameHud-bottom > *", ".MiddleTextBottom .MiddleText", ".ControlsTutorialDiv"],
+       bo = [...Io, ".HotBarContainer.Touch .TouchInventoryKey"];
+     const jo = "mapVoteStrip",
+       qo = 8;
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L1968-L1969` → after: `L918-L919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L918-L919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L918-L919) · [Before (L1968-L1969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L1968-L1969)

```diff
-       const TT = document.documentElement.classList;
-       return !Fw.k.some((wT => TT.contains(wT))) && Rw("--touch-hotbar-open-ends-spare")
+       const pp = (0, dp.w)();
+       return 1 === pp.length && pp[0] === jo && ((0, dp.x)(jo), !0)
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L1977-L1993` → after: `L923-L974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L923-L974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L923-L974) · [Before (L1977-L1993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L1977-L1993)

```diff
-       var wT, NT, dT;
-       const yT = TT.documentElement,
-         rT = yT.classList,
-         xT = null === (wT = TT.querySelector(".HotBarContainer.Touch .TouchInventoryKeys")) || void 0 === wT ? void 0 : wT.closest(".BottomMiddleElements"),
-         YT = TT.querySelector(".EntireInventoryWrapper"),
-         GT = null === YT || void 0 === YT ? void 0 : YT.querySelector(".Inventory");
-       if (!rT.contains("TouchHotbar") || !rT.contains("TouchHotbarKeysAbove") || !Fw.o.some((TT => rT.contains(TT))) || null === xT || void 0 === xT || !xT.classList.contains("TouchInventoryOpen") || !YT || !GT || !1 !== (null === (NT = TT.defaultView) || void 0 === NT || null == … [truncated]
-       const oT = yT.style.getPropertyValue(uw);
-       yT.style.setProperty(uw, "0px");
-       const VT = GT.getBoundingClientRect();
-       if (0 === VT.width) return void("" === oT ? yT.style.removeProperty(uw) : yT.style.setProperty(uw, oT));
-       const hT = Array.from(xT.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey")),
-         mT = hT.filter((TT => TT.hasAttribute("data-pressing"))).map((TT => {
-           const wT = TT.style.transform;
-           return TT.style.transform = "none", {
-             key: TT,
- ... (1 more removed lines; see GitHub link above)
+       var op, gp, Tp, bp, qp;
+       let {
+         maps: dp,
+         myVoteWeight: Rp,
+         votes: Jp,
+         imageDir: Lp,
+         mutationLabel: kp,
+         className: Mp,
+         mapAdd: Xp
+       } = pp;
+       const {
+         t: mp
+       } = (0, Fp.D)(), Wp = Rp > 1, Gp = (0, Ip.f)(), wp = !Wp && Gp, [Hp, hp] = (0, Zp.useState)(null), tp = (0, rp.h)(yp.b, Jp.getView()), {
+         isTouchScreen: Kp,
+         loadingOverlayVisible: Np
+       } = (0, vp.m)(["isTouchScreen", "loadingOverlayVisible"]), qo = (0, Sp.h)().length > 0, io = function(pp, op) {
+ ... (36 more added lines; see GitHub link above)
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L1995-L2057` → after: `L976-L987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L976-L987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L976-L987) · [Before (L1995-L2057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L1995-L2057)

```diff
-         })),
-         WT = hT.map(Dw.e).filter((TT => null !== TT));
-       for (const {
-           key: BT,
-           own: FT
-         }
-         of mT) BT.style.transform = FT;
-       yT.style.setProperty(uw, `${function(TT,wT,NT){const dT=TT.filter((TT=>TT.left<wT.right+Fw.d&&TT.right>wT.left-Fw.d));if(0===dT.length)return 0;const yT=Math.min(...dT.map((TT=>TT.top)));return Math.max(0,Math.ceil(NT-yT))}(WT,VT,YT.getBoundingClientRect().bottom)}px`)
-     }
-     var kw = NT(1505),
-       Xw = NT(37384),
-       Uw = NT(37365),
-       lw = NT(4103);
-     const bw = new Set(["inventory", "ironChestPasskeyInput"]);
-     var gw = NT(6150),
-       ew = NT(2724);
- ... (47 more removed lines; see GitHub link above)
+         }), [pp, op]), gp
+       }(Hp, Kp), ro = function() {
+         const pp = !1,
+           [op, gp] = (0, Zp.useState)(!0 === xp);
+         return (0, Zp.useEffect)((() => {
+           let pp = !0;
+           return (0, cp.i)(sp.t, {
+             maxAgeMs: Yp
+           }).catch((() => null)).then((op => {
+             xp = null !== op && void 0 !== op ? op : xp, pp && gp(!0 === xp)
+           })), () => {
+             pp = !1
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L2059` → after: `L989-L1004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L989-L1004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L989-L1004) · [Before (L2059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L2059)

```diff
-         }));
+         }), [pp]), op
+       }(), Vo = Ep(Xp, Jp, Lp, ro), vo = Qp(), So = ro && null !== vo && (null !== Vo.maps || Vo.adding);
+       ! function(pp) {
+         const op = (0, Zp.useRef)(!1);
+         (0, Zp.useEffect)((() => {
+           pp && !op.current && (op.current = !0, (0, np.f)({
+             id: "map_vote.add_map_shown"
+           }))
+         }), [pp])
+       }(So && !Vo.adding && !tp.hidden && !Np && !qo);
+       const Ro = (0, Up.c)(),
+         Fo = !Kp && !tp.hidden && !qo && !Ro;
+       (0, ip.d)(!0, Fo, jo, !0);
+       const Ao = Fo && !Np;
+       (0, Zp.useEffect)((() => {
+         if (!Ao) return;
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L2076-L2086` → after: `L1007-L1014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R1007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L1007-L1014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L1007-L1014) · [Before (L2076-L2086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L2076-L2086)

```diff
-           const TT = lT.current;
-           if (null === TT || void 0 === TT || !TT.setHovered) return (0, VT.jsx)("div", {
-             className: xT()("HotBarContainer", {
-               Touch: rT,
-               KeysAbove: ST
-             }),
-             children: (0, VT.jsx)("div", {
-               className: "HotBar"
-             })
-           });
-           ET = TT.draggedInfo, iT = TT.specialItemInfo, cT = TT.setHovered, KT = TT.pointerDown, jT = TT.pointerUp, LT = TT.variation, PT = null !== (qT = TT.craftFlyAnims) && void 0 !== qT ? qT : []
+           pp.isTrusted && "mouse" === pp.pointerType && pp.target === (null === (op = (0, Vp.N)().gameRender()) || void 0 === op ? void 0 : op.canvas) && Co() && Jp.setHidden(!0)
+         };
+         return window.addEventListener("pointerdown", pp, {
+           capture: !0
+         }), () => {
+           window.removeEventListener("pointerdown", pp, {
+             capture: !0
+           })
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L2088-L2142` → after: `L1016-L1044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R1016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L1016-L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L1016-L1044) · [Before (L2088-L2142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L2088-L2142)

```diff
-         return (0, VT.jsxs)("div", {
-           className: xT()("HotBarContainer", {
-             Touch: rT,
-             PopupOpen: rT && hT,
-             KeysAbove: ST
-           }),
-           children: [(0, VT.jsxs)("div", {
-             className: xT()("HotBar", {
-               HoverDisabled: bT
-             }),
-             children: [rT && (0, VT.jsx)(Ew, {
-               useFullInventory: NT,
-               inventoryOpen: mT,
-               bagHidden: FT
-             }), !rT && (0, VT.jsxs)(VT.Fragment, {
-               children: [(0, VT.jsx)("div", {
- ... (39 more removed lines; see GitHub link above)
+       }), [Ao, Jp]);
+       const yo = wp && !Np;
+       (0, Zp.useEffect)((() => {
+         yo && (0, lp.f)()
+       }), [yo]);
+       const so = null !== (op = null !== (gp = tp.pending) && void 0 !== gp ? gp : null === (Tp = dp.find((pp => pp[6]))) || void 0 === Tp ? void 0 : Tp[0]) && void 0 !== op ? op : null,
+         Jo = null !== (bp = null === (qp = dp.find((pp => pp[0] === so))) || void 0 === qp ? void 0 : qp[1]) && void 0 !== bp ? bp : null;
+       return Np ? null : tp.hidden ? (0, Pp.jsx)(Dp.f, {
+         children: (0, Pp.jsxs)(jp.b, {
+           as: "button",
+           level: 3,
+           surface: "hud",
+           type: "button",
+           className: "MapVoteChip",
+           "data-over-keys": "",
+           ...(0, Ap.h)((() => {
+ ... (13 more added lines; see GitHub link above)
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L2144-L2145` → after: `L1046-L1047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R1046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L1046-L1047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L1046-L1047) · [Before (L2144-L2145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L2144-L2145)

```diff
-           }), (0, VT.jsx)(yw, {
-             slotIdx: kT
+           }), (0, Pp.jsx)(ap.e, {
+             name: "angle-up"
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L2148-L2165` → after: `L1050-L1082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R1050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L1050-L1082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L1050-L1082) · [Before (L2148-L2165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L2148-L2165)

```diff
-       })),
-       Ew = (0, yT.memo)((function(TT) {
-         let {
-           useFullInventory: wT,
-           inventoryOpen: NT,
-           bagHidden: dT
-         } = TT;
-         const rT = (0, uT.g)("maxAuraLevel"),
-           YT = (0, yT.useRef)(null),
-           GT = (0, vT.j)(),
-           oT = (0, nT.b)() && !GT;
-         return function(TT, wT, NT) {
-             (0, yT.useLayoutEffect)((() => (document.documentElement.classList.toggle("TouchHotbarHasShop", wT), WT.h.Xh(hw.e), () => {
-               document.documentElement.classList.remove("TouchHotbarHasShop")
-             })), [wT]), (0, yT.useLayoutEffect)((() => {
-               const wT = TT.current.closest(".BottomMiddleElements");
- ... (2 more removed lines; see GitHub link above)
+       }) : (0, Pp.jsx)("div", {
+         className: zp()("MapVoteOverlay", {
+           Touch: Kp
+         }),
+         style: null === io ? void 0 : {
+           top: io.top,
+           height: io.bottom - io.top
+         },
+         children: (0, Pp.jsxs)(jp.b, {
+           level: 3,
+           surface: "hud",
+           ref: hp,
+           className: zp()("MapVoteStrip", Mp, {
+             Touch: Kp
+           }),
+           children: [(0, Pp.jsxs)("div", {
+ ... (17 more added lines; see GitHub link above)
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L2167-L2194` → after: `L1084-L1088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R1084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L1084-L1088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L1084-L1088) · [Before (L2167-L2194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L2167-L2194)

```diff
-             }), [TT, NT])
-           }(YT, oT, NT), (0, Aw.f)(YT, oT, NT),
-           function(TT, wT) {
-             (0, yT.useLayoutEffect)((() => {
-               if (!wT || !TT.current) return;
-               const NT = new ResizeObserver((() => {
-                 YT()
-               }));
-               let dT = null;
-               const yT = () => {
-                 const TT = document.querySelector(".EntireInventoryWrapper .Inventory");
-                 return TT && TT !== dT && (dT = TT, NT.observe(TT)), null !== TT
-               };
-               let rT = null,
-                 xT = 0;
-               const YT = () => {
- ... (12 more removed lines; see GitHub link above)
+             }), So && (0, Pp.jsx)(ep, {
+               adding: Vo.adding,
+               price: vo,
+               onOpen: () => {
+                 Vo.adding || Vo.pressAdd()
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L2196-L2213` → after: `L1090-L1098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R1090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L1090-L1098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L1090-L1098) · [Before (L2196-L2213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L2196-L2213)

```diff
-             }), [TT, wT])
-           }(YT, NT), (0, VT.jsxs)("div", {
-             ref: YT,
-             className: xT()("TouchInventoryKeys", {
-               NoAuraBar: 0 === rT,
-               InventoryOpen: NT
-             }),
-             children: [(0, VT.jsx)(iw, {
-               touchKey: !0
-             }), (0, VT.jsx)("div", {
-               className: xT()("TouchInventoryKey BagKey", {
-                 Hidden: !wT,
-                 HiddenByDeathScreen: dT
-               }),
-               ...kw.g,
-               children: (0, VT.jsx)(Pw, {
- ... (2 more removed lines; see GitHub link above)
+             }), (0, Pp.jsxs)("button", {
+               type: "button",
+               className: "MapVoteHide",
+               ...(0, Ap.h)((() => {
+                 Jp.setHidden(!0)
+               }), "pointerup"),
+               children: [mp("clientGameLobby:hide"), (0, Pp.jsx)(ap.e, {
+                 name: "angle-down"
+               })]
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L2215-L2248` → after: `L1100-L1126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R1100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L1100-L1126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L1100-L1126) · [Before (L2215-L2248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L2215-L2248)

```diff
-           })
-       })),
-       iw = (0, yT.memo)((function(TT) {
-         var wT, NT;
-         let {
-           touchKey: dT = !1,
-           holdingItem: yT = !1
-         } = TT;
-         const rT = (0, nT.b)(),
-           YT = (0, vT.j)(),
-           GT = (0, Xw.e)(),
-           oT = dT && null !== (wT = null === GT || void 0 === GT ? void 0 : GT.opens) && void 0 !== wT ? wT : null;
-         return (0, VT.jsx)("div", {
-           className: dT ? xT()("TouchInventoryKey ShopKey", {
-             Hidden: !rT || YT,
-             ShopKeyGlow: null !== oT
- ... (18 more removed lines; see GitHub link above)
+           }), Wp && (0, Pp.jsx)("div", {
+             className: "MapVoteHyperLine",
+             children: mp("hyperMapVote:yourVoteCounts")
+           }), Vo.pickerOpen && null !== Vo.maps && (0, Pp.jsx)(fp, {
+             maps: Vo.maps,
+             imageDir: Lp,
+             onPick: Vo.buy,
+             onBack: Vo.pressBack
+           }), (0, Pp.jsx)("div", {
+             className: "MapVoteCards",
+             hidden: Vo.pickerOpen,
+             style: {
+               "--map-cards": dp.length
+             },
+             children: dp.map(((pp, op) => (0, Pp.jsx)(Uo, {
+               map: pp,
+ ... (11 more added lines; see GitHub link above)
```

#### 113. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L2250` → after: `L1128-L1129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R1128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L1128-L1129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L1128-L1129) · [Before (L2250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L2250)

```diff
-       }));
+       })
+     }
```

#### 114. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L2254` → after: `L1133-L1140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R1133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L1133-L1140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L1133-L1140) · [Before (L2254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L2254)

```diff
-         player: wT
+         map: op,
+         chance: gp,
+         mine: Tp,
+         onVote: Op,
+         showHeads: Dp,
+         imageDir: Bp,
+         mutationLabel: Ip,
+         addShown: lp
```

#### 115. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L2256` → after: `L1142-L1215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R1142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L1142-L1215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L1142-L1215) · [Before (L2256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L2256)

```diff
-       return wT.some((TT => null !== TT && JT.Oc.includes(TT.name)))
+       const {
+         t: qp
+       } = (0, Fp.D)(), [Cp, ip, Up, , rp, , , dp, Vp, vp] = op, [Sp, Rp] = (0, Zp.useState)(!1);
+       return (0, Pp.jsxs)(jp.b, {
+         as: "button",
+         level: 2,
+         surface: "tint",
+         type: "button",
+         className: zp()("MapVoteCard", {
+           Mine: Tp
+         }),
+         "aria-pressed": Tp,
+         ...(0, Ap.h)((() => {
+           Tp || Op(Cp)
+         }), "pointerup"),
+         children: [(0, Pp.jsxs)("div", {
+ ... (58 more added lines; see GitHub link above)
```

#### 116. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L2264` → after: `L1220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R1220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L1220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L1220) · [Before (L2264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L2264)

```diff
-         touchKey: wT = !1
+         voters: op
```

#### 117. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L2266-L2369` → after: `L1222-L1232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R1222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L1222-L1232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L1222-L1232) · [Before (L2266-L2369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L2266-L2369)

```diff
-       (0, yT.useEffect)((() => {
-         (0, vT.e)() || jw(BT.gameBridge.latest("inventory"))
-       }), []), (0, ZT.e)("inventory", (TT => {
-         (0, vT.e)() || jw(TT)
-       }));
-       const NT = (0, RT.o)();
-       return (0, GT.i)("toggleMenu", (TT => {
-         NT.shown && (null !== TT && void 0 !== TT && TT.startsWith("inventory") && !(0, vT.e)() && Kw(BT.gameBridge.latest("inventory")) ? (fT.i.setItem("LogInInventoryRedDotTutorialComplete", !0), WT.h.Xh("RedDotOpenInventoryIcon", !1), WT.h.Xh("TouchTutorialOpenInventoryIcon",  … [truncated]
-       })), wT ? (0, VT.jsx)(pT.c, {
-         icon: "backpack",
-         noaAction: "OpenInventory",
-         touchPressOn: "pointerdown",
-         onClick: () => {
-           WT.h.Xh("toggleMenu", "inventory")
-         },
-         showRedDotPubSubId: "RedDotOpenInventoryIcon",
- ... (88 more removed lines; see GitHub link above)
+       const gp = (0, Rp.i)("players");
+       return (0, Pp.jsx)("span", {
+         className: "MapVoteCardHeads",
+         children: op.slice(0, qo).map((pp => {
+           var op;
+           const Zp = null === (op = gp.byId[pp]) || void 0 === op ? void 0 : op.cosmetics;
+           return Zp && (0, Pp.jsx)(qp.d, {
+             cosmetics: Zp
+           }, pp)
+         }))
+       })
```

#### 118. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L2371` → after: `L1234-L1241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R1234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L1234-L1241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L1234-L1241) · [Before (L2371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L2371)

```diff
-     var Zw = NT(40279),
+   },
+   65349: (pp, op, gp) => {
+     gp.d(op, {
+       j: () => jp,
+       e: () => Cp,
+       h: () => qp
+     });
+     var Zp = gp(1396),
```

#### 119. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L2373-L2394` → after: `L1243-L1250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R1243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L1243-L1250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L1243-L1250) · [Before (L2373-L2394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L2373-L2394)

```diff
-       tw = NT(6485),
-       Qw = NT(120),
-       Hw = NT(768),
-       TN = NT(2026),
-       wN = NT(2147),
-       NN = NT(2476),
-       dN = NT(2710),
-       yN = NT(5243),
-       rN = NT(5249),
-       xN = NT(2980),
-       YN = NT(5042),
-       GN = NT(2539),
-       oN = NT(40288),
-       VN = NT(3873),
-       hN = NT(5173),
-       mN = NT(4671),
- ... (6 more removed lines; see GitHub link above)
+       zp = gp(1875),
+       Op = gp(1607),
+       Dp = gp(1954),
+       ap = gp(6654),
+       Bp = gp(7539),
+       Ip = gp(4273),
+       lp = gp(65353),
+       bp = gp(1620);
```

#### 120. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L2397-L2402` → after: `L1253-L1297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R1253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L1253-L1297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L1253-L1297) · [Before (L2397-L2402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L2397-L2402)

```diff
-       for (let NT = TT.length - 1; NT >= 0; NT--) {
-         const dT = "string" === typeof(wT = TT[NT]) ? wT : "str" in wT && "string" === typeof wT.str ? wT.str : "";
-         if ("" !== dT.trim()) return dT
-       }
-       var wT;
-       return ""
+       let {
+         titleId: op,
+         title: gp,
+         meta: Zp,
+         leading: Bp,
+         className: lp,
+         children: jp,
+         footer: qp
+       } = pp;
+       return (0, bp.jsx)(ap.c, {
+         close: Ip.p,
+         togglePointerLock: !1,
+         className: "MatchBoardOverlay",
+         children: (0, bp.jsxs)(Op.b, {
+           as: "section",
+           level: 3,
+ ... (29 more added lines; see GitHub link above)
```

#### 121. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L2407-L2408` → after: `L1302-L1308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R1302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L1302-L1308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L1302-L1308) · [Before (L2407-L2408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L2407-L2408)

```diff
-         messages: wT,
-         reportedPlayers: NT
+         columns: op,
+         teamStyle: gp,
+         rows: Zp,
+         getRowKey: zp,
+         renderRow: Dp,
+         className: ap,
+         card: Ip = !1
```

#### 122. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L2410-L2414` → after: `L1310-L1328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R1310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L1310-L1328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L1310-L1328) · [Before (L2410-L2414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L2410-L2414)

```diff
-       return (0, VT.jsx)(VT.Fragment, {
-         children: wT.map((TT => (0, VT.jsx)(MN, {
-           message: TT,
-           reportedPlayers: NT
-         }, TT.clientChatMsgId)))
+       const lp = (0, bp.jsx)(Bp.b, {
+         className: Tp()("MatchBoardTable", {
+           Team: void 0 !== gp
+         }),
+         columns: op,
+         rows: Zp,
+         getRowKey: zp,
+         renderRow: Dp
+       });
+       return Ip ? (0, bp.jsx)(Op.b, {
+         level: 2,
+         surface: "content",
+         className: Tp()("MatchBoardColumn", ap),
+         style: gp,
+         children: lp
+       }) : (0, bp.jsx)("div", {
+ ... (3 more added lines; see GitHub link above)
```

#### 123. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L2417-L2418` → after: `L1331-L1332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R1331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L1331-L1332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L1331-L1332) · [Before (L2417-L2418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L2417-L2418)

```diff
-     const MN = (0, yT.memo)((function(TT) {
-       var wT;
+ 
+     function Cp(pp) {
```

#### 124. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L2420-L2421` → after: `L1334-L1341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R1334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L1334-L1341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L1334-L1341) · [Before (L2420-L2421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L2420-L2421)

```diff
-         message: NT,
-         reportedPlayers: dT
+         playerId: op,
+         name: gp,
+         mine: Zp,
+         dead: zp,
+         values: Op,
+         lead: Dp,
+         note: ap,
+         style: Bp
```

#### 125. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L2423-L2481` → after: `L1343-L1346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R1343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L1343-L1346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L1343-L1346) · [Before (L2423-L2481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L2423-L2481)

```diff
-       const rT = (0, yT.useRef)(null),
-         [YT] = (0, yT.useState)(SN.l),
-         {
-           author: GT
-         } = NT,
-         hT = null === GT || void 0 === GT ? void 0 : GT.id,
-         mT = null !== (wT = null === GT || void 0 === GT ? void 0 : GT.name) && void 0 !== wT ? wT : void 0,
-         BT = (0, GN.d)(mT),
-         FT = null !== GT && void 0 !== GT && GT.profileEffect ? VN.e[GT.profileEffect] : void 0,
-         RT = null !== GT && !GT.local,
-         {
-           worldCodeLineId: ST
-         } = NT,
-         AT = (0, ZT.i)("hiddenPlayerNames", (TT => (0, hN.n)(RT, mT, TT))),
-         DT = null === NT.serverChatMsgId || null === GT ? null : {
-           text: AN(NT.content),
- ... (43 more removed lines; see GitHub link above)
+       return (0, bp.jsxs)("tr", {
+         className: Tp()({
+           Mine: Zp,
+           Dead: zp
```

#### 126. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L2483-L2687` → after: `L1348-L1358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R1348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L1348-L1358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L1348-L1358) · [Before (L2483-L2687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L2483-L2687)

```diff
-         "data-replay-hidden": NT.hiddenFromReplay ? "" : void 0,
-         onContextMenu: AT ? TT => {
-           (0, mN.f)(rT, TT, {
-             ...(0, hN.j)(hT, mT),
-             showLocation: !1,
-             status: null,
-             extraActions: XT,
-             moderationActions: (0, RN.e)(mT),
-             friendRequestSource: "chat"
-           }, MT.b.get("isTouchScreen"))
-         } : void 0,
-         onPointerDown: AT ? TT => {
-           (0, WN.c)(TT, (() => (0, hN.j)(hT, mT).playerSocialPreview))
-         } : void 0,
-         children: [FT && (0, VT.jsx)(FT, {
-           className: "ChatMessageBackground",
- ... (189 more removed lines; see GitHub link above)
+         style: Bp,
+         children: [(0, bp.jsx)("td", {
+           children: (0, bp.jsxs)("span", {
+             className: "MatchBoardName",
+             children: [Dp, (0, bp.jsx)(lp.c, {
+               playerId: op
+             }), (0, bp.jsx)("span", {
+               className: "MatchBoardNameText",
+               children: gp
+             }), ap && (0, bp.jsx)("small", {
+               className: "MatchBoardNote",
```

#### 127. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L2981-L3003` → after: `L1362-L1364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R1362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L1362-L1364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L1362-L1364) · [Before (L2981-L3003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L2981-L3003)

```diff
-         })
-     }
-     const sN = ["W", "S", "D", "N", "T", "<tab>", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "<page-up>", "<page-down>", "B", "O", "H", "J", "F", "G", "J", "M", "<enter>", "L", "K", "E", "P", "R", "O", "U"];
-     var aN = NT(4046),
-       pN = NT(4050),
-       nN = NT(40458),
-       vN = NT(7264);
-     const JN = "AtFloatingSpot",
-       ON = "--floating-stick-size";
- 
-     function CN(TT, wT, NT, dT) {
-       TT.style.display = "";
-       const yT = TT.offsetWidth,
-         rT = TT.offsetHeight,
-         xT = Math.min(Math.max((wT.left + wT.right) / 2 - yT / 2, 8), window.innerWidth - 8 - yT);
-       let YT = wT.top - NT - rT;
- ... (7 more removed lines; see GitHub link above)
+         }), Op.map(((pp, op) => (0, bp.jsx)("td", {
+           children: pp
+         }, op)))]
```

#### 128. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L3097-L3110` → after: `L1386-L1409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R1386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L1386-L1409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L1386-L1409) · [Before (L3097-L3110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L3097-L3110)

```diff
-       const dT = "round" === (0, dd.nb)().hudShape;
-       return (0, VT.jsx)("svg", {
-         className: NT,
-         viewBox: "0 0 100 100",
-         preserveAspectRatio: "none",
-         children: (0, VT.jsx)("rect", {
-           ref: wT,
-           x: "2",
-           y: "2",
-           width: "96",
-           height: "96",
-           rx: dT ? 48 : 0,
-           pathLength: 1
-         })
+       const Ip = gp > 0 ? Math.min(1, op / gp) : 0;
+       return (0, Op.jsxs)("div", {
+         className: Tp()("MatchCountdownRing", Bp),
+         children: [(0, Op.jsxs)("svg", {
+           viewBox: "0 0 44 44",
+           children: [(0, Op.jsx)("circle", {
+             className: "MatchCountdownRingTrack",
+             cx: "22",
+             cy: "22",
+             r: Dp
+           }), (0, Op.jsx)("circle", {
+             className: "MatchCountdownRingFill",
+             cx: "22",
+             cy: "22",
+             r: Dp,
+             strokeDasharray: ap,
+ ... (8 more added lines; see GitHub link above)
```

#### 129. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L3112-L3977` → after: `L1411-L1421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R1411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L1411-L1421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L1411-L1421) · [Before (L3112-L3977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L3112-L3977)

```diff
-     }));
-     var xd = NT(1538);
- 
-     function Yd(TT, wT) {
-       const NT = (0, yT.useRef)(wT);
-       NT.current = wT;
-       const dT = (0, yT.useRef)(TT);
-       dT.current = TT, (0, yT.useEffect)((() => {
-         if (!TT) return;
-         const wT = TT => {
-             NT.current(TT)
-           },
-           dT = () => {
-             "hidden" === document.visibilityState && wT({
-               cause: "hidden"
-             })
- ... (850 more removed lines; see GitHub link above)
+     }
+   },
+   65422: (pp, op, gp) => {
+     gp.d(op, {
+       c: () => ap
+     });
+     var Zp = gp(1875),
+       Tp = gp(1607),
+       zp = gp(65424),
+       Op = gp(65353),
+       Dp = gp(1620);
```
