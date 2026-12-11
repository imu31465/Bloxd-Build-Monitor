# Changed — Bundle Modifications Report (Part 032 / 117)

- **Updated at**: `2026-12-12T01:36 JST`
- **Part**: `32 / 117` (**302** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 031](part-031.md) · [Part 033 →](part-033.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/136.js` (b4ruis.e87503e6 → bvbs3a.145410a6 · continued)

- **File**: `bundles/bloxd.io/chunks/js/136.js` (118 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036)

#### 62. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1138-L1141` → after: `L833-L835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L833-L835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/136.js#L833-L835) · [Before (L1138-L1141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/136.js#L1138-L1141)

```diff
-         schematicData: nf,
-         updateSchematicData: df,
-         publishFormEnabled: Df,
-         onClose: zf
+         adding: Ex,
+         price: Hx,
+         onOpen: Kx
```

#### 63. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1145-L1359` → after: `L839-L848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L839-L848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/136.js#L839-L848) · [Before (L1145-L1359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/136.js#L1145-L1359)

```diff
-       } = (0, Ef.B)(), {
-         userContext: of,
-         isUserContextUpdating: Cf
-       } = (0, Af.c)(), wf = (0, Yf.b)(), [Uf, Jf] = (0, bf.useState)([]), [Tf, Of] = (0, bf.useState)([]), [kf, Kf] = (0, bf.useState)(!0), [lf, Bf] = (0, bf.useState)(!1), [Vf, jf] = (0, bf.useState)(null !== (tf = nf.customThumbnailId) && void 0 !== tf ? tf : null), [Rf, Pf] =  … [truncated]
- 
-       function Zf(ff, tf) {
-         Nf.current && (clearTimeout(Nf.current), Nf.current = null), Pf(ff), null !== ff && tf && (Nf.current = setTimeout((() => {
-           Pf(null), Nf.current = null
-         }), 5e3))
-       }(0, bf.useEffect)((() => () => {
-         clearTimeout(vf.current), clearTimeout(Nf.current)
-       }), []);
-       const Wf = (0, bf.useCallback)((() => {
-         Kf(!0), Qf.d.getOwnedThumbnails(of).then((ff => {
-           const tf = [],
-             If = [];
- ... (199 more removed lines; see GitHub link above)
+       } = (0, tx.J)();
+       return (0, Ux.jsxs)("button", {
+         type: "button",
+         className: "MapAddHeaderButton",
+         disabled: Ex,
+         ...(0, Ax.f)(Kx, "pointerup"),
+         children: [(0, Ux.jsx)(fx.c, {
+           name: "plus"
+         }), rx(Ex ? "mapPick:adding" : "mapPick:addMapShort"), !Ex && (0, Ux.jsx)(Ox, {
+           price: Hx
```

#### 64. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1370-L1373` → after: `L855-L858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L855-L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/136.js#L855-L858) · [Before (L1370-L1373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/136.js#L1370-L1373)

```diff
-         schematicData: tf,
-         setTexturePack: If,
-         initializeTexturePack: ef,
-         publishFormEnabled: Lf
+         maps: Ex,
+         imageDir: Hx,
+         onPick: Kx,
+         onBack: rx
```

#### 65. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1377-L1435` → after: `L862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/136.js#L862) · [Before (L1377-L1435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/136.js#L1377-L1435)

```diff
-       } = (0, Ef.B)(), [af, df] = (0, bf.useState)(null), [sf, Df] = (0, bf.useState)(null), [zf, Xf] = (0, bf.useState)(!1), of = (0, Yf.b)(), Cf = Lf && !zf, wf = tf.customTexturePackKey;
- 
-       function Uf(ff) {
-         var tf;
-         df(ff.metaData.id), Df(null !== (tf = ff.metaData.fromFolderName) && void 0 !== tf ? tf : null), (ff.metaData.id !== bt.m.CUSTOM || ff.metaData.fromFolderName) && If(ff)
-       }
-       return (0, bf.useEffect)((() => {
-         wf && (Xf(!0), (0, et.d)(wf).then((ff => {
-           var tf;
-           of.current && (ff ? (df(ff.metaData.id), Df(null !== (tf = ff.metaData.fromFolderName) && void 0 !== tf ? tf : null), ef(ff)) : console.error(`No texture pack at ${wf}`))
-         })).catch((ff => {
-           console.error("Error fetching texture pack: ", ff)
-         })).finally((() => {
-           Xf(!1)
-         })))
-       }), [wf, ef, of]), (0, rf.jsxs)("div", {
- ... (43 more removed lines; see GitHub link above)
+       } = (0, tx.J)();
```

#### 66. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1437-L1460` → after: `L864-L885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L864-L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/136.js#L864-L885) · [Before (L1437-L1460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/136.js#L1437-L1460)

```diff
-         className: "GameCategoryPicker",
-         children: [(0, rf.jsx)(wf.e, {
-           label: "worldBuilder:gameCategoryGroup",
-           className: "GameCategoryGroup",
-           disabled: ef,
-           children: (0, rf.jsx)(Uf.d, {
-             options: Xf.jb.map((ff => ({
-               value: ff,
-               label: Xf.gb[ff]
-             }))),
-             value: nf,
-             onChange: ff => {
-               ff.value !== nf && bf(Xf.cb[ff.value][0])
-             }
-           })
-         }), (0, rf.jsx)(wf.e, {
- ... (8 more removed lines; see GitHub link above)
+         className: "MapAddPicker",
+         children: [(0, Ux.jsxs)("div", {
+           className: "MapVoteHeader MapAddPickerHeader",
+           children: [(0, Ux.jsx)("span", {
+             className: "MapVoteTitle",
+             children: vx("mapPick:pickTitle")
+           }), (0, Ux.jsxs)("button", {
+             type: "button",
+             className: "MapVoteHide",
+             ...(0, Ax.f)(rx, "pointerup"),
+             children: [(0, Ux.jsx)(fx.c, {
+               name: "arrow-left"
+             }), vx("mapPick:back")]
+           })]
+         }), (0, Ux.jsx)("div", {
+           className: "MapAddPickerMaps",
+ ... (6 more added lines; see GitHub link above)
```

#### 67. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1462-L1465` → after: `L887-L889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L887-L889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/136.js#L887-L889) · [Before (L1462-L1465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/136.js#L1462-L1465)

```diff
-               },
-               children: (0, Xf.pb)(ff)
-             }, ff)))
-           })
+               }
+             }, Ex)
+           }))
```

#### 68. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1473-L1482` → after: `L896-L898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L896-L898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/136.js#L896-L898) · [Before (L1473-L1482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/136.js#L1473-L1482)

```diff
-         editor: tf,
-         onClose: If
-       } = ff;
-       const {
-         t: bf
-       } = (0, Ef.B)(), {
-         schematicData: ef,
-         updateSchematicData: Lf,
-         publishFormEnabled: af,
-         formEnabled: df
+         name: Ex,
+         src: Hx,
+         onPick: rx
```

#### 69. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1484-L1518` → after: `L900-L914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L900-L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/136.js#L900-L914) · [Before (L1484-L1518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/136.js#L1484-L1518)

```diff
-       return (0, rf.jsxs)(rf.Fragment, {
-         children: [(0, rf.jsxs)(Tf, {
-           icon: "pen-to-square",
-           title: bf("worldBuilder:basicsSection"),
-           disabled: !df,
-           children: [(0, rf.jsx)(Of, {
-             label: bf("general:name"),
-             caption: bf("worldBuilder:schematicNameTagsHint"),
-             children: (0, rf.jsx)(nf.d, {
-               className: "SchematicPageName",
-               defaultValue: ef.name,
-               onValueChange: ff => Lf("name", ff),
-               placeholderText: bf("worldBuilder:schematicNamePlaceholder"),
-               maxLength: Df.$
-             })
-           }), (0, rf.jsx)(Of, {
- ... (19 more removed lines; see GitHub link above)
+       const [vx, Bx] = (0, Kx.useState)(!1);
+       return (0, Ux.jsxs)(Px.b, {
+         as: "button",
+         level: 2,
+         surface: "tint",
+         type: "button",
+         className: "MapAddPickerMap",
+         ...(0, Ax.f)(rx, "pointerup"),
+         children: [(0, Ux.jsx)("span", {
+           className: "MapAddPickerMapImage",
+           children: !vx && (0, Ux.jsx)("img", {
+             alt: "",
+             src: Hx,
+             onError: () => {
+               Bx(!0)
```

#### 70. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1542` → after: `L927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/136.js#L927) · [Before (L1542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/136.js#L1542)

```diff
-         editor: tf
+         addedBy: Hx
```

#### 71. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1546-L1577` → after: `L931-L940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L931-L940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/136.js#L931-L940) · [Before (L1546-L1577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/136.js#L1546-L1577)

```diff
-       } = (0, Ef.B)(), {
-         schematicData: bf,
-         formEnabled: ef,
-         hasUnsavedChanges: nf,
-         publishSuspendedUntil: Df
-       } = tf, zf = (0, Rf.d)(), uf = !0 === bf.gamePublished ? Df : null, Xf = ef && nf && null === uf;
-       return (0, rf.jsxs)("footer", {
-         className: "SchematicPageFooter",
-         children: [null !== uf && (0, rf.jsx)("div", {
-           className: "SchematicPageFooterNotice",
-           children: zf(uf)
-         }), ef && nf && null === uf && (0, rf.jsxs)("div", {
-           className: "SchematicPageFooterStatus",
-           children: [(0, rf.jsx)("span", {
-             className: "SchematicPageFooterStatusDot"
-           }), If("worldBuilder:unsavedChanges")]
- ... (16 more removed lines; see GitHub link above)
+       } = (0, tx.J)(), rx = null === (Ex = (0, Rx.m)("players").byId[Hx]) || void 0 === Ex ? void 0 : Ex.name, vx = rx ? Kx("mapPick:addedBy", {
+         player: (0, lx.f)(rx, Vx.gameBridge.latest("hiddenPlayerNames"))
+       }) : Kx("mapPick:addedTag");
+       return (0, Ux.jsxs)("span", {
+         className: "MapVoteCardAdded",
+         children: [(0, Ux.jsx)(fx.c, {
+           name: "plus"
+         }), (0, Ux.jsx)("span", {
+           className: "MapVoteCardAddedText",
+           children: vx
```

#### 72. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1584-L1588` → after: `L967-L973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L967-L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/136.js#L967-L973) · [Before (L1584-L1588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/136.js#L1584-L1588)

```diff
-         schematic: tf,
-         onSchematicUpdate: If,
-         onClose: ef,
-         inSourceWorld: nf,
-         presetGameCategory: af
+         maps: Gx,
+         myVoteWeight: Rx,
+         votes: nx,
+         imageDir: wx,
+         mutationLabel: Dx,
+         className: Fx,
+         mapAdd: qx
```

#### 73. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1592-L1642` → after: `L977-L1096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L977-L1096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/136.js#L977-L1096) · [Before (L1592-L1642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/136.js#L1592-L1642)

```diff
-       } = (0, Ef.B)();
- 
-       function sf() {
-         null === ef || void 0 === ef || ef()
-       }
-       const Df = (0, dt.c)(tf, {
-         onNavigateAway: sf,
-         inSourceWorld: nf,
-         presetGameCategory: af
-       });
-       return (0, bf.useEffect)((() => {
-         null === If || void 0 === If || If(Df.schematicData)
-       }), [Df.schematicData, If]), (0, rf.jsxs)("div", {
-         className: "SchematicPage SchematicPagePopupVariant",
-         children: [(0, rf.jsxs)("div", {
-           className: "SchematicPageBody",
- ... (35 more removed lines; see GitHub link above)
+       } = (0, tx.J)(), Vx = Rx > 1, lx = (0, Tx.f)(), yx = !Vx && lx, [kx, Lx] = (0, Kx.useState)(null), Ox = (0, dx.j)(bx.c, nx.getView()), {
+         isTouchScreen: zx,
+         openInGameMenuName: Nx,
+         openEverythingMenuName: pE,
+         loadingOverlayVisible: PE
+       } = (0, ax.j)(["isTouchScreen", "openInGameMenuName", "openEverythingMenuName", "loadingOverlayVisible"]), jE = function(xx, Ex) {
+         const [Hx, rx] = (0, Kx.useState)(null);
+         return (0, Kx.useLayoutEffect)((() => {
+           if (!xx) return;
+           const Hx = () => {
+             const Hx = xx.getBoundingClientRect(),
+               Kx = xx => [...document.querySelectorAll(xx.join(","))].flatMap((xx => {
+                 const Ex = xx.getBoundingClientRect(),
+                   Kx = (Ex.left + Ex.right) / 2,
+                   rx = (0, sx.c)(xx) && !xx.closest(".HudPreviewStage");
+                 return Ex.width > 0 && Ex.height > 0 && Kx > Hx.left && Kx < Hx.right && rx ? [Ex] : []
+ ... (104 more added lines; see GitHub link above)
```

#### 74. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1644-L1646` → after: `L1098-L1171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R1098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L1098-L1171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/136.js#L1098-L1171) · [Before (L1644-L1646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/136.js#L1644-L1646)

```diff
-         middleScreenPopupClassName: "SchematicPopup",
-         onClose: bf,
-         unlockPointerKey: "schematicPagePopup"
+         style: null === jE ? void 0 : {
+           top: jE.top,
+           height: jE.bottom - jE.top
+         },
+         children: (0, Ux.jsxs)(Px.b, {
+           level: 3,
+           surface: "hud",
+           ref: Lx,
+           className: vx()("MapVoteStrip", Fx, {
+             Touch: zx
+           }),
+           children: [(0, Ux.jsxs)("div", {
+             className: "MapVoteHeader",
+             children: [(0, Ux.jsx)("span", {
+               className: "MapVoteTitle",
+               children: gx("clientGameLobby:voteTitle")
+ ... (58 more added lines; see GitHub link above)
```

#### 75. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1667-L1669` → after: `L1177-L1184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R1177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L1177-L1184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/136.js#L1177-L1184) · [Before (L1667-L1669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/136.js#L1667-L1669)

```diff
-         editor: tf,
-         className: If,
-         publishRefusal: bf = null
+         map: Ex,
+         chance: Hx,
+         mine: rx,
+         onVote: Bx,
+         showHeads: ox,
+         imageDir: cx,
+         mutationLabel: Tx,
+         addShown: px
```

#### 76. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1673-L1698` → after: `L1188-L1238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R1188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L1188-L1238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/136.js#L1188-L1238) · [Before (L1673-L1698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/136.js#L1673-L1698)

```diff
-       } = (0, Lf.B)(), {
-         schematicData: Xf,
-         formEnabled: of,
-         publishFormEnabled: Cf,
-         publishSuspendedUntil: wf
-       } = tf, Uf = !of || !Cf, Jf = (0, Df.d)();
-       return (0, zf.jsxs)("div", {
-         className: ef()("PublishButtonContainer", If),
-         children: [tf.canEditSourceWorld && (0, zf.jsxs)(Ef.i, {
-           onClick: tf.editSourceWorld,
-           disabled: !of,
-           children: [(0, zf.jsx)(nf.b, {
-             name: "edit"
-           }), " ", uf("worldBuilder:editSourceWorld")]
-         }), !Xf.gamePublished && (0, zf.jsx)(af.c, {
-           tooltipInner: (0, zf.jsx)("div", {
- ... (10 more removed lines; see GitHub link above)
+       } = (0, tx.J)(), [jx, Yx, Sx, , dx, , , Gx, ux, ax] = Ex, [Rx, bx] = (0, Kx.useState)(!1);
+       return (0, Ux.jsxs)(Px.b, {
+         as: "button",
+         level: 2,
+         surface: "tint",
+         type: "button",
+         className: vx()("MapVoteCard", {
+           Mine: rx
+         }),
+         "aria-pressed": rx,
+         ...(0, Ax.f)((() => {
+           rx || Bx(jx)
+         }), "pointerup"),
+         children: [(0, Ux.jsxs)("div", {
+           className: "MapVoteCardImage",
+           children: [null !== ux && (0, Ux.jsx)(hx.c, {
+ ... (35 more added lines; see GitHub link above)
```

#### 77. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1701-L1714` → after: `L1248-L1255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R1248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L1248-L1255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/136.js#L1248-L1255) · [Before (L1701-L1714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/136.js#L1701-L1714)

```diff
-         }), !0 === Xf.gamePublished && (0, zf.jsxs)(zf.Fragment, {
-           children: [(0, zf.jsx)(af.c, {
-             tooltipInner: (0, zf.jsx)("div", {
-               className: "PublishButtonTooltip",
-               children: uf("worldBuilder:unpublishAsGameDescription")
-             }),
-             children: (0, zf.jsxs)(Ef.V, {
-               onClick: tf.unpublishSchematic,
-               disabled: Uf,
-               children: [(0, zf.jsx)(nf.b, {
-                 name: "rocket-launch"
-               }), " ", uf("worldBuilder:unpublishAsGame"), " ", (0, zf.jsx)(nf.b, {
-                 name: "info-circle"
-               })]
+         }), (0, Ux.jsxs)("div", {
+           className: "MapVoteCardFooter",
+           children: [ox && (0, Ux.jsx)(jE, {
+             voters: Gx
+           }), (0, Ux.jsx)("span", {
+             className: "MapVoteCardChance",
+             children: Zx("clientGameLobby:chance", {
+               percent: Hx
```

#### 78. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1750` → after: `L1264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R1264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L1264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/136.js#L1264) · [Before (L1750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/136.js#L1750)

```diff
-         game: tf
+         voters: Ex
```

#### 79. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1752-L1773` → after: `L1266-L1275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R1266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L1266-L1275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/136.js#L1266-L1275) · [Before (L1752-L1773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/136.js#L1752-L1773)

```diff
-       const If = (0, af.is99NightsCrazyGamesBundle)() ? "large" : "small",
-         bf = (0, df.f)(tf, If),
-         zf = (0, Ef.f)(bf),
-         uf = void 0 !== zf.blurhash;
-       return (0, Df.jsxs)("div", {
-         className: "SchematicImageContainer",
-         children: [zf.isLoading && !uf && (0, Df.jsx)(nf.d, {
-           loaderType: "Secondary"
-         }), !zf.failed && (null !== zf.src || uf) && (0, Df.jsx)("div", {
-           className: ef()("SchematicImage", sf.g, {
-             SchematicImageFadeIn: zf.fadeIn && !uf
-           }),
-           style: (0, sf.e)(zf),
-           children: (0, Df.jsx)(sf.b, {
-             image: zf
-           })
- ... (6 more removed lines; see GitHub link above)
+       const Hx = (0, Rx.m)("players");
+       return (0, Ux.jsx)("span", {
+         className: "MapVoteCardHeads",
+         children: Ex.slice(0, pE).map((xx => {
+           var Ex;
+           const Kx = null === (Ex = Hx.byId[xx]) || void 0 === Ex ? void 0 : Ex.cosmetics;
+           return Kx && (0, Ux.jsx)(Zx.b, {
+             cosmetics: Kx
+           }, xx)
+         }))
```

#### 80. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1777-L1803` → after: `L1279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R1279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L1279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/136.js#L1279) · [Before (L1777-L1803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/136.js#L1777-L1803)

```diff
-   7162: (ff, tf, If) => {
-     If.d(tf, {
-       d: () => nf,
-       g: () => Lf
-     });
-     var bf = If(1387),
-       ef = If(1827);
-     async function Lf(ff, tf) {
-       try {
-         return await ef.d.getGame(ff, tf, !0)
-       } catch (If) {
-         if ((0, ef.f)(If)) throw If;
-         return console.error("Failed to get game, asking again", If), await ef.d.getGame(ff, tf, !0)
-       }
-     }
-     async function nf(ff) {
- ... (11 more removed lines; see GitHub link above)
+   64195: (xx, Ex, Hx) => {
```

#### 81. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1805-L1807` → after: `L1281-L1283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R1281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L1281-L1283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/136.js#L1281-L1283) · [Before (L1805-L1807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/136.js#L1805-L1807)

```diff
-       b: () => Ef,
-       c: () => af,
-       d: () => df
+       j: () => Px,
+       e: () => jx,
+       f: () => Zx
```

#### 82. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1809-L1854` → after: `L1285-L1294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R1285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L1285-L1294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/136.js#L1285-L1294) · [Before (L1809-L1854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/136.js#L1809-L1854)

```diff
-     var bf = If(77),
-       ef = If(1827),
-       Lf = If(1379),
-       nf = If(1299);
- 
-     function Ef() {
-       let ff = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
-       const {
-         userContext: tf
-       } = (0, nf.c)(), [If, Lf] = (0, bf.useState)((() => ({
-         loading: ff && tf.isLoggedIn(),
-         eligibility: null
-       })));
-       if ((0, bf.useEffect)((() => {
-           if (!ff || !tf.isLoggedIn()) return void Lf({
-             loading: !1,
- ... (30 more removed lines; see GitHub link above)
+     var Kx = Hx(1311),
+       rx = Hx.n(Kx),
+       vx = Hx(1700),
+       Bx = Hx(1475),
+       ox = Hx(1772),
+       fx = Hx(6412),
+       cx = Hx(7280),
+       Tx = Hx(4058),
+       px = Hx(64200),
+       hx = Hx(1482);
```

#### 83. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1856-L1864` → after: `L1296-L1339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R1296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L1296-L1339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/136.js#L1296-L1339) · [Before (L1856-L1864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/136.js#L1856-L1864)

```diff
-     function af() {
-       const {
-         t: ff,
-         selectedLanguage: tf
-       } = (0, Lf.B)();
-       return (If, bf) => ff(If, {
-         date: (0, Lf.e)(tf.code, If, bf, {
-           dateStyle: "medium",
-           timeStyle: "short"
+     function Px(xx) {
+       let {
+         titleId: Ex,
+         title: Hx,
+         meta: Kx,
+         leading: cx,
+         className: px,
+         children: Px,
+         footer: Zx
+       } = xx;
+       return (0, hx.jsx)(fx.b, {
+         close: Tx.r,
+         togglePointerLock: !1,
+         className: "MatchBoardOverlay",
+         children: (0, hx.jsxs)(Bx.b, {
+           as: "section",
+ ... (28 more added lines; see GitHub link above)
```

#### 84. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1869-L1929` → after: `L1344-L1373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R1344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L1344-L1373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/136.js#L1344-L1373) · [Before (L1869-L1929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/136.js#L1869-L1929)

```diff
-     function df() {
-       const {
-         t: ff,
-         selectedLanguage: tf
-       } = (0, Lf.B)();
-       return If => {
-         const bf = "worldBuilder:publishSuspended";
-         return ff(bf, {
-           date: (0, Lf.e)(tf.code, bf, If, {
-             dateStyle: "medium",
-             timeStyle: "short",
-             timeZone: "UTC"
-           })
-         })
-       }
-     }
- ... (45 more removed lines; see GitHub link above)
+     function Zx(xx) {
+       let {
+         columns: Ex,
+         teamStyle: Hx,
+         rows: Kx,
+         getRowKey: vx,
+         renderRow: ox,
+         className: fx,
+         card: Tx = !1
+       } = xx;
+       const px = (0, hx.jsx)(cx.b, {
+         className: rx()("MatchBoardTable", {
+           Team: void 0 !== Hx
+         }),
+         columns: Ex,
+         rows: Kx,
+ ... (14 more added lines; see GitHub link above)
```

#### 85. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1935-L2033` → after: `L1378-L1409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R1378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L1378-L1409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/136.js#L1378-L1409) · [Before (L1935-L2033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/136.js#L1935-L2033)

```diff
-         onNavigateAway: Jf,
-         inSourceWorld: rf = !1,
-         canManage: Tf = !0,
-         presetGameCategory: Of = null
-       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-       const {
-         userContext: kf
-       } = (0, of.c)(), Kf = (0, Cf.useNavigatePreserveSearch)(), [lf, Bf] = (0, bf.useState)({
-         ...ff,
-         gameCategory: null !== Of && void 0 !== Of ? Of : ff.gameCategory
-       }), [Qf, Yf] = (0, bf.useState)("Enter"), [Af, Sf] = (0, bf.useState)(void 0), [Vf, jf] = (0, bf.useState)(!1), Rf = (0, bf.useRef)(Uf(ff, ff.gamePublished)), Pf = (0, bf.useRef)(void 0), yf = "Enter" === Qf, mf = null !== (tf = null === (If = (0, wf.b)(Tf).eligibility) ||  … [truncated]
- 
-       function Nf(ff, tf) {
-         Bf((If => ({
-           ...If,
-           [ff]: tf
- ... (83 more removed lines; see GitHub link above)
+         playerId: Ex,
+         name: Hx,
+         mine: Kx,
+         dead: vx,
+         values: Bx,
+         lead: ox,
+         note: fx,
+         style: cx
+       } = xx;
+       return (0, hx.jsxs)("tr", {
+         className: rx()({
+           Mine: Kx,
+           Dead: vx
+         }),
+         style: cx,
+         children: [(0, hx.jsx)("td", {
+ ... (16 more added lines; see GitHub link above)
```

#### 86. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2036` → after: `L1412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R1412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L1412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/136.js#L1412) · [Before (L2036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/136.js#L2036)

```diff
-   7175: (ff, tf, If) => {
+   64258: (xx, Ex, Hx) => {
```

#### 87. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2040-L2041` → after: `L1416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R1416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L1416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/136.js#L1416) · [Before (L2040-L2041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/136.js#L2040-L2041)

```diff
-     var bf = If(77),
-       ef = If(1293),
+     var Kx = Hx(1311),
```

#### 88. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2043-L2052` → after: `L1418-L1421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R1418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L1418-L1421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/136.js#L1418-L1421) · [Before (L2043-L2052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/136.js#L2043-L2052)

```diff
-       nf = If(7134),
-       Ef = If(1776),
-       af = If(1379),
-       df = If(5470),
-       sf = If(5580),
-       Df = If(1686),
-       zf = If(5474),
-       uf = If(7177),
-       Xf = If(7181),
-       of = If(1474);
+       vx = Hx(1700),
+       Bx = Hx(1482);
+     const ox = 19,
+       fx = 2 * Math.PI * ox;
```

#### 89. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2056-L2060` → after: `L1425-L1428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R1425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L1425-L1428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/136.js#L1425-L1428) · [Before (L2056-L2060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/136.js#L2056-L2060)

```diff
-         folderName: tf,
-         onTexturePackUpdated: ef,
-         disabled: Cf = !1,
-         maxFileSizeMb: wf,
-         packOwner: Uf
+         secondsLeft: Ex,
+         totalSeconds: Hx,
+         done: Kx,
+         className: cx
```

#### 90. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2062-L2170` → after: `L1430-L1446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R1430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L1430-L1446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/136.js#L1430-L1446) · [Before (L2062-L2170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/136.js#L2062-L2170)

```diff
-       const {
-         t: Jf
-       } = (0, af.B)(), [rf, Tf] = (0, bf.useState)(!1), [Of, kf] = (0, bf.useState)(null), [Kf, lf] = (0, bf.useState)(null), Bf = (0, bf.useRef)(null);
-       async function Qf(ff) {
-         Tf(!0);
-         try {
-           const tf = await (0, df.n)(ff);
-           if ("customGame" === Uf && (0, sf.g)(tf)) return void kf(Jf(sf.b));
-           if (void 0 !== wf) {
-             const ff = JSON.stringify(tf).length / 1048576;
-             if (ff > wf) return void kf(Jf("customTexturePack:packTooBig", {
-               size: ff.toFixed(1),
-               max: wf
-             }))
-           }
-           kf(null), lf(null), ef(tf), Bf.current = tf,
- ... (93 more removed lines; see GitHub link above)
+       const Tx = Hx > 0 ? Math.min(1, Ex / Hx) : 0;
+       return (0, Bx.jsxs)("div", {
+         className: rx()("MatchCountdownRing", cx),
+         children: [(0, Bx.jsxs)("svg", {
+           viewBox: "0 0 44 44",
+           children: [(0, Bx.jsx)("circle", {
+             className: "MatchCountdownRingTrack",
+             cx: "22",
+             cy: "22",
+             r: ox
+           }), (0, Bx.jsx)("circle", {
+             className: "MatchCountdownRingFill",
+             cx: "22",
+             cy: "22",
+             r: ox,
+             strokeDasharray: fx,
+ ... (1 more added lines; see GitHub link above)
```

#### 91. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2176` → after: `L1457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R1457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L1457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/136.js#L1457) · [Before (L2176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/136.js#L2176)

```diff
-   7181: (ff, tf, If) => {
+   64251: (xx, Ex, Hx) => {
```

#### 92. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2178-L2179` → after: `L1459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R1459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L1459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/136.js#L1459) · [Before (L2178-L2179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/136.js#L2178-L2179)

```diff
-       e: () => sf,
-       f: () => df
+       b: () => fx
```

#### 93. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2181-L2190` → after: `L1461-L1465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R1461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L1461-L1465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/136.js#L1461-L1465) · [Before (L2181-L2190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/136.js#L2181-L2190)

```diff
-     var bf = If(77),
-       ef = If(1768),
-       Lf = If(1379),
-       nf = If(99),
-       Ef = If(5427),
-       af = If(1474);
- 
-     function df() {
-       return !(0, nf.isMobile)()
-     }
+     var Kx = Hx(1700),
+       rx = Hx(1475),
+       vx = Hx(64258),
+       Bx = Hx(64200),
+       ox = Hx(1482);
```

#### 94. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2194-L2196` → after: `L1469-L1473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R1469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L1469-L1473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/136.js#L1469-L1473) · [Before (L2194-L2196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/136.js#L2194-L2196)

```diff
-         disabled: tf,
-         openFolderPicker: If,
-         onFiles: nf
+         killerId: Ex,
+         eyebrow: Hx,
+         title: fx,
+         detail: cx,
+         state: Tx
```

#### 95. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2198-L2222` → after: `L1475-L1504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R1475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L1475-L1504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/136.js#L1475-L1504) · [Before (L2198-L2222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/136.js#L2198-L2222)

```diff
-       const {
-         t: sf
-       } = (0, Lf.B)(), Df = (0, bf.useRef)(null);
-       return (0, af.jsxs)("div", {
-         className: "PackPickButtons",
-         "data-pad-mouse-only": !0,
-         children: [(0, af.jsx)("input", {
-           ref: Df,
-           type: "file",
-           accept: ".zip,application/zip",
-           hidden: !0,
-           onChange: function(ff) {
-             const tf = Array.from(ff.target.files);
-             ff.target.value = "", nf(tf)
-           }
-         }), df() && (0, af.jsx)(ef.i, {
- ... (9 more removed lines; see GitHub link above)
+       return (0, ox.jsxs)(rx.b, {
+         level: 2,
+         surface: "panel",
+         className: "MatchDeathKiller",
+         children: [null !== Ex && (0, ox.jsx)("div", {
+           className: "MatchDeathHead",
+           children: (0, ox.jsx)(Bx.c, {
+             playerId: Ex
+           })
+         }), null === Ex && (0, ox.jsx)("div", {
+           className: "MatchDeathHead MatchDeathSkull",
+           children: (0, ox.jsx)(Kx.c, {
+             name: "skull"
+           })
+         }), (0, ox.jsxs)("div", {
+           className: "MatchDeathWho",
+ ... (14 more added lines; see GitHub link above)
```

#### 96. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2227` → after: `L1509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R1509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L1509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/136.js#L1509) · [Before (L2227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/136.js#L2227)

```diff
-   7167: (ff, tf, If) => {
+   64200: (xx, Ex, Hx) => {
```

#### 97. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2229-L2230` → after: `L1511-L1516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R1511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L1511-L1516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/136.js#L1511-L1516) · [Before (L2229-L2230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/136.js#L2229-L2230)

```diff
-       d: () => Xf,
-       f: () => of
+       c: () => hx,
+       f: () => Yx,
+       h: () => jx,
+       i: () => Px,
+       j: () => Zx,
+       l: () => px
```

#### 98. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2232-L2235` → after: `L1518-L1519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R1518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L1518-L1519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/136.js#L1518-L1519) · [Before (L2232-L2235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/136.js#L2232-L2235)

```diff
-     var bf = If(5470),
-       ef = If(2759),
-       Lf = If(77),
-       nf = If(1293),
+     var Kx = Hx(76),
+       rx = Hx(1311),
```

#### 99. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2237-L2242` → after: `L1521-L1525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R1521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L1521-L1525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/136.js#L1521-L1525) · [Before (L2237-L2242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/136.js#L2237-L2242)

```diff
-       af = If(1776),
-       df = If(5463),
-       sf = If(1641),
-       Df = If(7175),
-       zf = If(7190),
-       uf = If(1474);
+       Bx = Hx(2487),
+       ox = Hx(3978),
+       fx = Hx(1475),
+       cx = Hx(1452),
+       Tx = Hx(1482);
```

#### 100. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2245-L2293` → after: `L1528-L1529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R1528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L1528-L1529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/136.js#L1528-L1529) · [Before (L2245-L2293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/136.js#L2245-L2293)

```diff
-       var ff;
-       const [, tf] = (0, Lf.useReducer)((ff => ff + 1), 0);
- 
-       function If(ff) {
-         df.d.setFromJson(ff, "player");
-         const If = df.d.saveTexturePack(),
-           bf = df.d.toJson();
-         If.then((ff => {
-           ff && (0, zf.b)(bf)
-         })), tf()
-       }
-       async function nf(ff) {
-         if (df.d.getId() !== ff.metaData.id) {
-           if (df.d.getId() === ef.m.CUSTOM && df.d.getFromFolderName()) {
-             const ff = sf.NotificationProvider.showPromptPopup({
-               title: "settingsMenu:loseChangesTitle",
- ... (33 more removed lines; see GitHub link above)
+       const xx = (0, Bx.m)("hiddenPlayerNames");
+       return (0, Kx.useCallback)((Ex => "" === Ex ? "" : (0, cx.f)(Ex, xx)), [xx])
```

#### 101. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2296` → after: `L1532-L1533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R1532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L1532-L1533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/136.js#L1532-L1533) · [Before (L2296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/136.js#L2296)

```diff
-     function of(ff) {
+     function hx(xx) {
+       var Ex;
```

#### 102. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2298-L2301` → after: `L1535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R1535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L1535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/136.js#L1535) · [Before (L2298-L2301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/136.js#L2298-L2301)

```diff
-         id: tf,
-         isSelected: If,
-         setSelected: nf,
-         disabled: df = !1
+         playerId: Hx
```

#### 103. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2303-L2336` → after: `L1537-L1539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R1537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L1537-L1539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/136.js#L1537-L1539) · [Before (L2303-L2336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/136.js#L2303-L2336)

```diff
-       const [sf, Df] = (0, Lf.useState)(!0), [zf, Xf] = (0, Lf.useState)(""), [of, Cf] = (0, Lf.useState)(""), [wf, Uf] = (0, Lf.useState)(""), Jf = (0, Lf.useRef)({});
-       return (0, Lf.useEffect)((() => {
-         (0, bf.m)(tf).then((ff => {
-           var tf;
-           ff && (Jf.current = ff, Df(!1), Xf(Jf.current.metaData.name), Cf(Jf.current.metaData.author), Uf(null !== (tf = Jf.current.metaData.previewImage) && void 0 !== tf ? tf : ""))
-         })).catch((ff => {
-           console.warn(`Failed to fetch texture pack ${tf}`, ff)
-         }))
-       }), [tf]), (0, uf.jsxs)("div", {
-         "data-pad-focusable": !0,
-         "aria-disabled": df || void 0,
-         className: Ef()("TexturePack", {
-           Selected: If,
-           Custom: tf === ef.m.CUSTOM,
-           Disabled: df
-         }),
- ... (18 more removed lines; see GitHub link above)
+       const Kx = null === (Ex = (0, Bx.m)("players").byId[Hx]) || void 0 === Ex ? void 0 : Ex.cosmetics;
+       return (0, Tx.jsx)(ox.b, {
+         cosmetics: null !== Kx && void 0 !== Kx ? Kx : {}
```

#### 104. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2349-L2353` → after: `L1543-L1544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R1543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L1543-L1544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/136.js#L1543-L1544) · [Before (L2349-L2353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/136.js#L2349-L2353)

```diff
-     function Lf(ff, tf) {
-       let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-       const bf = {};
-       for (const ef in If) bf[ef] = `\0${ef}\0`;
-       return ff(tf, bf).replace(/\0(\w+)\0/g, ((ff, tf) => If[tf]))
+     function Px() {
+       return (0, Bx.l)("players", (xx => xx.localId))
```

#### 105. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2356-L2357` → after: `L1547-L1548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R1547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L1547-L1548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/136.js#L1547-L1548) · [Before (L2356-L2357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/136.js#L2356-L2357)

```diff
-     function nf(ff) {
-       return null === ff.file ? null : ff.line > 0 ? `${ff.file}:${ff.line}` : ff.file
+     function Zx() {
+       return (0, Bx.l)("connectedGame", (xx => xx.replay))
```

#### 106. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2361-L2364` → after: `L1552-L1572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R1552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L1552-L1572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/136.js#L1552-L1572) · [Before (L2361-L2364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/136.js#L2361-L2364)

```diff
-       const tf = new Map(ff.map((ff => [af(ff).join("."), ff])));
-       if (0 === tf.size) return [];
-       const If = sf([...tf.values()]);
-       return 0 === If[0].length ? [] : If
+       let {
+         icon: Ex,
+         value: Hx,
+         label: Kx,
+         gold: rx = !1,
+         surface: Bx
+       } = xx;
+       return (0, Tx.jsxs)(fx.b, {
+         level: 2,
+         surface: Bx,
+         className: "MatchStat",
+         children: [(0, Tx.jsxs)("b", {
+           className: vx()("FullyFancyText", {
+             Gold: rx
+           }),
+           children: [Ex, Hx]
+ ... (5 more added lines; see GitHub link above)
```

#### 107. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2368` → after: `L1576-L1582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R1576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L1576-L1582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/136.js#L1576-L1582) · [Before (L2368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/136.js#L2368)

```diff
-       return ef.map((tf => tf(ff)))
+       let {
+         children: Ex
+       } = xx;
+       return (0, Tx.jsx)("div", {
+         className: "MatchResultsTitle FullyFancyText",
+         children: Ex
+       })
```

#### 108. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2370` → after: `L1584-L1590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R1584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L1584-L1590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/136.js#L1584-L1590) · [Before (L2370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/136.js#L2370)

```diff
-     const df = ef.map((ff => new Set(bf.f.map(ff)).size));
+   },
+   64247: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       c: () => vx
+     });
+     var Kx = Hx(76),
+       rx = Hx(4058);
```

#### 109. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2373-L2383` → after: `L1593-L1599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R1593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L1593-L1599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/136.js#L1593-L1599) · [Before (L2373-L2383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/136.js#L2373-L2383)

```diff
-       const tf = ef.map((tf => new Set(ff.map(tf)))),
-         If = tf.reduce(((ff, tf) => ff * tf.size), 1),
-         bf = tf.every(((ff, tf) => 1 === ff.size || ff.size === df[tf]));
-       if (If === ff.length && bf) return [ef.filter(((ff, If) => 1 === tf[If].size)).map((tf => tf(ff[0])))];
-       let Lf = null;
-       for (let nf = 0; nf < ef.length; nf++) {
-         if (1 === tf[nf].size) continue;
-         const If = Df(ff, ef[nf]).flatMap(sf);
-         (null === Lf || If.length < Lf.length) && (Lf = If)
-       }
-       return Lf
+       (0, Kx.useEffect)((() => {
+         if (!xx) return;
+         const Ex = (0, rx.H)(rx.D);
+         return () => {
+           Ex(), (0, rx.n)()
+         }
+       }), [xx])
```

#### 110. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2387-L2393` → after: `L1611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R1611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L1611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/136.js#L1611) · [Before (L2387-L2393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/136.js#L2387-L2393)

```diff
-       const If = new Map;
-       for (const ef of ff) {
-         var bf;
-         const ff = tf(ef);
-         If.set(ff, [...null !== (bf = If.get(ff)) && void 0 !== bf ? bf : [], ef])
-       }
-       return [...If.values()]
+       return xx >= Ex - rx
```

#### 111. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2395-L2396` → after: `L1613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R1613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L1613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/136.js#L1613) · [Before (L2395-L2396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/136.js#L2395-L2396)

```diff
-   },
-   7192: (ff, tf, If) => {
+ 
```

#### 112. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2398` → after: `L1615-L1623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R1615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L1615-L1623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/136.js#L1615-L1623) · [Before (L2398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/136.js#L2398)

```diff
-       return nf(ff, tf)
+       var Hx;
+       const rx = (0, Kx.useRef)(performance.now()),
+         Bx = (0, Kx.useRef)(Ex);
+       !Ex && Bx.current && (rx.current = performance.now()), Bx.current = Ex;
+       const ox = (0, Kx.useRef)(null);
+       return xx && vx(xx.at, rx.current) && (ox.current = {
+         diedAt: rx.current,
+         wire: xx.wire
+       }), (null === (Hx = ox.current) || void 0 === Hx ? void 0 : Hx.diedAt) === rx.current ? ox.current.wire : null
```

#### 113. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2402` → after: `L1638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R1638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L1638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/136.js#L1638) · [Before (L2402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/136.js#L2402)

```diff
-       return nf(Lf(ff), Lf(tf))
+       (0, Kx.d)(null === Ex ? null : xx, Ex, rx)
```

#### 114. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2405-L2416` → after: `L1650-L1689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R1650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L1650-L1689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/136.js#L1650-L1689) · [Before (L2405-L2416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/136.js#L2405-L2416)

```diff
-     function Lf(ff) {
-       var tf, If, bf, ef, Lf;
-       return {
-         textureOverrides: null !== (tf = ff.textureOverrides) && void 0 !== tf ? tf : {},
-         modelOverrides: null !== (If = ff.modelOverrides) && void 0 !== If ? If : {},
-         skyBoxes: null !== (bf = ff.skyBoxes) && void 0 !== bf ? bf : {},
-         customCss: null !== (ef = ff.customCss) && void 0 !== ef ? ef : {
-           fontFaces: [],
-           classStyles: {}
-         },
-         animations: null !== (Lf = ff.animations) && void 0 !== Lf ? Lf : {}
-       }
+     function ox(xx, Ex, Hx, ox) {
+       const fx = (0, Kx.useRef)(ox);
+       fx.current = ox, (0, Kx.useLayoutEffect)((() => {
+         if (!xx) return;
+         const {
+           offsetVar: Ex,
+           gapRem: Kx,
+           find: ox,
+           watch: cx
+         } = Hx, Tx = xx => {
+           const Hx = null === xx ? "" : `${xx}px`;
+           document.body.style.getPropertyValue(Ex) !== Hx && (document.body.style.setProperty(Ex, Hx), vx.l.ap(rx.f))
+         }, px = new ResizeObserver((() => {
+           Px()
+         }));
+         px.observe(xx);
+ ... (24 more added lines; see GitHub link above)
```

#### 115. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2419-L2425` → after: `L1698-L1707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R1698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L1698-L1707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/136.js#L1698-L1707) · [Before (L2419-L2425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/136.js#L2419-L2425)

```diff
-     function nf(ff, tf) {
-       if (ff === tf) return !0;
-       if ("object" !== typeof ff || "object" !== typeof tf || null === ff || null === tf || Array.isArray(ff) !== Array.isArray(tf)) return !1;
-       const If = ff,
-         bf = tf,
-         ef = Object.keys(If);
-       return ef.length === Object.keys(bf).length && ef.every((ff => Object.prototype.hasOwnProperty.call(bf, ff) && nf(If[ff], bf[ff])))
+     function rx(xx) {
+       const [Ex, Hx] = (0, Kx.useReducer)((xx => xx + 1), 0);
+       (0, Kx.useEffect)((() => {
+         const Ex = xx - performance.now();
+         if (0 === xx || Ex <= 0) return;
+         const Kx = window.setTimeout(Hx, Math.ceil(Ex));
+         return () => {
+           window.clearTimeout(Kx)
+         }
+       }), [xx, Ex])
```

#### 116. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2437-L2443` → after: `L1715-L1737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R1715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L1715-L1737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/136.js#L1715-L1737) · [Before (L2437-L2443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/136.js#L2437-L2443)

```diff
-     var bf = If(2759),
-       ef = If(7192);
-     let Lf = null;
- 
-     function nf(ff) {
-       Lf = {
-         pack: ff.metaData.id === bf.b ? null : ff
+     var Kx = Hx(76);
+     class rx {
+       constructor() {
+         this.value = null, this.listeners = new Set
+       }
+       set(xx) {
+         if (xx !== this.value) {
+           this.value = xx;
+           for (const xx of this.listeners) xx()
+         }
+       }
+       claim(xx) {
+         return this.set(xx), () => {
+           this.value === xx && this.set(null)
+         }
+       }
+ ... (7 more added lines; see GitHub link above)
```

#### 117. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2448` → after: `L1742-L1745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R1742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L1742-L1745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/136.js#L1742-L1745) · [Before (L2448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/136.js#L2448)

```diff
-       return !(null === Lf || !(0, ef.i)(Lf.pack, ff)) && (Lf = null, !0)
+       const [Ex, Hx] = (0, Kx.useState)((() => xx.get()));
+       return (0, Kx.useEffect)((() => (Hx(xx.get()), xx.subscribe((() => {
+         Hx(xx.get())
+       })))), [xx]), Ex
```

#### 118. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2451` → after: `L1748-L1765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R1748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L1748-L1765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/136.js#L1748-L1765) · [Before (L2451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/136.js#L2451)

```diff
-   7095: () => {}
+   64186: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       d: () => ox,
+       e: () => vx,
+       i: () => Bx,
+       m: () => Kx,
+       n: () => rx
+     });
+     const Kx = "lobbyMapVote";
+ 
+     function rx(xx, Ex) {
+       const Hx = xx.reduce(((xx, Ex) => xx + Ex[5]), 0);
+       return 0 === Hx ? 0 === xx.length ? 0 : Math.round(100 / xx.length) : Math.round(xx[Ex][5] / Hx * 100)
+     }
+     const vx = "lobbyMapAdd",
+       Bx = "lobbyMapAddShown",
+ ... (2 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/137.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/137.js` (152 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a)

#### 1. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L2)

```diff
- export const ids = [137, 260];
+ export const ids = [137];
```

#### 2. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L4-L6` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L4-L8) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L4-L6)

```diff
-   37210: (ff, tf, If) => {
-     If.r(tf), If.d(tf, {
-       EverythingMenu: () => mz
+   7306: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       b: () => hx,
+       f: () => px,
+       h: () => Px
```

#### 3. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L8-L10` → after: `L10-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L10-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L10-L12) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L8-L10)

```diff
-     var bf = If(77),
-       ef = If(88),
-       Lf = If(1293),
+     var Kx = Hx(1475),
+       rx = (Hx(7314), Hx(1391)),
+       vx = Hx(1311),
```

#### 4. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L12-L17` → after: `L14-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L14-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L14-L17) · [Before (L12-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L12-L17)

```diff
-       Ef = If(1686),
-       af = If(1379),
-       df = If(2610),
-       sf = If(1768),
-       Df = If(1297),
-       zf = If(1474);
+       ox = Hx(1670),
+       fx = (Hx(76), Hx(6256)),
+       cx = Hx(1700),
+       Tx = Hx(1482);
```

#### 5. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L20` → after: `L20-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L20-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L20-L53) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L20)

```diff
-       return !!ff.iconElement || !!ff.faIcon
+       let {
+         children: Ex,
+         label: Hx,
+         className: vx,
+         circleInfoText: fx,
+         disabled: px,
+         onLabelClick: hx
+       } = xx;
+       const {
+         t: Px
+       } = (0, rx.J)(), Zx = (0, Tx.jsxs)(Kx.b, {
+         level: 2,
+         surface: "panel",
+         className: Bx()("Label", {
+           ClickableLabel: void 0 !== hx
+         }),
+ ... (18 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L25-L30` → after: `L58-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L58-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L58-L60) · [Before (L25-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L25-L30)

```diff
-         items: tf,
-         link: If,
-         onClick: bf,
-         selectedItemId: ef,
-         className: Lf,
-         padStartsOnTab: Xf = !0
+         checked: Ex,
+         setChecked: Hx,
+         disabled: rx = !1
```

#### 7. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L32-L42` → after: `L62-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L62-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L62-L76) · [Before (L32-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L32-L42)

```diff
-       const {
-         t: of
-       } = (0, af.B)(), Cf = (0, Df.p)(), wf = [];
-       for (const nf of tf) {
-         var Uf;
-         const ff = wf[wf.length - 1];
-         var Jf;
-         if (ff && ff.title === (null !== (Uf = nf.section) && void 0 !== Uf ? Uf : null)) ff.items.push(nf);
-         else wf.push({
-           title: null !== (Jf = nf.section) && void 0 !== Jf ? Jf : null,
-           items: [nf]
+       return (0, Tx.jsx)(Kx.b, {
+         level: 2,
+         surface: "panel",
+         className: "OtherInput ClickableOtherInput",
+         "data-pad-focusable": !0,
+         "aria-disabled": rx || void 0,
+         onClick: xx => {
+           rx || Hx(!Ex)
+         },
+         children: (0, Tx.jsx)(fx.d, {
+           checked: Ex,
+           onChange: xx => {
+             Hx(xx.target.checked)
+           },
+           disabled: rx
```

#### 8. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L108-L110` → after: `L83-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L83-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L83-L85) · [Before (L108-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L108-L110)

```diff
-         columnRef: tf,
-         shown: If = !0,
-         ...ef
+         checked: Ex,
+         setChecked: Hx,
+         disabled: Kx
```

#### 9. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L112-L127` → after: `L87-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L87-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L87-L134) · [Before (L112-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L112-L127)

```diff
-       const Lf = (0, bf.useRef)(null),
-         {
-           before: af,
-           after: df
-         } = (0, of.i)(Lf, "y");
-       return (0, bf.useLayoutEffect)((() => {
-         const ff = Lf.current,
-           tf = ff.querySelector(".ActiveMenuSideBarBodyTab");
-         if (!tf || 0 === ff.clientHeight) return;
-         const If = parseFloat(getComputedStyle(ff).scrollPaddingTop) || 0,
-           bf = ff.getBoundingClientRect(),
-           ef = tf.getBoundingClientRect();
-         ef.top < bf.top + If ? ff.scrollTop -= bf.top + If - ef.top : ef.bottom > bf.bottom - If && (ff.scrollTop += ef.bottom - (bf.bottom - If))
-       }), [ef.selectedItemId, If]), (0, zf.jsxs)("div", {
-         ref: tf,
-         className: "MenuSideBar MenuSidebarScrollColumn",
+       return (0, Tx.jsx)("div", {
+         className: Bx()("SwitchContainer", {
+           SwitchContainerDisabled: Kx
+         }),
+         onClick: () => {
+           Kx || Hx(!Ex)
+         },
+         children: (0, Tx.jsx)(fx.d, {
+           checked: Ex,
+           onChange: xx => {
+             Hx(xx.target.checked)
+           },
+           disabled: !!Kx
+         })
+       })
+     }
+ ... (32 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L129-L142` → after: `L136-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L136-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L136-L141) · [Before (L129-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L129-L142)

```diff
-           ref: Lf,
-           className: nf()("MenuSideBarBody MenuSidebarScroll", {
-             MenuSidebarScrollMoreAbove: af,
-             MenuSidebarScrollMoreBelow: df
-           }),
-           children: (0, zf.jsx)(Xf, {
-             ...ef
-           })
-         }), df && (0, zf.jsx)("div", {
-           className: "MenuSidebarMoreBelowCue",
-           "aria-hidden": "true",
-           children: (0, zf.jsx)(Ef.b, {
-             name: "angle-down"
-           })
+           className: "SectionTitle",
+           children: Kx("worldBuilder:pluginsSection")
+         }), (0, fx.jsx)(ox.b, {
+           level: 2,
+           className: "PluginsGrid SectionBody",
+           children: rx
```

#### 11. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L163` → after: `L148-L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L148-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L148-L153) · [Before (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L163)

```diff
-         setApplySettingsCallback: tf
+         plugin: Ex,
+         callbacks: {
+           isEnabled: Hx,
+           JQ: Kx
+         },
+         disabled: vx
```

#### 12. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L166-L287` → after: `L156-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L156-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L156-L179) · [Before (L166-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L166-L287)

```diff
-         clientEscMenuOptions: If
-       } = (0, Af.m)(["clientEscMenuOptions"]), [ef, Lf] = (0, bf.useState)(!1), [nf, Ef] = (0, bf.useState)(!1), [af, df] = (0, bf.useState)(6400), [Df, uf] = (0, bf.useState)(3600), [Xf, of] = (0, bf.useState)(!1), [Cf, wf] = (0, bf.useState)(!1);
- 
-       function Uf(ff) {
-         const tf = "screenshot" === ff ? Ef : Lf;
-         tf(!0);
-         const If = Xf ? "normals" : Cf ? "depth" : null;
-         Sf.devTools.downloadScene(ff, {
-           width: af,
-           height: Df,
-           colouring: If
-         }).catch((ff => {
-           console.error("Couldn't download the scene", ff)
-         })).finally((() => {
-           tf(!1)
-         }))
- ... (106 more removed lines; see GitHub link above)
+         t: cx
+       } = (0, Bx.J)(), Tx = Hx();
+       return (0, fx.jsxs)(ox.b, {
+         level: 2,
+         className: rx()("PluginCard", {
+           PluginCardEnabled: Tx,
+           PluginCardDisabledForm: vx
+         }),
+         "data-pad-focusable": !0,
+         "aria-disabled": vx || void 0,
+         onClick: () => {
+           vx || Kx(!Tx)
+         },
+         children: [(0, fx.jsx)("div", {
+           className: "PluginCardIcon",
+           children: (0, fx.jsx)("img", {
+ ... (8 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L289-L290` → after: `L181-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L181-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L181-L182) · [Before (L289-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L289-L290)

```diff
-             className: "SettingBox SettingsBoxWarning",
-             children: 'To download GLB of scene with textures you need to "Disable Block Texture Atlas" in graphic settings first (you will need to reload the page to apply the setting).'
+             className: "PluginCardDescription",
+             children: cx(Px[Ex])
```

#### 14. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L295-L318` → after: `L190-L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L190-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L190-L217) · [Before (L295-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L295-L318)

```diff
-     var jf = If(5135),
-       Rf = If(799),
-       Pf = If(1303),
-       yf = If(6474),
-       mf = If(37229),
-       hf = If(4437),
-       vf = If(4456),
-       Nf = If(1845),
-       Gf = If(1447),
-       Zf = If(753),
-       xf = If(2567),
-       Mf = If(2686),
-       Wf = If(1827),
-       qf = If(452),
-       gf = If(709),
-       pf = If(3887),
- ... (8 more removed lines; see GitHub link above)
+     const hx = {
+         fallDamage: "classic:enableFallDamage",
+         tpRequests: "classic:enableTpRequests",
+         spawnProtection: "classic:enableSpawnProtection",
+         spawnReset: "classic:enableSpawnReset",
+         smpMarketplace: "classic:enableSmpMarketplace",
+         survivalGuns: "classic:enableSurvivalGuns",
+         dayNight: "classic:enableDayNight"
+       },
+       Px = {
+         fallDamage: "classic:enableFallDamageDescription",
+         tpRequests: "classic:enableTpRequestsDescription",
+         spawnProtection: "classic:enableSpawnProtectionDescription",
+         spawnReset: "classic:enableSpawnResetDescription",
+         smpMarketplace: "classic:enableSmpMarketplaceDescription",
+         survivalGuns: "classic:enableSurvivalGunsDescription",
+ ... (12 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L322` → after: `L221-L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L221-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L221-L222) · [Before (L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L322)

```diff
-         preview: tf
+         textKey: Ex,
+         allowed: Hx
```

#### 16. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L326-L333` → after: `L226-L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L226-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L226-L233) · [Before (L326-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L326-L333)

```diff
-       } = (0, af.B)(), bf = (0, Lt.h)(tf, "store:retiredRankRefundText"), ef = tf.premiumCurrency.toLocaleString();
-       return (0, zf.jsx)(zf.Fragment, {
-         children: If("store:retiredRankRefundText", {
-           time: bf,
-           amount: ef,
-           superFriendLimit: (0, ft.b)([gf.p.rank]),
-           friendLimit: (0, ft.b)([])
-         })
+       } = (0, vx.J)();
+       return (0, ox.jsxs)("li", {
+         className: rx()("PolicyListItem", Hx ? "Allowed" : "NotAllowed"),
+         children: [(0, ox.jsx)(Bx.c, {
+           name: Hx ? "check" : "x"
+         }), (0, ox.jsx)("span", {
+           children: Kx(Ex)
+         })]
```

#### 17. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L337-L342` → after: `L237-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L237-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L237-L250) · [Before (L337-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L337-L342)

```diff
-     function Et(ff, tf) {
-       bt.NotificationProvider.showAlertPopup({
-         title: ff,
-         textOpts: tf,
-         confirmText: "general:ok",
-         unlockPointerKey: "retiredRankRefund"
+     function cx(xx) {
+       let {
+         allowed: Ex,
+         notAllowed: Hx
+       } = xx;
+       return (0, ox.jsxs)("ul", {
+         className: "PolicyList",
+         children: [Ex.map((xx => (0, ox.jsx)(fx, {
+           textKey: xx,
+           allowed: !0
+         }, xx))), Hx.map((xx => (0, ox.jsx)(fx, {
+           textKey: xx,
+           allowed: !1
+         }, xx)))]
```

#### 18. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L345-L348` → after: `L253-L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L253-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L253-L276) · [Before (L345-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L345-L348)

```diff
- 
-     function dt(ff, tf, If) {
-       const bf = tf instanceof tt.d ? tf.errorMessageForUser : null;
-       null === bf && console.error(`Retired rank refund: ${ff} failed:`, tf), Et(null !== bf && void 0 !== bf ? bf : If)
+   },
+   7335: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       c: () => ux,
+       g: () => ax
+     });
+     var Kx = Hx(76),
+       rx = Hx(1311),
+       vx = Hx.n(rx),
+       Bx = Hx(89),
+       ox = Hx(3728),
+       fx = Hx(1391),
+       cx = Hx(7306),
+       Tx = Hx(1700),
+       px = Hx(1667),
+       hx = Hx(1772),
+ ... (8 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L353` → after: `L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L283) · [Before (L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L353)

```diff
-         className: tf
+         onScrolledToEnd: Ex
```

#### 20. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L355-L394` → after: `L285-L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L285-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L285-L301) · [Before (L355-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L355-L394)

```diff
-       const {
-         t: If
-       } = (0, af.B)(), [ef, Lf] = (0, bf.useState)(!1);
-       return (0, zf.jsx)(sf.k, {
-         className: tf,
-         loading: ef,
-         analyticsClick: {
-           id: "store.retired_rank_refund"
-         },
-         onClick: () => {
-           Lf(!0), async function() {
-             let ff;
-             try {
-               ff = await (0, It.f)()
-             } catch (tf) {
-               return void dt("loading the preview", tf, "store:rankCheckFailed")
- ... (24 more removed lines; see GitHub link above)
+       const Hx = (0, Kx.useRef)(null),
+         {
+           after: rx
+         } = (0, Px.h)(Hx, "y");
+       return (0, Kx.useEffect)((() => {
+         rx || null === Ex || void 0 === Ex || Ex()
+       }), [rx, Ex]), (0, jx.jsx)("div", {
+         ref: Hx,
+         className: vx()("PublishingPolicyRows", {
+           PublishingPolicyRowsMoreBelow: rx
+         }),
+         tabIndex: 0,
+         "data-pad-focusable": !0,
+         children: (0, jx.jsx)(Zx.c, {
+           allowed: Sx,
+           notAllowed: dx
+ ... (1 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L434-L435` → after: `L307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L307) · [Before (L434-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L434-L435)

```diff
-         store: If,
-         managementUrl: bf
+         onAnswer: Ex
```

#### 22. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L437-L451` → after: `L309-L325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L309-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L309-L325) · [Before (L437-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L437-L451)

```diff
-       if (!(0, Ut.e)(If)) return null;
-       return {
-         store: If,
-         url: If === tf || !(0, Jt.b)(tf) ? kt(If, bf) : null
-       }
-     }
-     async function lt() {
-       try {
-         return function(ff) {
-           const tf = new Map;
-           for (const {
-               store: If,
-               status: bf,
-               autoRenewStatus: ef,
-               managementUrl: Lf
+       const [Hx, rx] = (0, Kx.useState)(!1), [vx, Bx] = (0, Kx.useState)(!1), ox = (0, Kx.useCallback)((() => {
+         Bx(!0)
+       }), []);
+       return (0, jx.jsx)(Yx, {
+         close: () => {
+           Ex(!1)
+         },
+         disableExitButton: !0,
+         body: (0, jx.jsxs)(px.l, {
+           className: "PublishingPolicyPopup",
+           title: "worldBuilder:publishingPolicy",
+           padStartsOn: "content",
+           confirm: {
+             text: "worldBuilder:publishAsGame",
+             disabled: !Hx,
+             onClick: () => {
+ ... (1 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L453-L458` → after: `L327-L331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L327-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L327-L331) · [Before (L453-L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L453-L458)

```diff
-             of Object.values(ff.subscriptions)) !(0, Ut.e)(If) || (0, Ut.g)(bf) || "willNotRenew" === ef || tf.has(If) || tf.set(If, kt(If, Lf));
-           return Array.from(tf, (ff => {
-             let [tf, If] = ff;
-             return {
-               store: tf,
-               managementUrl: If
+           },
+           cancel: {
+             text: "general:cancel",
+             onClick: () => {
+               Ex(!1)
```

#### 24. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L460-L483` → after: `L333-L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L333-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L333-L350) · [Before (L460-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L460-L483)

```diff
-           }))
-         }(await (0, rt.j)((0, Tt.getBillingClient)().getCustomerInfo(), 5e3, "CustomerInfo got no answer in 5 s"))
-       } catch (ff) {
-         return console.error("Billing: loading CustomerInfo for the player's store subscriptions failed:", ff), null
-       }
-     }
-     var Bt = If(4374),
-       Qt = If(125),
-       Yt = If(2674),
-       At = If(1987),
-       St = If(1431),
-       Vt = If(4158),
-       jt = If(4393);
- 
-     function Rt(ff, tf, If) {
-       const bf = gf.l[(0, gf.h)(gf.l, tf)],
- ... (8 more removed lines; see GitHub link above)
+           },
+           children: [(0, jx.jsx)(Gx, {
+             onScrolledToEnd: ox
+           }), (0, jx.jsx)(cx.f, {
+             className: "PublishingPolicyAgree",
+             label: vx ? "worldBuilder:agreeToPublishingPolicy" : "worldBuilder:scrollToAgreeToPublishingPolicy",
+             disabled: !vx,
+             onLabelClick: () => {
+               rx(!Hx)
+             },
+             children: (0, jx.jsx)(cx.b, {
+               checked: Hx,
+               setChecked: rx,
+               disabled: !vx
+             })
+           })]
+ ... (2 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L493-L613` → after: `L354-L375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L354-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L354-L375) · [Before (L493-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L493-L613)

```diff
-       (0, Yt.i)({
-         titleKey: "payments:logInToManageSubscription"
-       })
-     }
-     async function ht() {
-       try {
-         var ff;
-         const {
-           offering: tf
-         } = await (0, Tt.getBillingClient)().getOfferings((0, pf.r)(gf.e.id).placementId);
-         return null !== (ff = null === tf || void 0 === tf ? void 0 : tf.packages.find(Pt.isPricedPackage)) && void 0 !== ff ? ff : null
-       } catch (tf) {
-         return console.warn("Billing: loading the rank plan's price failed:", tf), null
-       }
-     }
- 
- ... (105 more removed lines; see GitHub link above)
+       const {
+         t: xx
+       } = (0, fx.J)(), [Ex, Hx] = (0, Kx.useState)(!1);
+       return (0, jx.jsxs)(jx.Fragment, {
+         children: [(0, jx.jsxs)(hx.ab, {
+           className: "PublishingPolicyLink",
+           onClick: () => {
+             Hx(!0)
+           },
+           children: [(0, jx.jsx)(Tx.c, {
+             name: "shield-halved"
+           }), " ", xx("worldBuilder:publishingPolicy")]
+         }), Ex && (0, jx.jsx)(Yx, {
+           close: () => {
+             Hx(!1)
+           },
+ ... (6 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L620-L621` → after: `L408-L411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L408-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L408-L411) · [Before (L620-L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L620-L621)

```diff
-         showing: If,
-         className: bf
+         icon: Ex,
+         title: Hx,
+         disabled: Kx,
+         children: rx
```

#### 27. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L623-L649` → after: `L413-L418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L413-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L413-L418) · [Before (L623-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L623-L649)

```diff
-       const {
-         t: ef,
-         selectedLanguage: Lf
-       } = (0, af.B)(), {
-         subscription: df,
-         loadFailed: Df,
-         busy: uf,
-         errorKey: Xf,
-         change: of,
-         openManagePage: Cf
-       } = vt(If);
-       if (Df) return (0, zf.jsx)("div", {
-         className: nf()("RankSubscriptionManage SmallTextBold RankSubscriptionManageError", bf),
-         children: ef("store:subscriptionLoadFailed")
-       });
-       if (null === df) return null;
- ... (11 more removed lines; see GitHub link above)
+       return (0, ax.jsxs)(ux.b, {
+         level: 3,
+         surface: "control",
+         className: Px()("ManageCard", {
+           ManageCardDisabled: Kx
+         }),
```

#### 28. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L651-L664` → after: `L420-L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L420-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L420-L430) · [Before (L651-L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L651-L664)

```diff
-           className: "RankSubscriptionManageStatus SmallTextBold",
-           children: [ef(Of, {
-             date: kf
-           }), wf.renews && null !== rf && (0, wt.subscriptionsSold)() && (0, zf.jsxs)(zf.Fragment, {
-             children: [" \xb7 ", ef("store:pricePerMonth", {
-               price: (0, Nt.g)(rf)
-             })]
-           })]
-         }), lf && (0, zf.jsxs)("div", {
-           className: "RankSubscriptionManageWarning SmallTextBold",
-           children: [(0, zf.jsx)(Ef.b, {
-             name: "triangle-exclamation"
-           }), " ", ef("store:paymentFailing", {
-             rank: Kf
+           className: "ManageCardHead",
+           children: [(0, ax.jsx)("div", {
+             className: "ManageCardIcon",
+             children: (0, ax.jsx)(Tx.c, {
+               name: Ex
+             })
+           }), (0, ax.jsx)("div", {
+             children: (0, ax.jsx)("h2", {
+               className: "ManageCardTitle",
+               children: Hx
+             })
```

#### 29. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L670-L795` → after: `L433-L435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L433-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L433-L435) · [Before (L670-L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L670-L795)

```diff
-           className: "RankSubscriptionManageActions",
-           children: [null !== Qf && (0, zf.jsx)(sf.k, {
-             onClick: () => {
-               (0, Vt.g)(Qf).catch((() => {}))
-             },
-             children: Bf
-           }), Jf.manage && (0, zf.jsx)(sf.k, {
-             disabled: uf,
-             onClick: () => {
-               Cf()
-             },
-             children: ef(lf ? "store:updatePayment" : "payments:manageSubscription")
-           }), Jf.resume && (0, zf.jsx)(sf.i, {
-             loading: uf,
-             onClick: () => {
-               of("resume")
- ... (110 more removed lines; see GitHub link above)
+           className: "ManageCardBody",
+           children: [rx, Kx && (0, ax.jsx)("div", {
+             className: "ManageCardDisabledOverlay"
```

#### 30. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L807` → after: `L443-L445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L443-L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L443-L445) · [Before (L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L807)

```diff
-         showing: tf
+         label: Ex,
+         caption: Hx,
+         children: Kx
```

#### 31. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L809-L816` → after: `L447-L448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L447-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L447-L448) · [Before (L809-L816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L809-L816)

```diff
-       const {
-         t: If
-       } = (0, af.B)(), {
-         data: bf,
-         failed: ef
-       } = (0, Mt.h)(fI.g, tf);
-       return 0 === (null === bf || void 0 === bf ? void 0 : bf.length) || null === bf && !ef ? null : (0, zf.jsxs)("div", {
-         className: "SettingBox AccountSettingsPaymentHistory",
+       return (0, ax.jsxs)("div", {
+         className: "ManageStackedField",
```

#### 32. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L818-L838` → after: `L450-L454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L450-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L450-L454) · [Before (L818-L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L818-L838)

```diff
-           className: "AccountSettingsLabel",
-           children: If("paymentHistory:title")
-         }), null === bf && ef && (0, zf.jsx)("div", {
-           className: "AccountSettingsPaymentHistoryError",
-           children: If("paymentHistory:loadFailed")
-         }), null !== bf && (0, zf.jsx)("ul", {
-           className: "PaymentHistoryList",
-           children: bf.map((ff => (0, zf.jsxs)("li", {
-             className: "PaymentHistoryEntry",
-             children: [(0, zf.jsx)(tI.b, {
-               entry: ff
-             }), (0, zf.jsxs)("div", {
-               className: "PaymentHistoryEntryText",
-               children: [(0, zf.jsx)("div", {
-                 children: (0, tI.g)(If, ff)
-               }), (0, zf.jsxs)("div", {
- ... (5 more removed lines; see GitHub link above)
+           className: "ManageStackedFieldLabel",
+           children: Ex
+         }), Kx, Hx && (0, ax.jsx)("div", {
+           className: "ManageStackedFieldCaption",
+           children: Hx
```

#### 33. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L865-L866` → after: `L461-L464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L461-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L461-L464) · [Before (L865-L866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L865-L866)

```diff
-         warning: tf,
-         subscriptions: If
+         label: Ex,
+         caption: Hx,
+         disabled: Kx,
+         children: rx
```

#### 34. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L868-L878` → after: `L466-L471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L466-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L466-L471) · [Before (L868-L878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L868-L878)

```diff
-       const {
-         t: bf
-       } = (0, af.B)();
-       return null !== If && 0 === If.length ? (0, zf.jsx)(zf.Fragment, {
-         children: bf(tf)
-       }) : (0, zf.jsxs)("div", {
-         className: "DeleteAccountSubtitle",
-         children: [bf(tf), null === If && (0, zf.jsx)("div", {
-           className: "DeleteAccountSubtitleNote",
-           children: bf("auth:deleteAccountSubscriptionsLoadFailed")
-         }), null !== If && (0, zf.jsxs)(zf.Fragment, {
+       return (0, ax.jsxs)("div", {
+         className: Px()("ManageField", {
+           ManageFieldDisabled: Kx
+         }),
+         children: [(0, ax.jsxs)("div", {
+           className: "ManageFieldText",
```

#### 35. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L880-L893` → after: `L473-L477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L473-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L473-L477) · [Before (L880-L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L880-L893)

```diff
-             className: "DeleteAccountSubtitleNote",
-             children: bf("auth:deleteAccountStoreSubscriptions")
-           }), (0, zf.jsx)(aI.e, {
-             className: "DeleteAccountSubtitleLinks",
-             links: If.map((ff => {
-               let {
-                 store: tf,
-                 managementUrl: If
-               } = ff;
-               return {
-                 ...dI[tf],
-                 url: If
-               }
-             }))
+             className: "ManageFieldLabel",
+             children: Ex
+           }), (0, ax.jsx)("div", {
+             className: "ManageFieldCaption",
+             children: Hx
```

#### 36. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L916-L917` → after: `L480-L481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L480-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L480-L481) · [Before (L916-L917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L916-L917)

```diff
-           className: "DeleteAccountSubtitleNote",
-           children: If("auth:accountDeletionFooter")
+           className: "ManageFieldControl",
+           children: rx
```

#### 37. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L925` → after: `L489-L492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L489-L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L489-L492) · [Before (L925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L925)

```diff
-         showing: tf
+         schematicData: Kx,
+         updateSchematicData: rx,
+         publishFormEnabled: vx,
+         formEnabled: Bx
```

#### 38. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L932-L1015` → after: `L496-L680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L496-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L496-L680) · [Before (L932-L1015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L932-L1015)

```diff
-       } = (0, af.B)(), [nf, Ef] = (0, bf.useState)(!1), [df, Df] = (0, bf.useState)(null), [uf, Xf] = (0, bf.useState)(null), of = (0, bf.useRef)(tf);
-       (0, bf.useEffect)((() => (of.current = tf, () => {
-         of.current = !1
-       })), [tf]);
-       const Cf = ef || nf,
-         wf = nf || ef && (null === uf || void 0 === uf ? void 0 : uf.account) === If.whamm;
-       return (0, zf.jsxs)("div", {
-         className: "AccountSettingsDeleteAccountButtonContainer",
-         children: [(0, zf.jsxs)(sf.V, {
-           onClick: async function() {
-             if (!nf) {
-               Ef(!0);
-               try {
-                 const ff = await async function() {
-                   const [ff, tf] = await Promise.all([lt(), XI(If)]);
-                   if (!of.current) return eI.b.ok();
- ... (68 more removed lines; see GitHub link above)
+       } = (0, ox.J)(), cx = !vx, Tx = {
+         tpRequests: {
+           isEnabled: () => !Kx.disableTpRequests,
+           JQ: xx => rx("disableTpRequests", !xx)
+         },
+         spawnProtection: {
+           isEnabled: () => !Kx.disableSpawnProtection,
+           JQ: xx => rx("disableSpawnProtection", !xx)
+         },
+         spawnReset: {
+           isEnabled: () => !!Kx.enableSpawnReset,
+           JQ: xx => rx("enableSpawnReset", xx)
+         },
+         smpMarketplace: {
+           isEnabled: () => !!Kx.enableSmpMarketplace,
+           JQ: xx => rx("enableSmpMarketplace", xx)
+ ... (169 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L1017-L1025` → after: `L682-L714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L682-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L682-L714) · [Before (L1017-L1025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L1017-L1025)

```diff
-       try {
-         const {
-           accountCreatedAt: tf
-         } = await (0, rt.j)(Wf.d.getPlayerProfile(ff, {
-           lowerCaseName: ff.getPlayerName().toLowerCase()
-         }), 5e3, "The player's profile got no answer in 5 s");
-         return null !== tf && Date.now() - tf >= 7 * qf.j
-       } catch (tf) {
-         return console.error("Delete Account: loading the account's age failed, so the prompt asks for its name:", tf), !0
+       const Ex = await
+       function(xx) {
+         return new Promise(((Ex, Hx) => {
+           const Kx = new FileReader;
+           Kx.onload = () => Ex(Kx.result), Kx.onerror = Hx, Kx.readAsDataURL(xx)
+         }))
+       }(xx), Hx = await
+       function(xx) {
+         return new Promise(((Ex, Hx) => {
+           const Kx = new Image;
+           Kx.onload = () => Ex(Kx), Kx.onerror = () => Hx(new Error("Failed to load image")), Kx.src = xx
+         }))
+       }(Ex);
+       if (Hx.naturalHeight > Hx.naturalWidth) throw new Jx;
+       const Kx = 1024 * Ux,
+         {
+ ... (17 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L1028-L1030` → after: `L717-L718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L717-L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L717-L718) · [Before (L1028-L1030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L1028-L1030)

```diff
-     var oI = If(4862),
-       CI = If(5921),
-       wI = If(5917);
+     class Jx extends Error {}
+     class ex extends Error {}
```

#### 41. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L1034` → after: `L723-L726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L723-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L723-L726) · [Before (L1034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L1034)

```diff
-         showing: tf
+         schematicId: Hx,
+         hasReadUploadPolicy: rx,
+         onPolicyValidationError: fx,
+         onThumbnailReady: cx
```

#### 42. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L1038-L1041` → after: `L730-L754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L730-L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L730-L754) · [Before (L1038-L1041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L1038-L1041)

```diff
-       } = (0, af.B)(), {
-         data: bf,
-         failed: ef
-       } = (0, Mt.h)(oI.c, tf), Lf = null === bf ? null : (0, oI.g)(bf);
+       } = (0, ox.J)(), [Zx, jx] = (0, Kx.useState)(null), [Yx, Sx] = (0, Kx.useState)(""), [dx, Gx] = (0, Kx.useState)(""), [ux, Rx] = (0, Kx.useState)(!0), [tx, Ax] = (0, Kx.useState)(!1), bx = (0, Kx.useRef)(!1), [Qx, nx] = (0, Kx.useState)(null), [wx, Dx] = (0, Kx.useState)(!1 … [truncated]
+         getRootProps: Ix,
+         getInputProps: lx,
+         isDragActive: yx
+       } = (0, qx.d)({
+         accept: {
+           "image/*": [".png", ".jpg", ".jpeg", ".webp", ".gif", ".bmp"]
+         },
+         multiple: !1,
+         onDrop: async xx => {
+           if (0 === xx.length) return;
+           const Ex = xx[0],
+             Hx = ++Vx.current;
+           nx(null), Dx(!1), jx(null), Sx(Ex.name);
+           try {
+             const xx = await Mx(Ex);
+ ... (9 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L1043-L1124` → after: `L756-L761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L756-L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L756-L761) · [Before (L1043-L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L1043-L1124)

```diff
-         className: "SettingBox BlockedAndIgnoredPlayers",
-         children: [(0, zf.jsx)("div", {
-           className: "AccountSettingsLabel",
-           children: If("settingsMenu:blockedAndIgnoredPlayers")
-         }), null === Lf && !ef && (0, zf.jsx)(Qf.d, {}), null === Lf && ef && (0, zf.jsxs)("div", {
-           className: "BlockedAndIgnoredPlayersError",
-           children: [If("settingsMenu:blockedAndIgnoredPlayersLoadFailed"), (0, zf.jsx)(sf.i, {
-             className: "SmallTextLight",
-             onClick: () => {
-               oI.c.refresh()
-             },
-             children: If("general:tryAgain")
-           })]
-         }), 0 === (null === Lf || void 0 === Lf ? void 0 : Lf.length) && (0, zf.jsx)("div", {
-           className: "BlockedAndIgnoredPlayersEmpty",
-           children: If("settingsMenu:noBlockedOrIgnoredPlayers")
- ... (66 more removed lines; see GitHub link above)
+         className: "ThumbnailUploadContainer",
+         children: [(0, ax.jsxs)("div", {
+           ...Ix({
+             className: Px()("ThumbnailUploadDropzone", {
+               ActiveDrag: yx,
+               ValidationError: Ox
```

#### 44. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L1197-L1199` → after: `L764-L766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L764-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L764-L766) · [Before (L1197-L1199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L1197-L1199)

```diff
-           "data-pad-ignore": Lf || void 0,
-           children: [(0, zf.jsxs)("div", {
-             className: "SettingBox SetAccountNameDiv SmallTextLight",
+           children: [(0, ax.jsx)("input", {
+             ...lx()
+           }), !yx && kx ? (0, ax.jsxs)(ax.Fragment, {
```

#### 45. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L1201-L1218` → after: `L768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L768) · [Before (L1201-L1218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L1201-L1218)

```diff
-               className: "AccountSettingsLabel AccountSettingsNameLabel",
-               children: [df("homePage:discordNamePopupTitle"), (0, zf.jsxs)(Nf.LinkPreserveSearch, {
-                 className: "AccountSettingsViewProfile",
-                 to: (0, Zf.h)({
-                   name: Jf.getPlayerName()
-                 }),
-                 onClick: () => {
-                   Af.c.set({
-                     openEverythingMenuName: null
-                   })
-                 },
-                 children: [(0, zf.jsx)(Ef.b, {
-                   name: "arrow-up-right-from-square"
-                 }), " ", df("profileCard:viewProfile")]
-               })]
-             }), (0, zf.jsxs)("div", {
- ... (2 more removed lines; see GitHub link above)
+               className: "ThumbnailAspectPreviews",
```

#### 46. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L1220-L1239` → after: `L770-L790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L770-L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L770-L790) · [Before (L1220-L1239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L1220-L1239)

```diff
-                 className: "EnterAccNameInputRow",
-                 children: [Of.featureFlags.canChangeName && (0, zf.jsx)(Bf.d, {
-                   className: "EnterName",
-                   placeholderText: df("homePage:enterName"),
-                   maxLength: Gf.h,
-                   defaultValue: Tf,
-                   onValueChange: ff => {
-                     qt(ff)
-                   },
-                   forcedText: lt || !Of.featureFlags.canChangeName ? Tf : null,
-                   blurOnEnter: !0,
-                   domRef: At
-                 }), (0, zf.jsx)(sf.i, {
-                   className: "ChooseRandomNameButton",
-                   onClick: () => {
-                     qt((0, Gf.d)())
- ... (4 more removed lines; see GitHub link above)
+                 className: "ThumbnailAspectPreview",
+                 children: [(0, ax.jsx)("div", {
+                   className: "ThumbnailAspectLabel",
+                   children: "1:1"
+                 }), (0, ax.jsx)("div", {
+                   className: "ThumbnailAspectFrame Square",
+                   children: (0, ax.jsx)("img", {
+                     src: kx,
+                     alt: "1:1 preview"
+                   })
+                 })]
+               }), (0, ax.jsxs)("div", {
+                 className: "ThumbnailAspectPreview",
+                 children: [(0, ax.jsx)("div", {
+                   className: "ThumbnailAspectLabel",
+                   children: "16:9"
+ ... (5 more added lines; see GitHub link above)
```

#### 47. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L1259-L1307` → after: `L794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L794) · [Before (L1259-L1307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L1259-L1307)

```diff
-             }), Kf && (0, zf.jsx)("div", {
-               className: "ChooseAccNameError",
-               children: Kf
-             })]
-           }), (0, zf.jsx)(Yf.e, {
-             label: (() => {
-               if ((0, ft.l)(uf)) {
-                 const ff = (0, af.q)(Df.code, "general:timeLeft"),
-                   tf = (0, qf.cb)(ff, Date.now(), uf + ft.j);
-                 return `${df("settingsMenu:hideSocialLocation")} (${df("general:timeLeft",{time:tf})})`
-               }
-               return df("settingsMenu:hideSocialLocation")
-             })(),
-             onClick: () => {
-               const ff = !(0, ft.l)(uf);
-               (0, Ht.reportAnalyticsClick)({
- ... (33 more removed lines; see GitHub link above)
+             }), (0, ax.jsxs)("div", {
```

#### 48. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L1309-L1321` → after: `L796-L800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L796-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L796-L800) · [Before (L1309-L1321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L1309-L1321)

```diff
-                 className: "AccountSettingsLoginDivider"
-               }), (0, zf.jsxs)(sf.V, {
-                 onClick: () => {
-                   (0, yf.d)(Jf.whamm)
-                 },
-                 analyticsClick: {
-                   id: "auth.sign_out",
-                   value: Jf.type
-                 },
-                 className: "AccountSettingsSignedInButton",
-                 children: [(0, zf.jsx)(Ef.b, {
-                   name: "right-from-bracket"
-                 }), df("auth:signOut")]
+                 className: "ThumbnailUploadInstructions Active",
+                 children: Ux
+               }), (0, ax.jsx)("div", {
+                 className: "ThumbnailUploadInstructions Preview",
+                 children: hx("thumbnail:preview")
```

#### 49. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L1324-L1325` → after: `L803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L803) · [Before (L1324-L1325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L1324-L1325)

```diff
-           }), null !== kt && (0, zf.jsxs)("div", {
-             className: "SettingBox AccountSettingsSuperRank",
+           }) : (0, ax.jsxs)(ax.Fragment, {
```

#### 50. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L1327-L1329` → after: `L805-L807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L805-L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L805-L807) · [Before (L1327-L1329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L1327-L1329)

```diff
-               className: "AccountSettingsLabel AccountSettingsLabelSuperRank",
-               children: (0, zf.jsx)(pf.g, {
-                 tierId: kt.tier
+               className: "ThumbnailUploadIcon",
+               children: (0, ax.jsx)(Tx.c, {
+                 name: "image"
```

#### 51. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L1331-L1332` → after: `L809-L811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L809-L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L809-L811) · [Before (L1331-L1332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L1331-L1332)

```diff
-             }), (0, zf.jsx)(Zt, {
-               showing: ef
+             }), (0, ax.jsx)("div", {
+               className: "ThumbnailUploadInstructions",
+               children: hx("thumbnail:dragImageHere")
```

#### 52. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L1334-L1361` → after: `L813-L903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L813-L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L813-L903) · [Before (L1334-L1361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L1334-L1361)

```diff
-           }), !Ut && Xf && (0, zf.jsxs)("div", {
-             className: "SettingBox AccountSettingsSuperRank",
-             children: [(0, zf.jsx)("div", {
-               className: "AccountSettingsLabel AccountSettingsLabelSuperRank",
-               children: (0, zf.jsx)(pf.g, {
-                 tierId: It.id
-               })
-             }), null !== Jt && (0, zf.jsx)(Hf.d, {
-               className: "AccountSettingsSuperRankRetired SmallTextBold",
-               until: Jt,
-               timeLeft: rt ? Tt : void 0
-             }), (0, zf.jsxs)("div", {
-               className: "AccountSettingsSuperRankProlongContainer",
-               children: [(0, zf.jsxs)(sf.q, {
-                 className: "AccountSettingsSuperRankProlong",
-                 onClick: () => {
- ... (12 more removed lines; see GitHub link above)
+           })]
+         }), Ox && (0, ax.jsx)("div", {
+           className: "ThumbnailUploadError",
+           children: hx("thumbnail:imageRequired")
+         }), (0, ax.jsx)(Bx.b, {
+           className: Px()("ThumbnailUploadNameInput", {
+             ValidationError: Wx
+           }),
+           placeholderText: hx("thumbnail:thumbnailName"),
+           defaultValue: dx,
+           onValueChange: xx => {
+             Gx(xx)
+           },
+           maxLength: px.f
+         }), Wx && (0, ax.jsx)("div", {
+           className: "ThumbnailUploadError",
+ ... (75 more added lines; see GitHub link above)
```

#### 53. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L1363-L1364` → after: `L905-L928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L905-L928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L905-L928) · [Before (L1363-L1364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L1363-L1364)

```diff
-           }), Ut && (0, zf.jsxs)("div", {
-             className: "SettingBox AccountSettingsSuperRank",
+           }, xx)))
+         })]
+       });
+       if (ux) return (0, ax.jsxs)(ax.Fragment, {
+         children: [(0, ax.jsx)(yx.e, {
+           role: "heading",
+           "aria-level": 1,
+           children: Bx("thumbnail:uploadThumbnail")
+         }), (0, ax.jsx)("div", {
+           className: "ThumbnailUploaderInner",
+           children: (0, ax.jsx)(fx.d, {})
+         })]
+       });
+       return (0, ax.jsxs)(ax.Fragment, {
+         children: [(0, ax.jsx)(yx.e, {
+           role: "heading",
+ ... (8 more added lines; see GitHub link above)
```

#### 54. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L1366-L1390` → after: `L930-L936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L930-L936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L930-L936) · [Before (L1366-L1390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L1366-L1390)

```diff
-               className: "AccountSettingsLabel AccountSettingsLabelSuperRank",
-               children: [(0, zf.jsx)(pf.g, {
-                 tierId: It.id
-               }), Kt && (0, zf.jsxs)("div", {
-                 className: "AccountSettingsSuperRankTimeLeft",
-                 children: ["(", Kt, ")"]
-               })]
-             }), Ot && (0, zf.jsx)(Zt, {
-               showing: ef
-             }), Xf && et && (0, zf.jsxs)("div", {
-               className: "AccountSettingsSuperRankProlongContainer",
-               children: [!(0, qf.Ec)(Jf.superRankInfo) && (0, zf.jsx)(pt, {
-                 subscribable: It.id === gf.e.id,
-                 days: bt.product.days,
-                 price: bt.price,
-                 buying: nt,
- ... (9 more removed lines; see GitHub link above)
+               className: "ThumbnailUploadSuccessIcon FullyFancyText AnimFadeInScaleUp",
+               children: [(0, ax.jsx)(Tx.c, {
+                 name: "check"
+               }), (0, ax.jsx)(Vx.e, {})]
+             }), (0, ax.jsx)("div", {
+               className: "ThumbnailUploadSuccessText AnimFadeInScaleUp",
+               children: Bx("thumbnail:thumbnailUploaded")
```

#### 55. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L1397` → after: `L939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L939) · [Before (L1397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L1397)

```diff
-             className: "SettingBoxGroup AccountSettingsDeleteAccountGroup",
+             className: "ThumbnailUploaderBody",
```

#### 56. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L1399-L1405` → after: `L941-L946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L941-L946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L941-L946) · [Before (L1399-L1405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L1399-L1405)

```diff
-               className: "SettingBox AccountSettingsDeleteAccount SettingBoxWarning",
-               children: [(0, zf.jsx)("div", {
-                 className: "AccountSettingsDeleteAccountButtonTitle",
-                 children: df(rI(yt, Pt))
-               }), (0, Rf.isDiscordClient)() && (0, zf.jsx)("div", {
-                 className: "AccountSettingsDeleteAccountButtonTitle",
-                 children: df("auth:discordActivityKickWarning")
+               className: "ThumbnailUploaderLeft",
+               children: [(0, ax.jsx)("h3", {
+                 className: "SchematicPopupSubtitle",
+                 children: Bx("thumbnail:chooseImage", {
+                   maxSizeKb: Ux
+                 })
```

#### 57. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L1407` → after: `L948-L977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L948-L977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L948-L977) · [Before (L1407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L1407)

```diff
-                 showing: ef
+                 schematicId: Ex,
+                 hasReadUploadPolicy: jx,
+                 onPolicyValidationError: () => {
+                   dx(!0)
+                 },
+                 onThumbnailReady: async (xx, Ex, Hx) => {
+                   await vx(xx, Ex, Hx), Zx(!0), Gx.current = setTimeout(rx, Lx)
+                 }
+               })]
+             }), (0, ax.jsxs)("div", {
+               className: "ThumbnailUploadPolicy",
+               children: [(0, ax.jsx)("h3", {
+                 className: "ThumbnailUploadPolicyTitle",
+                 children: Bx("thumbnail:uploadPolicy")
+               }), (0, ax.jsx)(lx.c, {
+                 allowed: ["thumbnail:policyFollowGuidelines", "thumbnail:policyInGameAssets", "thumbnail:policyLimitText"],
+ ... (14 more added lines; see GitHub link above)
```

#### 58. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L1428` → after: `L985-L990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L985-L990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L985-L990) · [Before (L1428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L1428)

```diff
-     function QI() {
+     function Wx(xx) {
+       let {
+         imageUrl: Ex,
+         thumbnailName: Hx,
+         onClose: Kx
+       } = xx;
```

#### 59. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L1431-L1583` → after: `L993-L1007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L993-L1007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L993-L1007) · [Before (L1431-L1583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L1431-L1583)

```diff
-       } = (0, af.B)();
-       return (0, KI.i)("localPlayerAlive") ? (0, zf.jsx)(lI.b, {
-         icon: "camera-alt",
-         title: ff("screenshotMode:title"),
-         sub: ff("screenshotMode:entrySub"),
-         onClick: BI.e
-       }) : null
-     }
-     var YI = If(37265);
-     const AI = (0, bf.memo)((function(ff) {
-         let {
-           inGame: tf
-         } = ff;
-         const {
-           t: If,
-           selectedLanguage: bf
- ... (137 more removed lines; see GitHub link above)
+       } = (0, ox.J)();
+       return (0, ax.jsxs)("div", {
+         className: "ThumbnailDeleteConfirm",
+         children: [(0, ax.jsx)(yx.e, {
+           children: rx("thumbnail:deleteThumbnail")
+         }), (0, ax.jsxs)(ux.b, {
+           level: 3,
+           className: "ThumbnailDeleteConfirmImageContainer",
+           children: [null !== Ex && (0, ax.jsx)("img", {
+             className: "ThumbnailDeleteConfirmImage",
+             src: Ex,
+             alt: Hx
+           }), (0, ax.jsx)("div", {
+             className: "ThumbnailGridItemLabel",
+             children: Hx
```

#### 60. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L1585-L1629` → after: `L1009-L1023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR1009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L1009-L1023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L1009-L1023) · [Before (L1585-L1629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L1585-L1629)

```diff
-         })
-       })),
-       SI = (0, bf.memo)((function() {
-         const {
-           t: ff
-         } = (0, af.B)(), {
-           soundVolume: tf,
-           musicVolume: If,
-           clientEscMenuOptions: bf
-         } = (0, Af.m)(["soundVolume", "musicVolume", "clientEscMenuOptions"]);
-         return (0, zf.jsxs)("div", {
-           className: "SettingsMenuRightInner",
-           children: [(0, zf.jsx)(Yf.k, {
-             name: ff("settingsMenu:musicVolume"),
-             min: 0,
-             max: 1,
- ... (29 more removed lines; see GitHub link above)
+         }), (0, ax.jsx)("div", {
+           className: "ThumbnailDeleteConfirmSubtitle",
+           children: rx("thumbnail:deleteThumbnailConfirmation")
+         }), (0, ax.jsxs)("div", {
+           className: "ThumbnailDeleteConfirmButtons",
+           children: [(0, ax.jsxs)(vx.W, {
+             className: "ThumbnailDeleteConfirmButton",
+             onClick: () => Kx(!0),
+             children: [(0, ax.jsx)(Tx.c, {
+               name: "trash-can"
+             }), " ", rx("general:delete")]
+           }), (0, ax.jsx)(vx.i, {
+             className: "ThumbnailDeleteConfirmButton",
+             onClick: () => Kx(!1),
+             children: rx("general:cancel")
```

#### 61. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L1701-L1750` → after: `L1028-L1029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR1028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L1028-L1029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L1028-L1029) · [Before (L1701-L1750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L1701-L1750)

```diff
-     var vI = If(4209),
-       NI = If(2876),
-       GI = If(1990),
-       ZI = If(36);
-     async function xI() {
-       return "dailyDropReminderAsked_" + (await Pf.userContextManager.getCurrentUserContext()).whamm
-     }
- 
-     function iI(ff) {
-       return async function(ff) {
-         if (ff.remindersOn || (0, Af.d)(Af.c.get("gameState"))) return null;
-         const tf = await xI();
-         if (null !== ZI.l.getItem(tf)) return null;
-         const [If, bf] = await Promise.all([(0, PI.d)().catch((ff => (console.error("Couldn't tell whether this device can take push notifications:", ff), null))), MI()]);
-         if (null === If && !bf) return null;
-         if (null !== If && ((0, NI.e)() || (0, PI.f)())) return null;
- ... (34 more removed lines; see GitHub link above)
+     var ix = Hx(142);
+     const zx = ["thumbnail:policyFollowGuidelines"],
```

#### 62. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L1752-L1758` → after: `L1031-L1064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR1031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L1031-L1064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L1031-L1064) · [Before (L1752-L1758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L1752-L1758)

```diff
-         remindersOn: {
-           label: "dailyDrop:settingReminders",
-           reportAs: "reminders"
-         },
-         hidden: {
-           label: "dailyDrop:settingHide",
-           reportAs: "hidden"
+         "custom-game-bad-thumbnail": {
+           policyRows: ["thumbnail:rejectionBreaksUploadPolicy"],
+           example: null,
+           fix: "thumbnail:rejectionBadThumbnailFix"
+         },
+         "thumbnail-random-irrelevant-content": {
+           policyRows: ["thumbnail:policyMustReflectGame"],
+           example: "thumbnail:rejectionIrrelevantExample",
+           fix: "thumbnail:rejectionIrrelevantFix"
+         },
+         "thumbnail-copyright-content": {
+           policyRows: ["thumbnail:policyCopyrightContent"],
+           example: "thumbnail:rejectionCopyrightExample",
+           fix: "thumbnail:rejectionCopyrightFix"
+         },
+         "thumbnail-unauthorized-bloxd-branding": {
+ ... (18 more added lines; see GitHub link above)
```

#### 63. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L1764-L1765` → after: `L1070-L1072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR1070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L1070-L1072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L1070-L1072) · [Before (L1764-L1765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L1764-L1765)

```diff
-         setting: tf,
-         value: If
+         rejectedThumbnails: Ex,
+         isAcknowledging: Hx,
+         onAcknowledge: Kx
```

#### 64. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L1769-L1799` → after: `L1076-L1089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR1076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L1076-L1089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L1076-L1089) · [Before (L1769-L1799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L1769-L1799)

```diff
-       } = (0, af.B)(), Lf = (0, yI.b)(), [Ef, df] = (0, bf.useState)(null), [sf, Df] = (0, bf.useState)(!1), [uf, Xf] = (0, bf.useState)(null);
-       return (0, bf.useEffect)((() => {
-         "remindersOn" === tf && (0, PI.d)().then((ff => {
-           Lf.current && Xf((() => ff))
-         }), (ff => {
-           console.error("Couldn't tell whether this device can take push notifications:", ff)
-         }))
-       }), [tf, Lf]), (0, zf.jsx)(Yf.e, {
-         className: nf()({
-           DailyDropSettingFailed: sf
-         }),
-         label: ef(gI[tf].label),
-         checked: null !== Ef && void 0 !== Ef ? Ef : If,
-         note: sf ? ef("dailyDrop:settingFailed") : void 0,
-         onClick: ff => {
-           null === Ef && (df(ff), Df(!1), ff && null !== uf && uf().catch((ff => {
- ... (15 more removed lines; see GitHub link above)
+       } = (0, ox.J)();
+       return (0, ax.jsxs)("div", {
+         className: "ManageWarningBanner ThumbnailRejectionNotice",
+         children: [(0, ax.jsx)("div", {
+           className: "ThumbnailRejectionNoticeTitle",
+           children: rx("thumbnail:rejectedByModerators")
+         }), Ex.map((xx => (0, ax.jsx)(sx, {
+           rejected: xx
+         }, xx.thumbnail.id))), (0, ax.jsx)(vx.m, {
+           className: "ThumbnailRejectionNoticeButton",
+           onClick: Kx,
+           disabled: Hx,
+           children: Hx ? (0, ax.jsx)(fx.d, {}) : rx("thumbnail:gotIt")
+         })]
```

#### 65. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L1855` → after: `L1093-L1100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR1093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L1093-L1100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L1093-L1100) · [Before (L1855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L1855)

```diff
-     function cb() {
+     function sx(xx) {
+       var Ex;
+       let {
+         rejected: {
+           thumbnail: Hx,
+           rejection: Kx
+         }
+       } = xx;
```

#### 66. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L1858-L1889` → after: `L1103-L1140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR1103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L1103-L1140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L1103-L1140) · [Before (L1858-L1889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L1858-L1889)

```diff
-       } = (0, af.B)(), {
-         clientEscMenuOptions: tf
-       } = (0, Af.m)(["clientEscMenuOptions"]), If = (0, db.k)(Eb.i), ef = (0, bf.useRef)({
-         landscape: !1,
-         portrait: !1
-       });
-       ef.current.landscape ||= (0, ab.b)(), ef.current.portrait ||= (0, ab.e)();
-       const Lf = function(ff, tf, If) {
-         return ff ? tf ? ["portrait", "landscape"] : ["portrait"] : If ? ["landscape", "portrait"] : ["landscape"]
-       }(If, ef.current.landscape, ef.current.portrait);
-       return (0, zf.jsx)(zf.Fragment, {
-         children: Lf.map((If => {
-           const bf = function(ff) {
-               return "portrait" === ff ? "cameraFOVPortrait" : "cameraFOV"
-             }(If),
-             ef = "portrait" === If || Lf.length > 1,
- ... (16 more removed lines; see GitHub link above)
+       } = (0, ox.J)(), vx = null !== (Ex = (0, ix.b)(Nx, Kx.policyId)) && void 0 !== Ex ? Ex : Nx["custom-game-bad-thumbnail"], Bx = new Date(Kx.at).toLocaleDateString();
+       return (0, ax.jsxs)("div", {
+         className: "RejectedThumbnail",
+         children: [(0, ax.jsxs)("div", {
+           className: "RejectedThumbnailImage",
+           children: [null !== Hx.preview && (0, ax.jsx)("img", {
+             src: Hx.preview,
+             alt: Hx.name
+           }), null === Hx.preview && (0, ax.jsx)(Tx.c, {
+             name: "image-slash"
+           })]
+         }), (0, ax.jsxs)("div", {
+           className: "RejectedThumbnailDetails",
+           children: [(0, ax.jsx)("div", {
+             className: "RejectedThumbnailName",
+             children: Hx.name
+ ... (22 more added lines; see GitHub link above)
```

#### 67. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L1892-L1899` → after: `L1143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR1143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L1143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L1143) · [Before (L1892-L1899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L1892-L1899)

```diff
-     var sb = If(37271);
-     var Db = If(2364),
-       zb = If(6227),
-       ub = If(6123);
-     const Xb = new Map([
-       ["chunkHorizAddDist", "horizontal"],
-       ["chunkVertAddDist", "vertical"]
-     ]);
+     var xE = Hx(1404);
```

#### 68. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L1902` → after: `L1146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR1146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L1146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L1146) · [Before (L1902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L1902)

```diff
-       return Xb.has(ff) ? kf.gameBridge.lookup("RJ", null) : null
+       return null !== xx.preview ? xx.preview : xx.approved ? `${xE.clientSideServerUrls.s3Url}/${(0,nx.i)(xx.id)}` : null
```

#### 69. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L1906-L1912` → after: `L1150-L1154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR1150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L1150-L1154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L1150-L1154) · [Before (L1906-L1912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L1906-L1912)

```diff
-       if (!(0, Lb.D)(Af.c.get("clientEscMenuOptions")[ff])) return Af.c.get("clientEscMenuOptions")[ff];
-       const tf = ob(ff);
-       return null !== tf ? tf[Xb.get(ff)] : ZI.l.getItem(ff)
-     }
- 
-     function wb(ff, tf, If) {
-       return null !== If && ff >= tf && If > ff
+       return null !== xx.pendingKey ? {
+         pendingKey: xx.pendingKey
+       } : {
+         thumbnailId: xx.id
+       }
```

#### 70. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L1916-L1932` → after: `L1158-L1170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR1158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L1158-L1170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L1158-L1170) · [Before (L1916-L1932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L1916-L1932)

```diff
-       let tf, If = null;
-       const bf = {
-         own(bf) {
-           const ef = function(ff, tf) {
-             if ((0, Lb.D)(ZI.l.getItem(ff))) return null;
-             const If = "vertical" === Xb.get(ff) ? 1 : 0;
-             return (0, Db.d)((0, zb.g)()[If], tf[If], (0, HI.c)(tf)[If])
-           }(ff, bf);
-           return void 0 !== tf && ef === tf || (If = ef), If
-         },
-         toSave(ff, If, ef) {
-           const Lf = bf.own(ef);
-           return tf = wb(ff, If, Lf) ? Lf : ff, tf
-         }
-       };
-       return bf
- ... (1 more removed lines; see GitHub link above)
+       var Ex, Hx;
+       let {
+         schematicData: Bx,
+         updateSchematicData: cx,
+         publishFormEnabled: px,
+         onClose: hx
+       } = xx;
+       const {
+         t: Zx
+       } = (0, ox.J)(), {
+         userContext: jx,
+         isUserContextUpdating: Yx
+       } = (0, Fx.c)(), Sx = (0, Dx.b)(), [dx, Gx] = (0, Kx.useState)([]), [Rx, tx] = (0, Kx.useState)([]), [Ax, bx] = (0, Kx.useState)(!0), [Qx, nx] = (0, Kx.useState)(!1), [qx, gx] = (0, Kx.useState)(null !== (Ex = Bx.customThumbnailId) && void 0 !== Ex ? Ex : null), [Vx, Ix] =  … [truncated]
```

#### 71. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L1934-L1937` → after: `L1172-L1204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR1172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L1172-L1204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L1172-L1204) · [Before (L1934-L1937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L1934-L1937)

```diff
-     function Jb(ff, tf, If) {
-       return bf => {
-         const ef = tf.own(If);
-         return wb(bf, ff, ef) ? `\u2066${`${ef}\xa0\u2192\xa0${bf}`}\u2069` : String(bf)
+       function ex(xx, Ex) {
+         Mx.current && (clearTimeout(Mx.current), Mx.current = null), Ix(xx), null !== xx && Ex && (Mx.current = setTimeout((() => {
+           Ix(null), Mx.current = null
+         }), 5e3))
+       }(0, Kx.useEffect)((() => () => {
+         clearTimeout(kx.current), clearTimeout(Mx.current)
+       }), []);
+       const mx = (0, Kx.useCallback)((() => {
+         bx(!0), wx.d.getOwnedThumbnails(jx).then((xx => {
+           const Ex = [],
+             Hx = [];
+           for (const Kx of xx.thumbnails) Kx.rejection ? Ex.push({
+             thumbnail: Kx,
+             rejection: Kx.rejection
+           }) : Hx.push(Kx);
+           Ex.sort(((xx, Ex) => Ex.rejection.at - xx.rejection.at)), Hx.sort(((xx, Ex) => {
+ ... (17 more added lines; see GitHub link above)
```

#### 72. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L1941-L1954` → after: `L1207-L1224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR1207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L1207-L1224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L1207-L1224) · [Before (L1941-L1954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L1941-L1954)

```diff
-     function rb(ff, tf) {
-       let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : tf;
-       if ("useTouchControls" === ff) return void(0, ub.b)(tf);
-       ff in Af.c.get("clientEscMenuOptions") && Af.c.setClientEscMenuOptions({
-         [ff]: tf
-       });
-       const bf = ob(ff);
-       null !== bf && kf.gameBridge.send("setChunkAddDistance", {
-         ...bf,
-         [Xb.get(ff)]: tf
-       }), ZI.l.setItem(ff, If)
-     }
-     var Tb = If(6233),
-       Ob = If(37282);
+       function ix() {
+         yx.current = Date.now(), kx.current = null;
+         const xx = Ux.current;
+         Ux.current = null, ex({
+           text: Zx("thumbnail:settingThumbnail"),
+           type: "info"
+         }, !1), wx.d.setSchematicThumbnail(jx, Bx.schematicId, xx).then((() => {
+           Sx.current && (ex({
+             text: Zx("thumbnail:thumbnailUpdated"),
+             type: "success"
+           }, !0), lx.current = xx, cx("customThumbnailId", xx), cx("customThumbnailBlurhash", void 0), cx("customThumbnailVariants", void 0))
+         })).catch((xx => {
+           Sx.current && (ex({
+             text: xx.errorMessageForUser ? Zx(xx.errorMessageForUser, xx.errorMessageTranslationParams) : Zx("thumbnail:failedToSetThumbnail"),
+             type: "error"
+           }, !0), gx(lx.current))
+ ... (2 more added lines; see GitHub link above)
```

#### 73. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L1956-L1984` → after: `L1226-L1387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR1226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L1226-L1387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L1226-L1387) · [Before (L1956-L1984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L1956-L1984)

```diff
-     function kb() {
-       var ff;
-       const {
-         t: tf
-       } = (0, af.B)(), {
-         clientEscMenuOptions: If
-       } = (0, Af.m)(["clientEscMenuOptions"]), [ef, Lf] = (0, bf.useState)(!1), [nf, Ef] = (0, bf.useState)(!1), df = () => {
-         Lf((0, Ob.t)()), Ef((0, Tb.e)("pixelScale"))
-       };
-       (0, bf.useEffect)((() => (df(), (0, Ob.z)(df))), []), (0, jI.e)("appManagerUpdated|clientEscMenuOptions", df);
-       const sf = If.pixelSmoothing && (nf || ef) ? (0, zf.jsx)(Kb, {
-         on: !nf
-       }) : null;
-       return (0, zf.jsx)(Yf.k, {
-         name: tf("settingsMenu:pixelScale"),
-         min: 1,
- ... (13 more removed lines; see GitHub link above)
+       function zx(xx) {
+         gx(xx), Ux.current = xx;
+         const Ex = Date.now() - yx.current;
+         Ex >= 1e3 ? ix() : (ex({
+           text: Zx("thumbnail:settingThumbnail"),
+           type: "info"
+         }, !1), kx.current || (kx.current = setTimeout((() => {
+           ix()
+         }), 1e3 - Ex)))
+       }
+       return (0, Kx.useEffect)((() => {
+         !1 === Yx && mx()
+       }), [Yx, mx]), (0, ax.jsxs)("div", {
+         className: "BloxdForm ThumbnailSection",
+         children: [(0, ax.jsxs)("div", {
+           className: "SectionTitle",
+ ... (146 more added lines; see GitHub link above)
```

#### 74. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L1990` → after: `L1397-L1400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR1397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L1397-L1400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L1397-L1400) · [Before (L1990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L1990)

```diff
-         on: tf
+         schematicData: Ex,
+         setTexturePack: Hx,
+         initializeTexturePack: rx,
+         publishFormEnabled: vx
```

#### 75. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L1994-L2004` → after: `L1404-L1451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR1404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L1404-L1451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L1404-L1451) · [Before (L1994-L2004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L1994-L2004)

```diff
-       } = (0, af.B)();
-       return (0, zf.jsx)(sf.db, {
-         ariaLabel: If("settingsMenu:pixelScaleAutoLabel"),
-         active: tf,
-         pressed: tf,
-         onClick: () => {
-           tf ? (0, Tb.g)("pixelScale") : ((0, Tb.b)("pixelScale"), Af.c.setClientEscMenuOptions({
-             pixelScale: (0, Of.getDeviceDefaultPixelScale)()
-           })), (0, Ob.e)()
-         },
-         children: If("settingsMenu:pixelScaleAuto")
+       } = (0, ox.J)(), [fx, cx] = (0, Kx.useState)(null), [Tx, px] = (0, Kx.useState)(null), [hx, Zx] = (0, Kx.useState)(!1), jx = (0, Dx.b)(), Yx = vx && !hx, Sx = Ex.customTexturePackKey;
+ 
+       function dx(xx) {
+         var Ex;
+         cx(xx.metaData.id), px(null !== (Ex = xx.metaData.fromFolderName) && void 0 !== Ex ? Ex : null), (xx.metaData.id !== rE.l.CUSTOM || xx.metaData.fromFolderName) && Hx(xx)
+       }
+       return (0, Kx.useEffect)((() => {
+         Sx && (Zx(!0), (0, vE.d)(Sx).then((xx => {
+           var Ex;
+           jx.current && (xx ? (cx(xx.metaData.id), px(null !== (Ex = xx.metaData.fromFolderName) && void 0 !== Ex ? Ex : null), rx(xx)) : console.error(`No texture pack at ${Sx}`))
+         })).catch((xx => {
+           console.error("Error fetching texture pack: ", xx)
+         })).finally((() => {
+           Zx(!1)
+         })))
+       }), [Sx, rx, jx]), (0, ax.jsxs)("div", {
+ ... (32 more added lines; see GitHub link above)
```

#### 76. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L2007-L2009` → after: `L1454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR1454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L1454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L1454) · [Before (L2007-L2009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L2007-L2009)

```diff
-     var lb = If(37300),
-       Bb = If(37307),
-       Qb = If(37314);
+     var cE = Hx(7420);
```

#### 77. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L2012` → after: `L1457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR1457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L1457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L1457) · [Before (L2012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L2012)

```diff
-       var tf, ef, Lf;
+       var Ex;
```

#### 78. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L2014-L2017` → after: `L1459-L1461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR1459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L1459-L1461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L1459-L1461) · [Before (L2014-L2017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L2014-L2017)

```diff
-         minChunkAddDist: Ef,
-         getValue: df,
-         onChange: sf,
-         setApplySettingsCallback: Df
+         gameCategory: Hx,
+         setGameCategory: Kx,
+         disabled: rx
```

#### 79. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L2019-L2082` → after: `L1463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR1463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L1463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L1463) · [Before (L2019-L2082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L2019-L2082)

```diff
-       const {
-         t: uf
-       } = (0, af.B)(), {
-         clientEscMenuOptions: Xf
-       } = (0, Af.m)(["clientEscMenuOptions", "showDistantNametags"]), of = (0, bf.useRef)(Xf.antiAliasing), Cf = (0, bf.useRef)(Xf.useWebGpu), [wf, Uf] = (0, bf.useState)(null), [Jf, Tf] = (0, bf.useState)(!1), [kf, Kf] = (0, bf.useState)((() => (0, eb.g)(Of.featureFlags.settings … [truncated]
-       (0, bf.useEffect)((() => {
-         let ff = !1;
-         return (0, Of.hasUsableWebGpuAdapter)().then((async tf => {
-           const If = !tf && await (0, Qb.f)();
-           ff || (Uf(tf || If), Tf(If))
-         })), (0, eb.n)(Of.featureFlags.settings.canUseShaderPacks) && (0, bb.e)().then((async tf => {
-           const bf = null !== tf && await async function(ff) {
-             const [{
-               isShaderPackActive: tf
-             }, {
-               loadPageShaderPackCompiler: bf
- ... (48 more removed lines; see GitHub link above)
+       const Bx = null !== (Ex = (0, Zx.ib)(Hx)) && void 0 !== Ex ? Ex : "other";
```

#### 80. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L2084-L2160` → after: `L1465-L1475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR1465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L1465-L1475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L1465-L1475) · [Before (L2084-L2160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L2084-L2160)

```diff
-         className: "SettingsMenuRightInner",
-         children: [(0, zf.jsx)(Yf.k, {
-           name: uf("settingsMenu:horizontalChunkLoadDistance"),
-           min: Ef[0],
-           max: xf,
-           selectableMax: Wf,
-           cappedNote: gf,
-           cappedNoteOnPush: !0,
-           formatLabel: Jb(Wf, Ff, Ef),
-           step: 1,
-           initValue: pf,
-           onChange: ff => {
-             !0 === df("showFog") && ff < df("fogChunkDistance") && sf("fogChunkDistance", ff), sf("chunkHorizAddDist", ff, Ff.toSave(ff, Wf, Ef)), nb.f.Os("updatedChunkLoadDist")
-           },
-           circleInfoText: uf("settingsMenu:chunkLoadDistanceInfo")
-         }), (0, zf.jsx)(Yf.k, {
- ... (61 more removed lines; see GitHub link above)
+         className: "GameCategoryPicker",
+         children: [(0, ax.jsx)(Sx.f, {
+           label: "worldBuilder:gameCategoryGroup",
+           className: "GameCategoryGroup",
+           disabled: rx,
+           children: (0, ax.jsx)(dx.d, {
+             options: Zx._.map((xx => ({
+               value: xx,
+               label: Zx.Z[xx]
+             }))),
+             value: Bx,
```

#### 81. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L2162-L2224` → after: `L1477-L1495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR1477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L1477-L1495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L1477-L1495) · [Before (L2162-L2224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L2162-L2224)

```diff
-               Af.c.setClientEscMenuOptions({
-                 fogChunkDistance: ff
-               }), nb.f.Os("fogChunkDistanceChanged", ff)
-             },
-             circleInfoText: uf("settingsMenu:fogChunkDistanceInfo"),
-             disabled: Gf || !1 === df("showFog"),
-             className: nf()({
-               SettingBoxWarning: ft
-             })
-           }), ft && (0, zf.jsx)("div", {
-             className: "SettingBox SettingsBoxWarning",
-             children: uf("settingsMenu:fogChunkDistanceInfo")
-           })]
-         }), (0, zf.jsx)(cb, {}), (0, zf.jsx)(Yf.e, {
-           label: uf("settingsMenu:disableViewBobbing"),
-           checked: Xf.disableBobbing,
- ... (47 more removed lines; see GitHub link above)
+               xx.value !== Bx && Kx(Zx.U[xx.value][0])
+             }
+           })
+         }), (0, ax.jsx)(Sx.f, {
+           label: "worldBuilder:gameCategory",
+           className: "GameCategory",
+           disabled: rx,
+           children: (0, ax.jsx)(ux.b, {
+             level: 2,
+             surface: "panel",
+             className: "GameCategoryOptions",
+             children: Zx.U[Bx].map((xx => (0, ax.jsx)(vx.ab, {
+               active: xx === Hx,
+               onClick: () => {
+                 Kx(xx)
+               },
+ ... (3 more added lines; see GitHub link above)
```

#### 82. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L2228-L2265` → after: `L1499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR1499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L1499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L1499) · [Before (L2228-L2265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L2228-L2265)

```diff
-     var Ab = If(11375),
-       Sb = If(37323),
-       Vb = If(11387),
-       jb = If(11476),
-       Rb = If(37330);
-     const Pb = {
-         color: 16777215,
-         name: "white"
-       },
-       yb = {
-         color: 0,
-         name: "black"
-       },
-       mb = [Pb, {
-         color: 5046092,
-         name: "green"
- ... (22 more removed lines; see GitHub link above)
+     var pE = Hx(7335);
```

#### 83. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L2269-L2270` → after: `L1503-L1504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR1503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L1503-L1504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L1503-L1504) · [Before (L2269-L2270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L2269-L2270)

```diff
-         settings: tf,
-         onChange: If
+         editor: Ex,
+         onClose: Hx
```

#### 84. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L2274-L2320` → after: `L1508-L1513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR1508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L1508-L1513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L1508-L1513) · [Before (L2274-L2320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L2274-L2320)

```diff
-       } = (0, af.B)(), ef = (ff, bf) => {
-         If((0, Rb.s)(tf, ff, bf))
-       }, Lf = function(ff, If) {
-         let bf = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : vb;
-         const {
-           min: Lf,
-           max: nf,
-           step: Ef
-         } = Rb.e[ff];
-         return (0, zf.jsx)(Yf.k, {
-           name: If,
-           min: Lf,
-           max: nf,
-           step: Ef,
-           initValue: tf[ff],
-           format: bf,
- ... (31 more removed lines; see GitHub link above)
+       } = (0, ox.J)(), {
+         schematicData: rx,
+         updateSchematicData: vx,
+         publishFormEnabled: fx,
+         formEnabled: cx
+       } = Ex;
```

#### 85. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L2322-L2347` → after: `L1515-L1566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR1515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L1515-L1566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L1515-L1566) · [Before (L2322-L2347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L2322-L2347)

```diff
-         children: [(0, zf.jsx)(Yf.i, {
-           label: bf("crosshairSettings:style"),
-           options: [{
-             value: "classic",
-             label: bf("crosshairSettings:styleClassic")
-           }, {
-             value: "shapes",
-             label: bf("crosshairSettings:styleShapes")
-           }],
-           value: tf.style,
-           onChange: ff => {
-             ef("style", ff)
-           }
-         }), nf(bf("crosshairSettings:color"), "color", mb), Lf("opacity", bf("crosshairSettings:opacity"), Nb), !sf && Lf("size", bf("crosshairSettings:size"), Nb), sf && (0, zf.jsxs)("div", {
-           className: "SettingBoxGroup",
-           children: [df("lines", bf("crosshairSettings:lines")), tf.lines && Lf("lineLength", bf("crosshairSettings:lineLength")), tf.lines && Lf("lineThickness", bf("crosshairSettings:lineThickness")), tf.lines && Lf("gap", bf("crosshairSettings:gap")), tf.lines && df("tStyle",  … [truncated]
- ... (10 more removed lines; see GitHub link above)
+         children: [(0, ax.jsxs)(Rx, {
+           icon: "pen-to-square",
+           title: Kx("worldBuilder:basicsSection"),
+           disabled: !cx,
+           children: [(0, ax.jsx)(tx, {
+             label: Kx("general:name"),
+             caption: Kx("worldBuilder:schematicNameTagsHint"),
+             children: (0, ax.jsx)(Bx.b, {
+               className: "SchematicPageName",
+               defaultValue: rx.name,
+               onValueChange: xx => vx("name", xx),
+               placeholderText: Kx("worldBuilder:schematicNamePlaceholder"),
+               maxLength: px.gb
+             })
+           }), (0, ax.jsx)(tx, {
+             label: Kx("general:description"),
+ ... (36 more added lines; see GitHub link above)
```

#### 86. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L2368-L2390` → after: `L1571-L1609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR1571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L1571-L1609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L1571-L1609) · [Before (L2368-L2390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L2368-L2390)

```diff
-       return {
-         ...(() => {
-           switch (ff) {
-             case "sky":
-               return {
-                 backgroundImage: "linear-gradient(#3d8fe0 0%, #8cc8f5 45%, #d6eefc 58%, #6fae4a 58.01%, #4f8a33 100%)", backgroundSize: "100vw 100vh", backgroundRepeat: "no-repeat"
-               };
-             case "grass":
-               return pb(xb);
-             case "stone":
-               return pb(ib);
-             case "sand":
-               return pb(Mb);
-             case "snow":
-               return pb(Wb);
-             case "night":
- ... (7 more removed lines; see GitHub link above)
+       let {
+         editor: Ex
+       } = xx;
+       const {
+         t: Hx
+       } = (0, ox.J)(), {
+         schematicData: Kx,
+         formEnabled: rx,
+         hasUnsavedChanges: Bx,
+         publishSuspendedUntil: px
+       } = Ex, hx = (0, Ix.h)(), Px = !0 === Kx.gamePublished ? px : null, Zx = rx && Bx && null === Px;
+       return (0, ax.jsxs)("footer", {
+         className: "SchematicPageFooter",
+         children: [null !== Px && (0, ax.jsx)("div", {
+           className: "SchematicPageFooterNotice",
+           children: hx(Px)
+ ... (23 more added lines; see GitHub link above)
```

#### 87. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L2394-L2399` → after: `L1613-L1654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR1613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L1613-L1654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L1613-L1654) · [Before (L2394-L2399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L2394-L2399)

```diff
-       return Object.freeze({
-         ...Rb.g,
-         style: "shapes",
-         outline: 1,
-         lines: !1,
-         ...ff
+       let {
+         schematic: Ex,
+         onSchematicUpdate: Hx,
+         onClose: rx,
+         inSourceWorld: Bx,
+         presetGameCategory: fx
+       } = xx;
+       const {
+         t: cx
+       } = (0, ox.J)();
+ 
+       function Tx() {
+         null === rx || void 0 === rx || rx()
+       }
+       const px = (0, cE.e)(Ex, {
+         onNavigateAway: Tx,
+ ... (26 more added lines; see GitHub link above)
```

#### 88. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L2474-L2479` → after: `L1660-L1664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR1660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L1660-L1664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L1660-L1664) · [Before (L2474-L2479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L2474-L2479)

```diff
-         label: tf,
-         selected: If,
-         onClick: bf,
-         className: ef,
-         style: Lf,
-         children: Ef
+         schematic: Ex,
+         onSchematicUpdate: Hx,
+         onClose: Kx,
+         inSourceWorld: vx,
+         presetGameCategory: Bx
```

#### 89. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L2481-L2489` → after: `L1666-L1672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR1666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L1666-L1672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L1666-L1672) · [Before (L2481-L2489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L2481-L2489)

```diff
-       return (0, zf.jsx)("button", {
-         type: "button",
-         role: "radio",
-         "aria-checked": If,
-         title: tf,
-         "aria-label": tf,
-         "data-pad-focusable": !0,
-         className: nf()("CrosshairBackdropSwatch", ef, {
-           Selected: If
+       rx.NotificationProvider.showCustomPopup({
+         body: xx => (0, ax.jsx)(ZE, {
+           schematic: Ex,
+           onSchematicUpdate: Hx,
+           onClose: xx,
+           inSourceWorld: vx,
+           presetGameCategory: Bx
```

#### 90. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L2491-L2493` → after: `L1674-L1676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR1674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L1674-L1676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L1674-L1676) · [Before (L2491-L2493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L2491-L2493)

```diff
-         style: Lf,
-         onClick: bf,
-         children: Ef
+         middleScreenPopupClassName: "SchematicPopup",
+         onClose: Kx,
+         unlockPointerKey: "schematicPagePopup"
```

#### 91. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L2499-L2501` → after: `L1697-L1699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR1697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L1697-L1699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L1697-L1699) · [Before (L2499-L2501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L2499-L2501)

```diff
-         backdrop: tf,
-         onChange: If,
-         game: bf
+         editor: Ex,
+         className: Hx,
+         publishRefusal: Kx = null
```

#### 92. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L2505` → after: `L1703-L1708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR1703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L1703-L1708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L1703-L1708) · [Before (L2505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L2505)

```diff
-       } = (0, af.B)();
+       } = (0, vx.J)(), {
+         schematicData: Zx,
+         formEnabled: jx,
+         publishFormEnabled: Yx,
+         publishSuspendedUntil: Sx
+       } = Ex, dx = !jx || !Yx, Gx = (0, px.h)();
```

#### 93. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L2507-L2516` → after: `L1710-L1729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR1710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L1710-L1729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L1710-L1729) · [Before (L2507-L2516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L2507-L2516)

```diff
-         className: "CrosshairBackdrops",
-         role: "radiogroup",
-         "aria-label": ef("crosshairSettings:background"),
-         children: [bf && (0, zf.jsx)(be, {
-           label: ef("crosshairSettings:bg_game"),
-           selected: bf.selected,
-           onClick: bf.onSelect,
-           className: "CrosshairGameSwatch",
-           children: (0, zf.jsx)(Ef.b, {
-             name: "cube"
+         className: rx()("PublishButtonContainer", Hx),
+         children: [Ex.canEditSourceWorld && (0, hx.jsxs)(ox.f, {
+           onClick: Ex.editSourceWorld,
+           disabled: !jx,
+           children: [(0, hx.jsx)(Bx.c, {
+             name: "edit"
+           }), " ", Px("worldBuilder:editSourceWorld")]
+         }), !Zx.gamePublished && (0, hx.jsx)(fx.g, {
+           tooltipInner: (0, hx.jsx)("div", {
+             className: "PublishButtonTooltip",
+             children: null !== Kx && void 0 !== Kx ? Kx : Px("worldBuilder:publishAsGameDescription")
+           }),
+           children: (0, hx.jsxs)(ox.m, {
+             onClick: () => Ex.saveSchematic(!0),
+             disabled: dx || null !== Kx || null !== Sx,
+             children: [(0, hx.jsx)(Bx.c, {
+ ... (4 more added lines; see GitHub link above)
```

#### 94. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L2518-L2554` → after: `L1731-L1735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR1731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L1731-L1735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L1731-L1735) · [Before (L2518-L2554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L2518-L2554)

```diff
-         }), qb.map((ff => (0, zf.jsx)(be, {
-           label: ef(`crosshairSettings:bg_${ff}`),
-           selected: !(null !== bf && void 0 !== bf && bf.selected) && ff === tf,
-           style: Fb(ff),
-           onClick: () => {
-             If(ff)
-           }
-         }, ff)))]
-       })
-     }
- 
-     function Le(ff) {
-       let {
-         settings: tf,
-         touch: If,
-         backdrop: bf,
- ... (21 more removed lines; see GitHub link above)
+         }), !0 === Zx.gamePublished && (0, hx.jsxs)(hx.Fragment, {
+           children: [(0, hx.jsx)(fx.g, {
+             tooltipInner: (0, hx.jsx)("div", {
+               className: "PublishButtonTooltip",
+               children: Px("worldBuilder:unpublishAsGameDescription")
```

#### 95. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L2556-L2578` → after: `L1737-L1760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR1737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L1737-L1760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L1737-L1760) · [Before (L2556-L2578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L2556-L2578)

```diff
-             onClick: () => {
-               ef(function(ff, tf) {
-                 return {
-                   ...tf.settings,
-                   growOnClick: ff.growOnClick,
-                   forGuns: ff.forGuns
-                 }
-               }(tf, ff))
-             },
-             children: [(0, zf.jsx)("div", {
-               className: "CrosshairPresetStage",
-               style: Fb(bf),
-               children: (0, zf.jsx)(Ie.e, {
-                 settings: ff.settings,
-                 touch: If,
-                 inPreview: !0
- ... (7 more removed lines; see GitHub link above)
+             children: (0, hx.jsxs)(ox.W, {
+               onClick: Ex.unpublishSchematic,
+               disabled: dx,
+               children: [(0, hx.jsx)(Bx.c, {
+                 name: "rocket-launch"
+               }), " ", Px("worldBuilder:unpublishAsGame"), " ", (0, hx.jsx)(Bx.c, {
+                 name: "info-circle"
+               })]
+             })
+           }), (0, hx.jsxs)(ox.f, {
+             onClick: Ex.playGame,
+             disabled: dx,
+             children: [(0, hx.jsx)(Bx.c, {
+               name: "joystick"
+             }), " ", Px("general:playGame")]
+           })]
+ ... (8 more added lines; see GitHub link above)
```

#### 96. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L2581-L2620` → after: `L1763-L1776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR1763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L1763-L1776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L1763-L1776) · [Before (L2581-L2620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L2581-L2620)

```diff
-     var ne = If(2052);
- 
-     function Ee(ff, tf) {
-       const [If, ef] = (0, bf.useState)(!1), Lf = () => {
-         ef(!1)
-       }, [nf, Ef] = (0, bf.useState)(!1), af = (0, bf.useRef)({
-         growOnClick: ff.growOnClick,
-         forGuns: ff.forGuns
-       });
-       (0, bf.useEffect)((() => {
-         const tf = af.current;
-         af.current = {
-           growOnClick: ff.growOnClick,
-           forGuns: ff.forGuns
-         }, (ff.growOnClick && !tf.growOnClick || ff.forGuns && !tf.forGuns) && Ef(!0)
-       }), [ff.growOnClick, ff.forGuns]), (0, bf.useEffect)((() => {
- ... (24 more removed lines; see GitHub link above)
+   },
+   7273: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       c: () => hx
+     });
+     var Kx = Hx(1311),
+       rx = Hx.n(Kx),
+       vx = Hx(1700),
+       Bx = Hx(1781),
+       ox = Hx(4761),
+       fx = Hx(799),
+       cx = Hx(4718),
+       Tx = Hx(6012),
+       px = Hx(1482);
```

#### 97. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L2624-L2629` → after: `L1780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR1780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L1780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L1780) · [Before (L2624-L2629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L2624-L2629)

```diff
-         settings: tf,
-         touch: If,
-         backdrop: bf,
-         className: ef,
-         children: Lf,
-         label: Ef
+         game: Ex
```

#### 98. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L2631` → after: `L1782-L1785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR1782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L1782-L1785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L1782-L1785) · [Before (L2631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L2631)

```diff
-       const af = Ee(tf, ".CrosshairStageControls");
+       const Hx = (0, fx.is99NightsCrazyGamesBundle)() ? "large" : "small",
+         Kx = (0, cx.g)(Ex, Hx),
+         hx = (0, ox.g)(Kx),
+         Px = void 0 !== hx.blurhash;
```

#### 99. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L2633-L2644` → after: `L1787-L1801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR1787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L1787-L1801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L1787-L1801) · [Before (L2633-L2644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L2633-L2644)

```diff
-         className: nf()("CrosshairStage", ef),
-         style: Fb(bf),
-         ...af.handlers,
-         children: [(0, zf.jsx)("div", {
-           className: "CrosshairStageHold",
-           role: "img",
-           "aria-label": Ef,
-           children: (0, zf.jsx)(Ie.e, {
-             settings: tf,
-             touch: If,
-             inPreview: !0,
-             ...af.view
+         className: "SchematicImageContainer",
+         children: [hx.isLoading && !Px && (0, px.jsx)(Bx.d, {
+           loaderType: "Secondary"
+         }), !hx.failed && (null !== hx.src || Px) && (0, px.jsx)("div", {
+           className: rx()("SchematicImage", Tx.f, {
+             SchematicImageFadeIn: hx.fadeIn && !Px
+           }),
+           style: (0, Tx.d)(hx),
+           children: (0, px.jsx)(Tx.b, {
+             image: hx
+           })
+         }), hx.failed && (0, px.jsx)("div", {
+           className: "SchematicImageError",
+           children: (0, px.jsx)(vx.c, {
+             name: "face-dizzy"
```

#### 100. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L2646` → after: `L1803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR1803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L1803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L1803) · [Before (L2646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L2646)

```diff
-         }), Lf]
+         })]
```

#### 101. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L2649` → after: `L1806-L1842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR1806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L1806-L1842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L1806-L1842) · [Before (L2649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L2649)

```diff
-     const de = "crosshairFullScreen";
+   },
+   7379: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       d: () => Bx,
+       e: () => vx
+     });
+     var Kx = Hx(1404),
+       rx = Hx(1834);
+     async function vx(xx, Ex) {
+       try {
+         return await rx.d.getGame(xx, Ex, !0)
+       } catch (Hx) {
+         if ((0, rx.h)(Hx)) throw Hx;
+         return console.error("Failed to get game, asking again", Hx), await rx.d.getGame(xx, Ex, !0)
+       }
+     }
+ ... (21 more added lines; see GitHub link above)
```

#### 102. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L2651-L2660` → after: `L1844-L1845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR1844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L1844-L1845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L1844-L1845) · [Before (L2651-L2660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L2651-L2660)

```diff
-     function ce(ff) {
-       let {
-         settings: tf,
-         touch: If,
-         backdrop: Lf,
-         onBackdrop: df,
-         inGame: Df,
-         onChange: uf,
-         onClose: Xf
-       } = ff;
+     function ox() {
+       let xx = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
```

#### 103. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L2662-L2671` → after: `L1847-L1856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR1847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L1847-L1856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L1847-L1856) · [Before (L2662-L2671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L2662-L2671)

```diff
-         t: of
-       } = (0, af.B)(), Cf = (0, bf.useRef)(null);
-       (0, Zb.r)("popup", Cf, Xf),
-       function(ff) {
-         const tf = (0, bf.useRef)(ff);
-         tf.current = ff, (0, bf.useEffect)((() => {
-           window.history.pushState({
-             ...window.history.state,
-             [de]: !0
-           }, "");
+         userContext: Ex
+       } = (0, Bx.c)(), [Hx, vx] = (0, Kx.useState)((() => ({
+         loading: xx && Ex.isLoggedIn(),
+         eligibility: null
+       })));
+       if ((0, Kx.useEffect)((() => {
+           if (!xx || !Ex.isLoggedIn()) return void vx({
+             loading: !1,
+             eligibility: null
+           });
```

#### 104. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L2673-L2678` → after: `L1858-L1869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR1858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L1858-L1869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L1858-L1869) · [Before (L2673-L2678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L2673-L2678)

```diff
-           const If = () => {
-             ff = !0, tf.current()
-           };
-           return window.addEventListener("popstate", If), () => {
-             var tf;
-             window.removeEventListener("popstate", If), !ff && null !== (tf = window.history.state) && void 0 !== tf && tf[de] && window.history.back()
+           return rx.d.getCreatorEligibility(Ex).then((xx => {
+             Hx || vx({
+               loading: !1,
+               eligibility: xx
+             })
+           })).catch((xx => {
+             console.warn("Failed to load creator eligibility", xx), Hx || vx({
+               loading: !1,
+               eligibility: null
+             })
+           })), () => {
+             Hx = !0
```

#### 105. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L2680-L2700` → after: `L1871-L1881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR1871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L1871-L1881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L1871-L1881) · [Before (L2680-L2700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L2680-L2700)

```diff
-         }), [])
-       }(Xf);
-       const wf = (0, bf.useRef)(Xf);
-       wf.current = Xf, (0, bf.useEffect)((() => {
-         function ff(ff) {
-           "Escape" === ff.key && (ff.stopPropagation(), wf.current())
-         }
-         return window.addEventListener("keydown", ff, !0), () => {
-           window.removeEventListener("keydown", ff, !0)
-         }
-       }), []);
-       const Uf = Ee(tf, ".CrosshairFullScreenPanel"),
-         [Jf, rf] = (0, bf.useState)(!0),
-         Tf = Jf && Df;
-       (0, bf.useEffect)((() => {
-         if (Tf) return Af.c.set({
- ... (5 more removed lines; see GitHub link above)
+         }), [Ex, xx]), null === Hx.eligibility) return Hx;
+       const ox = Date.now(),
+         {
+           thumbnailUploadWait: fx,
+           publishSuspendedUntil: cx
+         } = Hx.eligibility;
+       return {
+         loading: Hx.loading,
+         eligibility: {
+           thumbnailUploadWait: null !== fx && fx.until > ox ? fx : null,
+           publishSuspendedUntil: null !== cx && cx > ox ? cx : null
```

#### 106. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L2702-L2759` → after: `L1883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR1883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L1883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L1883) · [Before (L2702-L2759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L2702-L2759)

```diff
-       }), [Tf]);
-       const [Of, kf] = (0, bf.useState)(!0);
-       return (0, ef.createPortal)((0, zf.jsxs)("div", {
-         ref: Cf,
-         className: "CrosshairFullScreen",
-         style: Tf ? void 0 : Fb(Lf),
-         ...Uf.handlers,
-         children: [(0, zf.jsx)(Ie.e, {
-           settings: tf,
-           touch: If,
-           inEditor: !0,
-           ...Uf.view
-         }), (0, zf.jsxs)("div", {
-           className: nf()("CrosshairFullScreenPanel", {
-             Collapsed: !Of
-           }),
- ... (42 more removed lines; see GitHub link above)
+       }
```

#### 107. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L2764-L2768` → after: `L1886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR1886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L1886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L1886) · [Before (L2764-L2768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L2764-L2768)

```diff
-     function ze(ff) {
-       let {
-         settings: tf,
-         onChange: If
-       } = ff;
+     function fx() {
```

#### 108. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L2770-L2818` → after: `L1888-L1895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR1888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L1888-L1895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L1888-L1895) · [Before (L2770-L2818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L2770-L2818)

```diff
-         t: ef
-       } = (0, af.B)(), Lf = (0, De.i)(tf), [df, Df] = (0, se.g)(), [uf, Xf] = (0, bf.useState)(!1), of = (0, bf.useRef)(null), [Cf, wf] = (0, se.g)(), [Uf, Jf] = (0, bf.useState)(!1);
-       return (0, zf.jsxs)("div", {
-         className: "SettingBox CrosshairShare",
-         children: [(0, zf.jsxs)("div", {
-           className: "CrosshairShareRow",
-           children: [(0, zf.jsxs)(sf.db, {
-             className: nf()("CrosshairCopy", {
-               ActiveSecondaryButton: df
-             }),
-             onClick: () => {
-               (0, se.e)(Lf, {
-                 useShareSheet: !1,
-                 onOutcome: ff => {
-                   Xf("failed" === ff), "copied" === ff && Df()
-                 }
- ... (33 more removed lines; see GitHub link above)
+         t: xx,
+         selectedLanguage: Ex
+       } = (0, vx.J)();
+       return (Hx, Kx) => xx(Hx, {
+         date: (0, vx.g)(Ex.code, Hx, Kx, {
+           dateStyle: "medium",
+           timeStyle: "short"
+         })
```

#### 109. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L2824-L2827` → after: `L1899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR1899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L1899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L1899) · [Before (L2824-L2827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L2824-L2827)

```diff
-     function oe(ff) {
-       let {
-         showing: tf
-       } = ff;
+     function cx() {
```

#### 110. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L2829-L2871` → after: `L1901-L1910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR1901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L1901-L1910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L1901-L1910) · [Before (L2829-L2871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L2829-L2871)

```diff
-         t: If
-       } = (0, af.B)(), {
-         isTouchScreen: ef,
-         gameState: Lf,
-         clientEscMenuOptions: nf
-       } = (0, Af.m)(["isTouchScreen", "gameState", "clientEscMenuOptions"]), df = (0, ue.l)(), [Df, uf] = (0, bf.useState)(Xe), Xf = ff => {
-         Xe = ff, uf(ff)
-       }, [of, Cf] = (0, bf.useState)(!1);
-       return (0, bf.useEffect)((() => {
-         tf || Cf(!1)
-       }), [tf]), (0, zf.jsxs)("div", {
-         className: "SettingsMenuRightInner CrosshairCategory",
-         children: [(0, zf.jsx)("div", {
-           className: "CrosshairPreviewSticky",
-           children: (0, zf.jsx)(ae, {
-             className: "CrosshairPreviewStage",
- ... (27 more removed lines; see GitHub link above)
+         t: xx,
+         selectedLanguage: Ex
+       } = (0, vx.J)();
+       return Hx => {
+         const Kx = "worldBuilder:publishSuspended";
+         return xx(Kx, {
+           date: (0, vx.g)(Ex.code, Kx, Hx, {
+             dateStyle: "medium",
+             timeStyle: "short",
+             timeZone: "UTC"
```

#### 111. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L2873-L2892` → after: `L1912-L1959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR1912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L1912-L1959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L1912-L1959) · [Before (L2873-L2892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L2873-L2892)

```diff
-         }), (0, zf.jsx)(ze, {
-           settings: df,
-           onChange: ue.e
-         }), ef && (0, zf.jsx)(Vb.c, {
-           note: (0, Sb.h)(ef, nf.touchActionButtons) ? If("crosshairSettings:touchNote") : void 0
-         }), (0, zf.jsx)(Gb, {
-           settings: df,
-           onChange: ue.e
-         }), of && (0, zf.jsx)(ce, {
-           settings: df,
-           touch: ef,
-           backdrop: Df,
-           onBackdrop: Xf,
-           inGame: "inGame" === Lf,
-           onChange: ue.e,
-           onClose: () => {
- ... (4 more removed lines; see GitHub link above)
+         })
+       }
+     }
+   },
+   7420: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       e: () => Gx
+     });
+     var Kx = Hx(76),
+       rx = Hx(136),
+       vx = Hx(742),
+       Bx = Hx(727),
+       ox = Hx(3728),
+       fx = Hx(1873),
+       cx = Hx(25),
+       Tx = Hx(2437),
+ ... (32 more added lines; see GitHub link above)
```

#### 112. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L2894-L2903` → after: `L1961-L1969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR1961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L1961-L1969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L1961-L1969) · [Before (L2894-L2903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L2894-L2903)

```diff
-     var Ce = If(11382),
-       we = If(1716),
-       Ue = If(7167),
-       Je = If(37348),
-       re = If(5946),
-       Te = If(2375),
-       Oe = If(37352),
-       ke = If(11505),
-       Ke = If(1081);
-     const le = (0, bf.memo)((function() {
+ 
+     function Gx(xx) {
+       var Ex, Hx;
+       let {
+         onNavigateAway: Gx,
+         inSourceWorld: ux = !1,
+         canManage: ax = !0,
+         presetGameCategory: Rx = null
+       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
```

#### 113. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L2905-L2921` → after: `L1971-L1985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR1971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L1971-L1985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L1971-L1985) · [Before (L2905-L2921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L2905-L2921)

```diff
-         clientEscMenuOptions: ff
-       } = (0, Af.m)(["clientEscMenuOptions"]), {
-         recording: tf,
-         clipping: If,
-         hasClipBuffer: ef
-       } = (0, KI.i)("replayRecorder"), Lf = (0, KI.g)("connectedGame", (ff => ff.replay)), Ef = (0, re.o)(), af = !1 === (0, rf.j)("canRecordReplays"), df = !(0, Oe.h)();
-       (0, bf.useEffect)((() => {
-         kf.gameBridge.send("setRecorderPrefs", {
-           clipping: ff.enableClipping,
-           clipSeconds: ff.clipDurationSeconds
-         })
-       }), [ff.enableClipping, ff.clipDurationSeconds]);
-       const Df = Ef || Lf,
-         uf = !Df && !af && !df,
-         Xf = tf || uf,
-         of = uf,
- ... (1 more removed lines; see GitHub link above)
+         userContext: tx
+       } = (0, jx.c)(), Ax = (0, Yx.useNavigatePreserveSearch)(), [bx, Qx] = (0, Kx.useState)({
+         ...xx,
+         gameCategory: null !== Rx && void 0 !== Rx ? Rx : xx.gameCategory
+       }), [nx, wx] = (0, Kx.useState)("Enter"), [Dx, Fx] = (0, Kx.useState)(void 0), [Xx, qx] = (0, Kx.useState)(!1), gx = (0, Kx.useRef)(dx(xx, xx.gamePublished)), Vx = (0, Kx.useRef)(void 0), Ix = "Enter" === nx, lx = null !== (Ex = null === (Hx = (0, Sx.c)(ax).eligibility) ||  … [truncated]
+ 
+       function kx(xx, Ex) {
+         Qx((Hx => ({
+           ...Hx,
+           [xx]: Ex
+         })))
+       }
+       const Mx = (0, Kx.useCallback)((xx => {
+         Vx.current = xx, Fx(xx)
+       }), []);
```

#### 114. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L2924` → after: `L1988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR1988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L1988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L1988) · [Before (L2924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L2924)

```diff
-         Xf && kf.gameBridge.send("toggleRecording", null)
+         return (0, fx.r)((0, vx.t)(bx.schematicId), bx)
```

#### 115. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L2926-L2927` → after: `L1990-L2146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR1990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L1990-L2146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L1990-L2146) · [Before (L2926-L2927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L2926-L2927)

```diff
-       return (0, zf.jsxs)("div", {
-         className: "SettingsMenuRightInner ReplayViewerCategory",
+ 
+       function ex(xx, Ex) {
+         wx("Loading");
+         const Hx = dx(bx, xx),
+           Kx = Dx !== Vx.current ? Dx : void 0;
+         px.d.updateSchematic(tx, Hx, Kx, Ex).then((Ex => {
+           let {
+             customTexturePackKey: Kx
+           } = Ex;
+           wx("Success"), kx("customTexturePackKey", Kx), gx.current = Hx, Vx.current = void 0, Fx(void 0), !xx || bx.gamePublished || Gx || Zx.l.showGamePublished(bx.name, Jx()), setTimeout((() => {
+             kx("gamePublished", xx), wx("Enter")
+           }), 1e3)
+         })).catch((xx => {
+           if (xx instanceof Bx.c && xx.errorMessageForUser === ox.J && void 0 === Ex) return wx("Enter"), void qx(!0);
+           var Hx;
+           (console.error("Failed to save schematic:", xx), wx("Error"), xx instanceof Bx.c && xx.errorMessageForUser) && Px.NotificationProvider.showAlertPopup({
+ ... (141 more added lines; see GitHub link above)
```

#### 116. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L2929-L2963` → after: `L2148-L2153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR2148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L2148-L2153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L2148-L2153) · [Before (L2929-L2963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L2929-L2963)

```diff
-           className: "SettingBox",
-           children: [(0, zf.jsx)("div", {
-             className: "ReplayViewerCategoryRecordingRow",
-             children: tf ? (0, zf.jsxs)(zf.Fragment, {
-               children: [(0, zf.jsxs)(sf.V, {
-                 className: "ReplayViewerCategoryButton",
-                 onClick: wf,
-                 disabled: !Xf,
-                 children: [(0, zf.jsx)("span", {
-                   children: "Stop Recording"
-                 }), (0, zf.jsx)(Te.b, {
-                   noaAction: "recordGame"
-                 })]
-               }), (0, zf.jsx)(Je.b, {
-                 className: "ReplayViewerCategoryRecordingIndicator"
-               })]
- ... (19 more removed lines; see GitHub link above)
+           className: "CustomTextureWarning",
+           children: [Gx("settingsMenu:customTextureWarning"), ".", (0, jx.jsx)("br", {}), Gx("settingsMenu:viewDocumentation"), ":", " ", (0, jx.jsx)("a", {
+             href: "https://github.com/Bloxdy/texturePacks",
+             target: "_blank",
+             rel: "noreferrer",
+             children: "github.com/Bloxdy/texturePacks"
```

#### 117. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L2966-L2977` → after: `L2162-L2170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR2162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L2162-L2170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L2162-L2170) · [Before (L2966-L2977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L2966-L2977)

```diff
-           className: "SettingBoxGroup",
-           children: [(0, zf.jsx)(Yf.e, {
-             label: "Enable clipping",
-             checked: ff.enableClipping,
-             disabled: !of,
-             onClick: function(ff) {
-               of && Af.c.setClientEscMenuOptions({
-                 enableClipping: ff
-               })
-             },
-             className: nf()({
-               SettingBoxDisabled: !of
+           ...wx({
+             className: vx()("CustomTextureFolderUpload", {
+               ActiveDrag: Fx,
+               Disabled: Yx
+             })
+           }),
+           children: [(0, jx.jsx)("input", {
+             ...Dx({
+               webkitdirectory: "true"
```

#### 118. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L2979-L2987` → after: `L2172-L2179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR2172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L2172-L2179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L2172-L2179) · [Before (L2979-L2987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L2979-L2987)

```diff
-           }), (0, zf.jsx)(Yf.k, {
-             name: "Clip duration (seconds)",
-             min: Ke.l,
-             max: Ke.i,
-             step: Ke.c,
-             initValue: ff.clipDurationSeconds,
-             onChange: function(ff) {
-               Af.c.setClientEscMenuOptions({
-                 clipDurationSeconds: ff
+           }), ux && (0, jx.jsx)("div", {
+             className: "CustomTextureFolderUploadLoading",
+             children: (0, jx.jsx)(ox.d, {})
+           }), !ux && !Fx && Ex && (0, jx.jsxs)(jx.Fragment, {
+             children: [(0, jx.jsx)("div", {
+               className: "CustomTextureFolderUploadIcon Active",
+               children: (0, jx.jsx)(px.c, {
+                 name: "folder-image"
```

#### 119. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L2989-L3004` → after: `L2181-L2183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR2181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L2181-L2183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L2181-L2183) · [Before (L2989-L3004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L2989-L3004)

```diff
-             },
-             circleInfoText: "Longer clip durations use more memory and may affect performance.",
-             disabled: !of || !ff.enableClipping
-           })]
-         }), (0, zf.jsxs)("div", {
-           className: "SettingBox",
-           children: [(0, zf.jsxs)(sf.i, {
-             className: "ReplayViewerCategoryButton",
-             onClick: function() {
-               Cf && kf.gameBridge.send("saveClip", null)
-             },
-             disabled: !Cf,
-             children: [(0, zf.jsx)("span", {
-               children: "Record clip"
-             }), (0, zf.jsx)(Te.b, {
-               noaAction: "recordClip"
+             }), (0, jx.jsx)("div", {
+               className: "CustomTextureFolderUploadInstructions Active",
+               children: Ex
```

#### 120. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L3006-L3019` → after: `L2185-L2189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR2185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L2185-L2189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L2185-L2189) · [Before (L3006-L3019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L3006-L3019)

```diff
-           }), ff.enableClipping && !ef && of && !tf && (0, zf.jsx)("div", {
-             className: "ReplayViewerCategoryHint",
-             children: "Clip buffer is filling \u2014 play for a moment, then save."
-           }), tf && (0, zf.jsx)("div", {
-             className: "ReplayViewerCategoryHint",
-             children: "Clipping pauses while a full recording is active."
-           })]
-         }), (0, zf.jsxs)("div", {
-           className: "SettingBox",
-           children: [(0, zf.jsxs)(sf.i, {
-             className: "ReplayViewerCategoryButton",
-             onClick: function() {
-               (0, re.l)(!0), Af.c.set({
-                 openEverythingMenuName: null
+           }), !ux && (Fx || !Ex) && (0, jx.jsxs)(jx.Fragment, {
+             children: [(0, jx.jsx)("div", {
+               className: "CustomTextureFolderUploadIcon",
+               children: (0, jx.jsx)(px.c, {
+                 name: "up-from-bracket"
```

#### 121. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L3021-L3026` → after: `L2191-L2193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR2191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L2191-L2193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L2191-L2193) · [Before (L3021-L3026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L3021-L3026)

```diff
-             },
-             disabled: Ef,
-             children: [(0, zf.jsx)("span", {
-               children: "Open Replay Mode"
-             }), (0, zf.jsx)(Te.b, {
-               noaAction: "replayViewerOpen"
+             }), (0, jx.jsx)("div", {
+               className: "CustomTextureFolderUploadInstructions",
+               children: Gx((0, Zx.i)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
```

#### 122. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L3028-L3043` → after: `L2195-L2200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR2195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L2195-L2200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L2195-L2200) · [Before (L3028-L3043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L3028-L3043)

```diff
-           }), Ef && (0, zf.jsx)("div", {
-             className: "ReplayViewerCategoryHint",
-             children: "Replay Mode is already open."
-           })]
-         }), (0, zf.jsxs)("div", {
-           className: "SettingBox",
-           children: [(0, zf.jsx)("div", {
-             className: "ReplayViewerCategoryTutorialTitle",
-             children: "How to use Replay Mode"
-           }), (0, zf.jsx)("iframe", {
-             className: "ReplayViewerCategoryTutorial",
-             src: "https://www.youtube.com/embed/-FsT0rNSuYA?playsinline=1&rel=0",
-             title: "How to use Replay Mode",
-             allow: "accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share",
-             allowFullScreen: !0,
-             loading: "lazy"
+           }), !ux && (0, jx.jsx)(Zx.e, {
+             disabled: Yx,
+             openFolderPicker: Xx,
+             onFiles: xx => {
+               nx(xx)
+             }
```

#### 123. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L3047-L3048` → after: `L2204-L2216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR2204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L2204-L2216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L2204-L2216) · [Before (L3047-L3048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L3047-L3048)

```diff
-     }));
-     var Be = If(4625);
+     }
+   },
+   7402: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       e: () => Tx,
+       i: () => cx
+     });
+     var Kx = Hx(76),
+       rx = Hx(1772),
+       vx = Hx(1391),
+       Bx = Hx(113),
+       ox = Hx(5569),
+       fx = Hx(1482);
```

#### 124. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L3051-L3055` → after: `L2219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR2219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L2219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L2219) · [Before (L3051-L3055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L3051-L3055)

```diff
-       return Promise.all([If.e(104), If.e(171), If.e(169), If.e(165)]).then((() => If(42426))).then((ff => ({
-         default: ff.ShaderPackCategory
-       })), (ff => (console.error("Failed to load the shader pack settings", ff), {
-         default: Ye
-       })))
+       return !(0, Bx.isMobile)()
```

#### 125. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L3058` → after: `L2222-L2227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR2222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L2222-L2227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L2222-L2227) · [Before (L3058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L3058)

```diff
-     function Ye() {
+     function Tx(xx) {
+       let {
+         disabled: Ex,
+         openFolderPicker: Hx,
+         onFiles: Bx
+       } = xx;
```

#### 126. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L3061-L3064` → after: `L2230-L2253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR2230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L2230-L2253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L2230-L2253) · [Before (L3061-L3064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L3061-L3064)

```diff
-       } = (0, af.B)();
-       return (0, zf.jsx)("div", {
-         className: "SettingsMenuRightInner",
-         children: ff("shaderPack:tabLoadFailed")
+       } = (0, vx.J)(), px = (0, Kx.useRef)(null);
+       return (0, fx.jsxs)("div", {
+         className: "PackPickButtons",
+         "data-pad-mouse-only": !0,
+         children: [(0, fx.jsx)("input", {
+           ref: px,
+           type: "file",
+           accept: ".zip,application/zip",
+           hidden: !0,
+           onChange: function(xx) {
+             const Ex = Array.from(xx.target.files);
+             xx.target.value = "", Bx(Ex)
+           }
+         }), cx() && (0, fx.jsx)(rx.f, {
+           disabled: Ex,
+           onClick: Hx,
+ ... (8 more added lines; see GitHub link above)
```

#### 127. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L3067-L3133` → after: `L2256-L2273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR2256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L2256-L2273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L2256-L2273) · [Before (L3067-L3133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L3067-L3133)

```diff
-     var Ae = If(1708),
-       Se = If(861);
-     const Ve = /party\s*voice/i;
-     let je = !1;
- 
-     function Re(ff) {
-       return Object.keys(ff).some((ff => ff.startsWith("__reactFiber$")))
-     }
-     const Pe = ".MenuSideBarBody, .MenuSideBarSection";
- 
-     function ye(ff) {
-       var tf;
-       return (null !== (tf = ff.textContent) && void 0 !== tf ? tf : "").replace(/\s+/g, " ").trim()
-     }
- 
-     function me(ff) {
- ... (51 more removed lines; see GitHub link above)
+   },
+   7387: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       c: () => jx,
+       g: () => Yx
+     });
+     var Kx = Hx(5616),
+       rx = Hx(2801),
+       vx = Hx(76),
+       Bx = Hx(1311),
+       ox = Hx.n(Bx),
+       fx = Hx(1475),
+       cx = Hx(1781),
+       Tx = Hx(5607),
+       px = Hx(1662),
+       hx = Hx(7393),
+ ... (2 more added lines; see GitHub link above)
```

#### 128. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L3179-L3180` → after: `L2277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR2277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L2277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L2277) · [Before (L3179-L3180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L3179-L3180)

```diff
-       return (new TextEncoder).encode(null !== (tf = JSON.stringify(ff)) && void 0 !== tf ? tf : "").length
-     }
+       const [, Ex] = (0, vx.useReducer)((xx => xx + 1), 0);
```

#### 129. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L3182-L3196` → after: `L2279-L2301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR2279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L2279-L2301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L2279-L2301) · [Before (L3182-L3196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L3182-L3196)

```diff
-     function dL(ff) {
-       let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function() {
-           var ff, tf;
-           const If = null !== (ff = null === (tf = Pf.userContextManager.peekCurrentUserContext()) || void 0 === tf ? void 0 : tf.getMetricsCookies()) && void 0 !== ff ? ff : null;
-           return nL - (null === If ? 4096 : aL(If) + 512)
-         }(),
-         If = ff;
-       for (const bf of EL) {
-         if (aL(If) <= tf) break;
-         const ff = {
-           ...If.context
-         };
-         delete ff[bf], If = {
-           ...If,
-           context: ff
+       function Hx(xx) {
+         Tx.d.setFromJson(xx, "player");
+         const Hx = Tx.d.saveTexturePack(),
+           Kx = Tx.d.toJson();
+         Hx.then((xx => {
+           xx && (0, Px.c)(Kx)
+         })), Ex()
+       }
+       async function Bx(xx) {
+         if (Tx.d.getId() !== xx.metaData.id) {
+           if (Tx.d.getId() === rx.l.CUSTOM && Tx.d.getFromFolderName()) {
+             const xx = px.NotificationProvider.showPromptPopup({
+               title: "settingsMenu:loseChangesTitle",
+               subtitle: "settingsMenu:loseChangesSubtitle",
+               confirmText: "general:continue",
+               destructive: !0,
+ ... (7 more added lines; see GitHub link above)
```

#### 130. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L3199-L15011` → after: `L2304-L2324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR2304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L2304-L2324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L2304-L2324) · [Before (L3199-L15011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L3199-L15011)

```diff
-       return If
-     }
-     var cL = If(736),
-       sL = If(429),
-       DL = If(1805),
-       zL = If(2078),
-       uL = If(5371),
-       XL = If(2256),
-       oL = If(1628),
-       CL = If(1204);
-     async function wL(ff, tf) {
-       let If;
-       const bf = new Promise((ff => {
-         If = setTimeout((() => {
-           ff(!1)
-         }), tf)
- ... (11797 more removed lines; see GitHub link above)
+       const ox = Kx.c,
+         fx = [ox, ...Object.values(rx.l).filter((xx => xx !== ox))];
+       return (0, Zx.jsx)(Zx.Fragment, {
+         children: (0, Zx.jsxs)("div", {
+           className: "TexturePackCategory SettingsMenuRightInner",
+           children: [(0, Zx.jsx)("div", {
+             className: "TexturePackList",
+             children: fx.map((xx => (0, Zx.jsx)(Yx, {
+               id: xx,
+               isSelected: xx === Tx.d.getId(),
+               setSelected: Bx
+             }, xx)))
+           }), Tx.d.getId() === rx.l.CUSTOM && (0, Zx.jsx)(hx.b, {
+             folderName: null !== (xx = Tx.d.getFromFolderName()) && void 0 !== xx ? xx : null,
+             onTexturePackUpdated: function(xx) {
+               Hx(xx)
+ ... (5 more added lines; see GitHub link above)
```

#### 131. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L15015-L15039` → after: `L2328-L2369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR2328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L2328-L2369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L2328-L2369) · [Before (L15015-L15039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L15015-L15039)

```diff
-       return ff.split(",").map(Number)
-     }
- 
-     function wf(ff, tf) {
-       const If = null === tf ? void 0 : Cf(tf);
-       return Object.fromEntries(Lf.map(((tf, bf) => {
-         var ef;
-         const Lf = ff[tf],
-           nf = null !== (ef = null === Lf || void 0 === Lf ? void 0 : Lf.amount) && void 0 !== ef ? ef : 0,
-           Ef = null === Lf || void 0 === Lf ? void 0 : Lf.inventoryAmount;
-         return [tf, If && void 0 !== Ef ? Math.max(0, nf + If[bf] - Ef) : nf]
-       })))
-     }
- 
-     function Uf(ff, tf) {
-       const If = Cf(tf);
- ... (9 more removed lines; see GitHub link above)
+       let {
+         id: Ex,
+         isSelected: Hx,
+         setSelected: Bx,
+         disabled: Tx = !1
+       } = xx;
+       const [px, hx] = (0, vx.useState)(!0), [Px, jx] = (0, vx.useState)(""), [Yx, Sx] = (0, vx.useState)(""), [dx, Gx] = (0, vx.useState)(""), ux = (0, vx.useRef)({});
+       return (0, vx.useEffect)((() => {
+         (0, Kx.m)(Ex).then((xx => {
+           var Ex;
+           xx && (ux.current = xx, hx(!1), jx(ux.current.metaData.name), Sx(ux.current.metaData.author), Gx(null !== (Ex = ux.current.metaData.previewImage) && void 0 !== Ex ? Ex : ""))
+         })).catch((xx => {
+           console.warn(`Failed to fetch texture pack ${Ex}`, xx)
+         }))
+       }), [Ex]), (0, Zx.jsxs)(fx.b, {
+         level: 3,
+ ... (26 more added lines; see GitHub link above)
```

#### 132. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L15045` → after: `L2372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR2372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L2372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L2372) · [Before (L15045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L15045)

```diff
-   37229: (ff, tf, If) => {
+   7398: (xx, Ex, Hx) => {
```

#### 133. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L15048-L15050` → after: `L2375-L2376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR2375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L2375-L2376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L2375-L2376) · [Before (L15048-L15050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L15048-L15050)

```diff
-       f: () => df,
-       h: () => of,
-       j: () => Xf
+       d: () => Bx,
+       h: () => vx
```

#### 134. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L15052-L15062` → after: `L2378-L2379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR2378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L2378-L2379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L2378-L2379) · [Before (L15052-L15062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L15052-L15062)

```diff
-     var bf = If(723),
-       ef = If(1447),
-       Lf = If(1387),
-       nf = If(1303),
-       Ef = If(2134);
-     const af = {
-       offline: "homePage:onboardingNameNoAccount",
-       outdated: "general:updatedReloading",
-       busy: "homePage:changeNameTooFast",
-       server: "homePage:changeNameFailed"
-     };
+     var Kx = Hx(5312);
+     const rx = [xx => xx.strict ? "strict" : "nonStrict", xx => xx.program];
```

#### 135. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L15064-L15065` → after: `L2381-L2385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR2381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L2381-L2385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L2381-L2385) · [Before (L15064-L15065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L15064-L15065)

```diff
-     function df(ff) {
-       return af[ff]
+     function vx(xx, Ex) {
+       let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+       const Kx = {};
+       for (const rx in Hx) Kx[rx] = `\0${rx}\0`;
+       return xx(Ex, Kx).replace(/\0(\w+)\0/g, ((xx, Ex) => Hx[Ex]))
```

#### 136. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L15069` → after: `L2389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR2389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L2389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L2389) · [Before (L15069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L15069)

```diff
-       return (0, Ef.b)(ff) ? "outdated" : ff instanceof bf.d ? 429 === ff.httpCode ? "busy" : "server" : "offline"
+       return null === xx.file ? null : xx.line > 0 ? `${xx.file}:${xx.line}` : xx.file
```

#### 137. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L15072-L15078` → after: `L2392-L2396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR2392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L2392-L2396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L2392-L2396) · [Before (L15072-L15078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L15072-L15078)

```diff
-     function Df(ff, tf, If) {
-       return (0, nf.postJsonWithMetricsCookiesAndJsonResponse)(`${Lf.clientSideServerUrls.indexUrl}${tf}`, If, {
-         retries: 3
-       }, ff.getMetricsCookies()).catch((ff => (console.error("Bad response from the server when trying to change name:", tf, ff), {
-         outcome: "failed",
-         failure: sf(ff)
-       })))
+     function ox(xx) {
+       const Ex = new Map(xx.map((xx => [fx(xx).join("."), xx])));
+       if (0 === Ex.size) return [];
+       const Hx = Tx([...Ex.values()]);
+       return 0 === Hx[0].length ? [] : Hx
```

#### 138. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L15082` → after: `L2400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR2400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L2400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L2400) · [Before (L15082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L15082)

```diff
-       return "outcome" in ff && "failed" === ff.outcome
+       return rx.map((Ex => Ex(xx)))
```

#### 139. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L15086-L15088` → after: `L2405-L2413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR2405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L2405-L2413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L2405-L2413) · [Before (L15086-L15088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L15086-L15088)

```diff
-       return console.error("Error when trying to get with new name from DB", ff), {
-         outcome: "refused",
-         message: ff
+       const Ex = rx.map((Ex => new Set(xx.map(Ex)))),
+         Hx = Ex.reduce(((xx, Ex) => xx * Ex.size), 1),
+         Kx = Ex.every(((xx, Ex) => 1 === xx.size || xx.size === cx[Ex]));
+       if (Hx === xx.length && Kx) return [rx.filter(((xx, Hx) => 1 === Ex[Hx].size)).map((Ex => Ex(xx[0])))];
+       let vx = null;
+       for (let Bx = 0; Bx < rx.length; Bx++) {
+         if (1 === Ex[Bx].size) continue;
+         const Hx = px(xx, rx[Bx]).flatMap(Tx);
+         (null === vx || Hx.length < vx.length) && (vx = Hx)
```

#### 140. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L15090-L15107` → after: `L2415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR2415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L2415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L2415) · [Before (L15090-L15107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L15090-L15107)

```diff
-     }
-     async function Xf(ff) {
-       const tf = await Df(ff, "/index/name/random", {});
-       return zf(tf) ? tf : "err" in tf ? uf(tf.err) : (ff.setPlayerName(tf.name), {
-         outcome: "changed",
-         name: tf.name
-       })
-     }
-     async function of(ff, tf) {
-       const If = await Df(ff, "/index/name/update", {
-         name: tf
-       });
-       return zf(If) ? If : "err" in If ? uf(If.err) : If.nameExists ? {
-         outcome: "taken"
-       } : (ff.setPlayerName(tf), {
-         outcome: "changed",
- ... (2 more removed lines; see GitHub link above)
+       return vx
```

#### 141. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L15111-L15119` → after: `L2419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR2419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L2419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L2419) · [Before (L15111-L15119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L15111-L15119)

```diff
-       let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
-       const bf = 1 === tf ? 1 : 10 ** (tf - 1),
-         Lf = String(bf + Math.floor(If() * (10 ** tf - bf)));
-       return `${ff.slice(0,ef.h-tf)}${Lf}`
-     }
-     const wf = [1, 2, 3, 4];
-     async function Uf(ff, tf) {
-       const If = await of(ff, tf);
-       if ("taken" !== If.outcome) return If;
+       const Hx = new Map;
```

#### 142. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L15121-L15148` → after: `L2421-L2423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR2421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L2421-L2423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L2421-L2423) · [Before (L15121-L15148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L15121-L15148)

```diff
-         const If = Cf(tf, bf),
-           ef = await of(ff, If);
-         if ("taken" !== ef.outcome) return ef
-       }
-       return {
-         outcome: "taken"
-       }
-     }
-   },
-   37307: (ff, tf, If) => {
-     If.d(tf, {
-       d: () => Ef,
-       f: () => Lf,
-       h: () => nf
-     });
-     var bf = If(37274);
- ... (12 more removed lines; see GitHub link above)
+         var Kx;
+         const xx = Ex(rx);
+         Hx.set(xx, [...null !== (Kx = Hx.get(xx)) && void 0 !== Kx ? Kx : [], rx])
```

#### 143. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L15150-L15178` → after: `L2425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR2425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L2425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L2425) · [Before (L15150-L15178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L15150-L15178)

```diff
-     }
- 
-     function Ef(ff) {
-       const [tf, If] = (0, bf.c)(ff);
-       return null === ef ? [tf, If] : [Math.max(ff[0], Math.min(tf, ef.horizontal)), Math.max(ff[1], Math.min(If, ef.vertical))]
-     }
-   },
-   37300: (ff, tf, If) => {
-     If.d(tf, {
-       b: () => Ef,
-       f: () => af
-     });
-     var bf = If(22);
-     const ef = 24,
-       Lf = "farNametags",
-       nf = 1e5;
- ... (13 more removed lines; see GitHub link above)
+       return [...Hx.values()]
```

#### 144. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L15181` → after: `L2428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR2428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L2428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L2428) · [Before (L15181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L15181)

```diff
-   7192: (ff, tf, If) => {
+   7411: (xx, Ex, Hx) => {
```

#### 145. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L15193-L15196` → after: `L2440-L2443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR2440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L2440-L2443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L2440-L2443) · [Before (L15193-L15196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L15193-L15196)

```diff
-         textureOverrides: null !== (tf = ff.textureOverrides) && void 0 !== tf ? tf : {},
-         modelOverrides: null !== (If = ff.modelOverrides) && void 0 !== If ? If : {},
-         skyBoxes: null !== (bf = ff.skyBoxes) && void 0 !== bf ? bf : {},
-         customCss: null !== (ef = ff.customCss) && void 0 !== ef ? ef : {
+         textureOverrides: null !== (Ex = xx.textureOverrides) && void 0 !== Ex ? Ex : {},
+         modelOverrides: null !== (Hx = xx.modelOverrides) && void 0 !== Hx ? Hx : {},
+         skyBoxes: null !== (Kx = xx.skyBoxes) && void 0 !== Kx ? Kx : {},
+         customCss: null !== (rx = xx.customCss) && void 0 !== rx ? rx : {
```

#### 146. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L15200` → after: `L2447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR2447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L2447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L2447) · [Before (L15200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L15200)

```diff
-         animations: null !== (Lf = ff.animations) && void 0 !== Lf ? Lf : {}
+         animations: null !== (vx = xx.animations) && void 0 !== vx ? vx : {}
```

#### 147. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L15214` → after: `L2461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR2461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L2461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L2461) · [Before (L15214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L15214)

```diff
-       i: () => bf
+       g: () => Kx
```

#### 148. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L15217` → after: `L2464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR2464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L2464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L2464) · [Before (L15217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L15217)

```diff
-   7190: (ff, tf, If) => {
+   7407: (xx, Ex, Hx) => {
```

#### 149. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L15219-L15220` → after: `L2466-L2467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR2466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L2466-L2467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L2466-L2467) · [Before (L15219-L15220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L15219-L15220)

```diff
-       b: () => nf,
-       d: () => Ef
+       c: () => Bx,
+       g: () => ox
```

#### 150. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L15222-L15223` → after: `L2469-L2470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR2469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L2469-L2470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L2469-L2470) · [Before (L15222-L15223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L15222-L15223)

```diff
-     var bf = If(2759),
-       ef = If(7192);
+     var Kx = Hx(2801),
+       rx = Hx(7411);
```

#### 151. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L15233-L15776` → after: `L2480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR2480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L2480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L2480) · [Before (L15233-L15776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L15233-L15776)

```diff
-       return !(null === Lf || !(0, ef.i)(Lf.pack, ff)) && (Lf = null, !0)
-     }
-   },
-   37314: (ff, tf, If) => {
-     If.d(tf, {
-       b: () => df,
-       f: () => Df,
-       j: () => sf
-     });
-     var bf = If(929),
-       ef = If(99),
-       Lf = If(784),
-       nf = If(1026);
-     const Ef = new Set(["mali_bifrost"]);
- 
-     function af() {
- ... (528 more removed lines; see GitHub link above)
+       return !(null === vx || !(0, rx.g)(vx.pack, xx)) && (vx = null, !0)
```

#### 152. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L15779-L15780` → after: `L2483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR2483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L2483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/137.js#L2483) · [Before (L15779-L15780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/137.js#L15779-L15780)

```diff
-   37340: () => {},
-   37485: () => {}
+   7314: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/138.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/138.js` (779 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4)

#### 1. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L2)

```diff
- export const ids = [138];
+ export const ids = [138, 267];
```

#### 2. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L4-L12` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L4-L6) · [Before (L4-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L4-L12)

```diff
-   40495: (ff, tf, If) => {
-     If.d(tf, {
-       e: () => Cf,
-       i: () => Uf,
-       j: () => uf,
-       k: () => rf,
-       o: () => zf,
-       q: () => Jf,
-       s: () => wf
+   37323: (xx, Ex, Hx) => {
+     Hx.r(Ex), Hx.d(Ex, {
+       EverythingMenu: () => LP
```

#### 3. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L14-L22` → after: `L8-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L8-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L8-L17) · [Before (L14-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L14-L22)

```diff
-     var bf = If(37375),
-       ef = If(3982),
-       Lf = If(3984),
-       nf = If(11211),
-       Ef = If(1761),
-       af = If(40070),
-       df = If(77),
-       sf = If(88),
-       Df = If(1474);
+     var Kx = Hx(76),
+       rx = Hx(89),
+       vx = Hx(1311),
+       Bx = Hx.n(vx),
+       ox = Hx(1700),
+       fx = Hx(1391),
+       cx = Hx(2633),
+       Tx = Hx(1772),
+       px = Hx(1319),
+       hx = Hx(1482);
```

#### 4. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L24-L28` → after: `L19-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L19-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L19-L20) · [Before (L24-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L24-L28)

```diff
-     function zf() {
-       var ff;
-       return (0, Ef.f)(ef.h, (0, ef.D)()), (0, Df.jsx)(Df.Fragment, {
-         children: null === (ff = (0, ef.D)()) || void 0 === ff ? void 0 : ff.content
-       })
+     function Px(xx) {
+       return !!xx.iconElement || !!xx.faIcon
```

#### 5. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L34` → after: `L25-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L25-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L25-L30) · [Before (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L34)

```diff
-         show: If
+         items: Ex,
+         link: Hx,
+         onClick: Kx,
+         selectedItemId: rx,
+         className: vx,
+         padStartsOnTab: Zx = !0
```

#### 6. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L36-L38` → after: `L32-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L32-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L32-L35) · [Before (L36-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L36-L38)

```diff
-       (0, Ef.f)(ef.h, (0, ef.D)());
-       const af = null === (tf = (0, ef.D)()) || void 0 === tf ? void 0 : tf.menu;
-       return (0, df.useEffect)((() => {
+       const {
+         t: jx
+       } = (0, fx.J)(), Yx = (0, px.k)(), Sx = [];
+       for (const Bx of Ex) {
```

#### 7. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L40-L44` → after: `L37-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L37-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L37-L102) · [Before (L40-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L40-L44)

```diff
-         If || (null === af || void 0 === af || null === (ff = af.onClose) || void 0 === ff || ff.call(af), (0, Lf.o)())
-       }), [If, af]), (0, df.useEffect)((() => If ? (0, nf.e)(Lf.w, Lf.h) : void 0), [If]), (0, Df.jsx)(bf.c, {
-         showing: If,
-         globallyUniqueKey: "clientGameMenu",
-         children: null === af || void 0 === af ? void 0 : af.content
+         const xx = Sx[Sx.length - 1];
+         var Gx;
+         if (xx && xx.title === (null !== (dx = Bx.section) && void 0 !== dx ? dx : null)) xx.items.push(Bx);
+         else Sx.push({
+           title: null !== (Gx = Bx.section) && void 0 !== Gx ? Gx : null,
+           items: [Bx]
+         })
+       }
+       const ux = Yx && Ex.every(Px);
+       return (0, hx.jsxs)("div", {
+         className: Bx()("MenuSideBarBody", vx),
+         "data-pad-tabs": "2",
+         children: [Sx.map(((xx, Ex) => {
+           var Hx;
+           return (0, hx.jsxs)("div", {
+             className: "MenuSideBarSection",
+ ... (50 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L47-L52` → after: `L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L105) · [Before (L47-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L47-L52)

```diff
-     const Xf = new Map;
- 
-     function of(ff) {
-       let tf = Xf.get(ff);
-       return tf || (tf = new af.d, Xf.set(ff, tf)), tf
-     }
+     var jx = Hx(6476);
```

#### 9. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L56` → after: `L109-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L109-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L109-L111) · [Before (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L56)

```diff
-         placement: tf = "bottom"
+         columnRef: Ex,
+         shown: Hx = !0,
+         ...rx
```

#### 10. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L58-L59` → after: `L113-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L113-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L113-L126) · [Before (L58-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L58-L59)

```diff
-       const If = (0, df.useRef)(null);
-       return (0, df.useLayoutEffect)((() => of(tf).claim(If.current)), [tf]), (0, Df.jsx)("div", {
+       const vx = (0, Kx.useRef)(null),
+         {
+           before: fx,
+           after: cx
+         } = (0, jx.h)(vx, "y");
+       return (0, Kx.useLayoutEffect)((() => {
+         const xx = vx.current,
+           Ex = xx.querySelector(".ActiveMenuSideBarBodyTab");
+         if (!Ex || 0 === xx.clientHeight) return;
+         const Hx = parseFloat(getComputedStyle(xx).scrollPaddingTop) || 0,
+           Kx = xx.getBoundingClientRect(),
+           rx = Ex.getBoundingClientRect();
+         rx.top < Kx.top + Hx ? xx.scrollTop -= Kx.top + Hx - rx.top : rx.bottom > Kx.bottom - Hx && (xx.scrollTop += rx.bottom - (Kx.bottom - Hx))
+       }), [rx.selectedItemId, Hx]), (0, hx.jsxs)("div", {
```

#### 11. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L61-L64` → after: `L128-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L128-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L128-L144) · [Before (L61-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L61-L64)

```diff
-         id: `clientGameHud-${tf}`,
-         style: {
-           display: "contents"
-         }
+         className: "MenuSideBar MenuSidebarScrollColumn",
+         children: [(0, hx.jsx)("div", {
+           ref: vx,
+           className: Bx()("MenuSideBarBody MenuSidebarScroll", {
+             MenuSidebarScrollMoreAbove: fx,
+             MenuSidebarScrollMoreBelow: cx
+           }),
+           children: (0, hx.jsx)(Zx, {
+             ...rx
+           })
+         }), cx && (0, hx.jsx)("div", {
+           className: "MenuSidebarMoreBelowCue",
+           "aria-hidden": "true",
+           children: (0, hx.jsx)(ox.c, {
+             name: "angle-down"
+           })
+ ... (1 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L67-L70` → after: `L147-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L147-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L147-L160) · [Before (L67-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L67-L70)

```diff
- 
-     function wf(ff) {
-       return (0, af.g)(of(ff))
-     }
+     var Sx = Hx(3741),
+       dx = Hx(1326),
+       Gx = Hx(6630),
+       ux = Hx(4028),
+       ax = Hx(4629),
+       Rx = Hx(113),
+       tx = Hx(2437),
+       Ax = Hx(3934),
+       bx = Hx(3940),
+       Qx = Hx(2105),
+       nx = Hx(1781),
+       wx = Hx(9104),
+       Dx = Hx(25),
+       Fx = Hx(37328);
```

#### 13. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L74-L75` → after: `L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L164) · [Before (L74-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L74-L75)

```diff
-         children: tf,
-         placement: If = "bottom"
+         setApplySettingsCallback: Ex
```

#### 14. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L77-L80` → after: `L166-L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L166-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L166-L168) · [Before (L77-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L77-L80)

```diff
-       const bf = wf(If);
-       return bf ? (0, sf.createPortal)(tf, bf) : null
-     }
-     const Jf = new af.d;
+       const {
+         clientEscMenuOptions: Hx
+       } = (0, Dx.j)(["clientEscMenuOptions"]), [rx, vx] = (0, Kx.useState)(!1), [Bx, ox] = (0, Kx.useState)(!1), [fx, cx] = (0, Kx.useState)(6400), [px, Px] = (0, Kx.useState)(3600), [Zx, jx] = (0, Kx.useState)(!1), [Yx, Sx] = (0, Kx.useState)(!1);
```

#### 15. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L82-L90` → after: `L170-L333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L170-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L170-L333) · [Before (L82-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L82-L90)

```diff
-     function rf() {
-       const ff = (0, af.g)(Jf);
-       return (0, Df.jsx)("div", {
-         className: "ClientGameTopCentre",
-         style: null === ff ? void 0 : {
-           "--top-hud-floor": `${ff}px`
-         },
-         children: (0, Df.jsx)(Cf, {
-           placement: "topCentre"
+       function dx(xx) {
+         const Ex = "screenshot" === xx ? ox : vx;
+         Ex(!0);
+         const Hx = Zx ? "normals" : Yx ? "depth" : null;
+         Fx.devTools.downloadScene(xx, {
+           width: fx,
+           height: px,
+           colouring: Hx
+         }).catch((xx => {
+           console.error("Couldn't download the scene", xx)
+         })).finally((() => {
+           Ex(!1)
+         }))
+       }
+       return (0, hx.jsxs)("div", {
+         className: "DeveloperToolsCategory",
+ ... (148 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L108-L109` → after: `L338-L349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L338-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L338-L349) · [Before (L108-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L108-L109)

```diff
-     function sf() {
-       return window.matchMedia("(max-width: 900px)").matches
+     function vE(xx, Ex) {
+       EE.NotificationProvider.showAlertPopup({
+         title: xx,
+         textOpts: Ex,
+         confirmText: "general:ok",
+         unlockPointerKey: "retiredRankRefund"
+       })
+     }
+ 
+     function BE(xx, Ex, Hx) {
+       const Kx = Ex instanceof sx.c ? Ex.errorMessageForUser : null;
+       null === Kx && console.error(`Retired rank refund: ${xx} failed:`, Ex), vE(null !== Kx && void 0 !== Kx ? Kx : Hx)
```

#### 17. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L114-L119` → after: `L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L354) · [Before (L114-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L114-L119)

```diff
-         side: tf,
-         defaultSize: If,
-         covers: ef,
-         onClose: sf,
-         className: Df,
-         children: zf
+         className: Ex
```

#### 18. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L121-L139` → after: `L356-L363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L356-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L356-L363) · [Before (L121-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L121-L139)

```diff
-       const uf = (0, bf.useRef)(null),
-         [Xf, of] = (0, bf.useState)(null),
-         [Cf, wf] = (0, bf.useState)(If);
-       Cf !== If && (wf(If), of(null));
-       const Uf = (0, bf.useRef)(null),
-         Jf = "top" === tf || "bottom" === tf,
-         rf = ff => Jf ? ff.clientY : ff.clientX,
-         Tf = () => {
-           Uf.current = null
-         };
-       return (0, Ef.jsxs)("div", {
-         ref: uf,
-         className: Lf()("ResizableSidePanel", tf && `ResizableSidePanel-${tf}`, Df, {
-           Covers: "always" === ef,
-           CoversWhenNarrow: "narrow" === ef,
-           Dragged: null !== Xf
- ... (3 more removed lines; see GitHub link above)
+       const {
+         t: Hx
+       } = (0, fx.J)(), [rx, vx] = (0, Kx.useState)(!1);
+       return (0, hx.jsx)(Tx.i, {
+         className: Ex,
+         loading: rx,
+         analyticsClick: {
+           id: "store.retired_rank_refund"
```

#### 19. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L141-L203` → after: `L365-L393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L365-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L365-L393) · [Before (L141-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L141-L203)

```diff
-         children: [zf, tf && (0, Ef.jsx)("div", {
-           className: "ResizableSidePanelHandle",
-           role: "separator",
-           "aria-orientation": Jf ? "horizontal" : "vertical",
-           onPointerDown: ff => {
-             if (0 !== ff.button) return;
-             ff.preventDefault();
-             const tf = uf.current,
-               If = Array.from(tf.parentElement.children).reduce(((ff, If) => {
-                 const bf = getComputedStyle(If);
-                 if (If === tf || "0" === bf.flexGrow) return ff;
-                 const ef = Jf ? bf.minHeight : bf.minWidth,
-                   Lf = parseFloat(ef);
-                 "auto" === ef || ef.endsWith("px") || console.warn(`ResizableSidePanel: a neighbour's minimum ${ef} isn't a length, so it may be squeezed`);
-                 const nf = Math.max(df, Lf || 0);
-                 return ff + Math.max(0, (ff => Jf ? ff.clientHeight : ff.clientWidth)(If) - nf)
- ... (47 more removed lines; see GitHub link above)
+         onClick: () => {
+           vx(!0), async function() {
+             let xx;
+             try {
+               xx = await (0, xE.j)()
+             } catch (Ex) {
+               return void BE("loading the preview", Ex, "store:rankCheckFailed")
+             }
+             if (!0 === await EE.NotificationProvider.showPromptPopup({
+                 title: "store:retiredRankRefundTitle",
+                 subtitle: (0, hx.jsx)(rE, {
+                   preview: xx
+                 }),
+                 confirmText: "store:retiredRankRefundConfirm",
+                 cancelText: "general:cancel",
+                 unlockPointerKey: "retiredRankRefundConfirm"
+ ... (13 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L205-L213` → after: `L395-L416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L395-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L395-L416) · [Before (L205-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L205-L213)

```diff
-         optOut: {
-           cancelText: "aiHelperSafetyCheck:noThanks",
-           decline: () => {
-             nf.set(!1)
-           }
-         }
-       });
-     async function af() {
-       return null !== await nf.refresh() ? nf.get() : null === nf.getPlayer() ? (console.warn("AI Helper: the safety check was asked about while no login was settled"), null) : (await Ef.ask(), nf.get())
+         children: Hx("store:retiredRankRefund")
+       })
+     }
+     var fE = Hx(960),
+       cE = Hx(4787),
+       TE = Hx(6214),
+       pE = Hx(6220);
+     var hE = Hx(6107),
+       PE = Hx(4517),
+       ZE = Hx(2513),
+       jE = Hx(4444),
+       YE = Hx(2519),
+       SE = Hx(1107),
+       dE = Hx(4428);
+     const GE = {
+       appStore: "App Store",
+ ... (6 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L215-L223` → after: `L418-L427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L418-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L418-L427) · [Before (L215-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L215-L223)

```diff
-   },
-   40696: (ff, tf, If) => {
-     If.d(tf, {
-       e: () => ef
-     });
-     var bf = If(40667);
-     class ef {
-       constructor(ff, tf) {
-         this.accept = ff, this.popup = tf, this.isAsking = !1, this.closePopup = null
+ 
+     function aE(xx, Ex) {
+       let {
+         store: Hx,
+         managementUrl: Kx
+       } = xx;
+       if (!(0, jE.j)(Hx)) return null;
+       return {
+         store: Hx,
+         url: Hx === Ex || !(0, YE.d)(Ex) ? uE(Hx, Kx) : null
```

#### 22. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L225-L251` → after: `L429-L450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L429-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L429-L450) · [Before (L225-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L225-L251)

```diff
-       async ask() {
-         if (this.isAsking) return !1;
-         this.isAsking = !0;
-         try {
-           var ff, tf;
-           const [{
-             NotificationProvider: Lf
-           }, nf] = await Promise.all([Promise.resolve().then((() => If(1641))), this.popup.notice()]), Ef = Lf.showPromptPopup({
-             title: this.popup.title,
-             subtitle: nf,
-             confirmText: this.popup.confirmText,
-             cancelText: null !== (ff = null === (tf = this.popup.optOut) || void 0 === tf ? void 0 : tf.cancelText) && void 0 !== ff ? ff : "general:cancel",
-             neutral: void 0 !== this.popup.optOut,
-             disablePressBackgroundToClose: void 0 !== this.popup.optOut,
-             middleScreenPopupContainerClassName: bf.e
-           });
- ... (11 more removed lines; see GitHub link above)
+     }
+     async function RE() {
+       try {
+         return function(xx) {
+           const Ex = new Map;
+           for (const {
+               store: Hx,
+               status: Kx,
+               autoRenewStatus: rx,
+               managementUrl: vx
+             }
+             of Object.values(xx.subscriptions)) !(0, jE.j)(Hx) || (0, jE.n)(Kx) || "willNotRenew" === rx || Ex.has(Hx) || Ex.set(Hx, uE(Hx, vx));
+           return Array.from(Ex, (xx => {
+             let [Ex, Hx] = xx;
+             return {
+               store: Ex,
+ ... (6 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L253-L254` → after: `L452-L469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L452-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L452-L469) · [Before (L253-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L253-L254)

```diff
-       close() {
-         return !!this.closePopup && (this.closePopup(), !0)
+     }
+     var tE = Hx(4451),
+       AE = Hx(142),
+       bE = Hx(2706),
+       QE = Hx(2003),
+       nE = Hx(1435),
+       wE = Hx(4219),
+       DE = Hx(4473);
+ 
+     function FE(xx, Ex, Hx) {
+       const Kx = Wx.p[(0, Wx.l)(Wx.p, Ex)],
+         rx = void 0 === Kx ? void 0 : (0, AE.b)(xx.entitlements, Kx.entitlementId);
+       return void 0 === rx || null === rx.expiresAt || (0, jE.f)(rx) <= Hx ? null : rx.willRenew && null === rx.billingIssueDetectedAt ? {
+         renews: !0,
+         at: Math.max(rx.expiresAt, Hx)
+       } : {
+ ... (2 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L257-L262` → after: `L472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L472) · [Before (L257-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L257-L262)

```diff
-   },
-   40748: (ff, tf, If) => {
-     If.d(tf, {
-       e: () => ef,
-       f: () => bf
-     });
+     var XE = Hx(4419);
```

#### 25. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L264-L266` → after: `L474-L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L474-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L474-L476) · [Before (L264-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L264-L266)

```diff
-       key: "worldCode",
-       label: "World Code",
-       codeBlock: !1
+       cancel: !1,
+       resume: !1,
+       manage: !1
```

#### 26. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L269-L275` → after: `L479-L492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L479-L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L479-L492) · [Before (L269-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L269-L275)

```diff
-     function ef(ff, tf, If) {
-       return {
-         key: ff,
-         label: `Code block at ${tf.join(", ")}`,
-         codeBlock: !0,
-         pos: tf,
-         canChangePos: If
+     function gE() {
+       (0, bE.g)({
+         titleKey: "payments:logInToManageSubscription"
+       })
+     }
+     async function VE() {
+       try {
+         var xx;
+         const {
+           offering: Ex
+         } = await (0, dE.getBillingClient)().getOfferings((0, ix.l)(Wx.g.id).placementId);
+         return null !== (xx = null === Ex || void 0 === Ex ? void 0 : Ex.packages.find(XE.isPricedPackage)) && void 0 !== xx ? xx : null
+       } catch (Ex) {
+         return console.warn("Billing: loading the rank plan's price failed:", Ex), null
```

#### 27. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L290-L291` → after: `L497-L545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L497-L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L497-L545) · [Before (L290-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L290-L291)

```diff
-       return ff.trim().toLowerCase().startsWith(ef.toLowerCase())
-     }
+       const {
+         userContext: Ex
+       } = (0, dx.c)(), {
+         superRankInfo: Hx
+       } = Ex, rx = (0, ZE.usePurchasesAllowed)(), vx = (0, Ox.Lc)(Hx), Bx = xx && rx && (vx || Ex.ranksMayChange), [ox, fx] = (0, Kx.useState)(null), [cx, Tx] = (0, Kx.useState)(!1), [px, hx] = (0, Kx.useState)(!1), [Px, Zx] = (0, Kx.useState)(null);
+       (0, Kx.useEffect)((() => {
+         if (!Bx) return;
+         let xx = !1;
+         const Hx = () => {
+           Promise.all([(0, dE.getBillingClient)().getSubscriptions(), VE()]).then((Hx => {
+             let [Kx, rx] = Hx;
+             xx || (fx({
+               for: Ex,
+               answer: Kx,
+               pkg: rx
+             }), Tx(!1))
+ ... (33 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L293-L337` → after: `L547-L548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L547-L548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L547-L548) · [Before (L293-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L293-L337)

```diff
-     function nf(ff) {
-       return ff.trim().slice(ef.length).replace(/^\.?\//, "")
-     }
-   },
-   40690: (ff, tf, If) => {
-     If.d(tf, {
-       d: () => af,
-       g: () => sf
-     });
-     var bf = If(77),
-       ef = If(28),
-       Lf = If(36);
-     let nf = null;
-     async function Ef() {
-       var ff, tf;
-       return nf ??= Promise.resolve().then((() => If(1303))).then((ff => ff.userContextManager)), null !== (ff = null === (tf = (await nf).peekCurrentUserContextOwner()) || void 0 === tf ? void 0 : tf.whamm) && void 0 !== ff ? ff : null
- ... (29 more removed lines; see GitHub link above)
+       function Yx() {
+         return !(0, ZE.sessionActsForAccount)(Ex) && (gE(), !0)
```

#### 29. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L339-L344` → after: `L550-L554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L550-L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L550-L554) · [Before (L339-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L339-L344)

```diff
-       listen() {
-         this.listening || (this.listening = !0, window.addEventListener("storage", (() => {
-           this.notify()
-         })), ef.f.subscribe("userContextUpdated", (() => {
-           this.accountChanges++, null !== this.player && (this.player = null, this.notify()), this.refresh()
-         })))
+ 
+       function Sx(xx) {
+         xx instanceof tE.c && "loginRequired" === xx.code ? gE() : Zx(function(xx) {
+           return xx instanceof tE.c && "storeUnavailable" === xx.code ? (console.warn("Billing: the store didn't take a subscription change:", xx), "store:subscriptionStoreUnavailable") : xx instanceof tE.c && "subscriptionActionUnavailable" === xx.code ? (console.warn("Billing:  … [truncated]
+         }(xx))
```

#### 30. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L346-L347` → after: `L556-L591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L556-L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L556-L591) · [Before (L346-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L346-L347)

```diff
-       notify() {
-         for (const ff of this.listeners) ff()
+       return {
+         subscription: jx,
+         loadFailed: Bx && vx && cx,
+         busy: px,
+         errorKey: Px,
+         change: async function(xx, Hx) {
+           if (null === jx || px || Yx()) return;
+           if (void 0 !== Hx && !await Hx()) return;
+           hx(!0), Zx(null);
+           const Kx = (0, dE.getBillingClient)();
+           try {
+             const Hx = await ("cancel" === xx ? Kx.cancelSubscription(jx.key) : Kx.resumeSubscription(jx.key));
+             fx({
+               for: Ex,
+               answer: Hx,
+               pkg: jx.pkg
+ ... (20 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L351-L355` → after: `L596-L601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L596-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L596-L601) · [Before (L351-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L351-L355)

```diff
-     function df(ff) {
-       return {
-         answer: ff.get(),
-         hasPlayer: null !== ff.getPlayer()
-       }
+     function yE(xx, Ex) {
+       return new Date(xx).toLocaleDateString(Ex, {
+         year: "numeric",
+         month: "short",
+         day: "numeric"
+       })
```

#### 32. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L359-L365` → after: `L605-L707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L605-L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L605-L707) · [Before (L359-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L359-L365)

```diff
-       const [tf, If] = (0, bf.useState)((() => df(ff)));
-       return (0, bf.useEffect)((() => {
-         const tf = ff.subscribe((() => {
-           If(df(ff))
-         }));
-         return ff.refresh(), tf
-       }), [ff]), tf
+       var Ex;
+       let {
+         showing: Hx,
+         className: Kx
+       } = xx;
+       const {
+         t: rx,
+         selectedLanguage: vx
+       } = (0, fx.J)(), {
+         subscription: cx,
+         loadFailed: px,
+         busy: Px,
+         errorKey: Zx,
+         change: jx,
+         openManagePage: Yx
+       } = IE(Hx);
+ ... (87 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L367-L395` → after: `L709-L747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L709-L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L709-L747) · [Before (L367-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L367-L395)

```diff
-   },
-   40705: (ff, tf, If) => {
-     If.d(tf, {
-       d: () => nf,
-       f: () => df,
-       g: () => sf,
-       h: () => af,
-       i: () => Df
-     });
-     var bf = If(77),
-       ef = If(36),
-       Lf = If(99);
-     class nf {
-       constructor(ff, tf, If) {
-         let bf = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
-         this.storageKey = ff, this.defaultValue = tf, this.parse = If, this.canChange = bf, this.value = null, this.listeners = new Set, this.get = () => {
- ... (13 more removed lines; see GitHub link above)
+     var kE = Hx(2975),
+       ME = Hx(4380),
+       JE = Hx(4355);
+ 
+     function eE(xx) {
+       const {
+         t: Ex,
+         selectedLanguage: Hx
+       } = (0, fx.J)(), {
+         userContext: rx
+       } = (0, dx.c)(), {
+         superRankInfo: vx
+       } = rx, Bx = (0, ZE.usePurchasesAllowed)(), ox = xx && ((0, Ox.Lc)(vx) || rx.ranksMayChange) && Bx, {
+         accountId: cx,
+         data: Tx
+       } = (0, JE.j)(DE.d, ox);
+ ... (23 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L400` → after: `L754-L785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L754-L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L754-L785) · [Before (L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L400)

```diff
-       return "boolean" === typeof ff ? ff : null
+       let {
+         subscribable: Ex,
+         days: Hx,
+         price: rx,
+         buying: vx,
+         onBuyDays: Bx
+       } = xx;
+       const {
+         t: ox
+       } = (0, fx.J)(), [cx, px] = (0, Kx.useState)(ZE.subscriptionsSold), Px = (0, mE.g)(Ex && cx);
+       return (0, hx.jsxs)(hx.Fragment, {
+         children: [Ex && (0, hx.jsx)("div", {
+           className: "AccountSettingsHyperRankSubscribe",
+           children: (0, hx.jsx)(LE.d, {
+             onOfferedChange: px,
+             source: "accountSettings"
+ ... (16 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L402-L404` → after: `L787-L791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L787-L791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L787-L791) · [Before (L402-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L402-L404)

```diff
-     const af = new nf("codeEditorLightMode", !1, Ef),
-       df = new nf("codeEditorAiHints", !0, Ef),
-       sf = new nf("codeEditorAiKeySafetyCheck", !0, Ef, Lf.featureFlags.isOwnTopLevelSite);
+     var WE = Hx(1475),
+       iE = Hx(37341),
+       zE = Hx(1811),
+       NE = Hx(5180),
+       CE = Hx(3986);
```

#### 36. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L407-L411` → after: `L794-L828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L794-L828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L794-L828) · [Before (L407-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L407-L411)

```diff
-       const [tf, If] = (0, bf.useState)(ff.get);
-       return (0, bf.useEffect)((() => {
-         const tf = ff.subscribe(If);
-         return If(ff.get()), tf
-       }), [ff]), [tf, ff.set]
+       let {
+         showing: Ex
+       } = xx;
+       const {
+         t: Hx
+       } = (0, fx.J)(), {
+         data: Kx,
+         failed: rx
+       } = (0, JE.j)(NE.c, Ex);
+       return 0 === (null === Kx || void 0 === Kx ? void 0 : Kx.length) || null === Kx && !rx ? null : (0, hx.jsxs)("div", {
+         className: "SettingBox AccountSettingsPaymentHistory",
+         children: [(0, hx.jsx)("div", {
+           className: "AccountSettingsLabel",
+           children: Hx("paymentHistory:title")
+         }), null === Kx && rx && (0, hx.jsx)("div", {
+           className: "AccountSettingsPaymentHistoryError",
+ ... (19 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L413-L428` → after: `L830-L849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L830-L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L830-L849) · [Before (L413-L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L413-L428)

```diff
-   },
-   40667: (ff, tf, If) => {
-     If.d(tf, {
-       e: () => bf
-     });
-     const bf = "CodeEditorPopup"
-   },
-   40709: (ff, tf, If) => {
-     If.d(tf, {
-       e: () => df,
-       f: () => af
-     });
-     var bf = If(1641),
-       ef = If(40685),
-       Lf = If(40705),
-       nf = If(40667);
+     var xH = Hx(4853),
+       EH = Hx(1432),
+       HH = Hx(1404),
+       KH = Hx(1632),
+       rH = Hx(452),
+       vH = Hx(4174);
+     const BH = {
+       appStore: {
+         name: GE.appStore,
+         ...rH.Zb.appStore
+       },
+       googlePlay: {
+         name: GE.googlePlay,
+         ...rH.Zb.googlePlay
+       },
+       discord: {
+ ... (4 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L430-L439` → after: `L851-L884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L851-L884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L851-L884) · [Before (L430-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L430-L439)

```diff
-     function Ef(ff, tf, If) {
-       ff ? If(!0) : bf.NotificationProvider.showPromptPopup({
-         title: tf,
-         confirmText: "general:yes",
-         destructive: !0,
-         cancelText: "general:no",
-         middleScreenPopupContainerClassName: nf.e
-       }).getResult().then((ff => {
-         !0 === ff && If(!1)
-       }))
+     function oH(xx) {
+       let {
+         warning: Ex,
+         subscriptions: Hx
+       } = xx;
+       const {
+         t: Kx
+       } = (0, fx.J)();
+       return null !== Hx && 0 === Hx.length ? (0, hx.jsx)(hx.Fragment, {
+         children: Kx(Ex)
+       }) : (0, hx.jsxs)("div", {
+         className: "DeleteAccountSubtitle",
+         children: [Kx(Ex), null === Hx && (0, hx.jsx)("div", {
+           className: "DeleteAccountSubtitleNote",
+           children: Kx("auth:deleteAccountSubscriptionsLoadFailed")
+         }), null !== Hx && (0, hx.jsxs)(hx.Fragment, {
+ ... (18 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L443-L445` → after: `L888-L907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L888-L907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L888-L907) · [Before (L443-L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L443-L445)

```diff
-       Ef(ff, "aiHelperSafetyCheck:offWarning", (ff => {
-         ef.j.set(ff)
-       }))
+       let {
+         deletion: Ex
+       } = xx;
+       const {
+         t: Hx,
+         selectedLanguage: Kx
+       } = (0, fx.J)(), rx = xx => null === xx ? "" : (0, fx.g)(Kx.code, Ex.message, xx, {
+         dateStyle: "medium"
+       });
+       return (0, hx.jsxs)("div", {
+         className: "DeleteAccountSubtitle",
+         children: [Hx(Ex.message, {
+           date: rx(Ex.erasesAt),
+           until: rx(Ex.keptUntil),
+           reviewDate: rx(Ex.reviewAt)
+         }), (0, hx.jsx)("div", {
+ ... (4 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L449` → after: `L912-L998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L912-L998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L912-L998) · [Before (L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L449)

```diff
-       Ef(ff, "codeEditorAiKeySafetyCheck:offWarning", Lf.g.set)
+       let {
+         showing: Ex
+       } = xx;
+       const {
+         userContext: Hx,
+         isUserContextUpdating: rx
+       } = (0, dx.c)(), {
+         t: vx
+       } = (0, fx.J)(), [Bx, ox] = (0, Kx.useState)(!1), [cx, px] = (0, Kx.useState)(null), [Px, Zx] = (0, Kx.useState)(null), jx = (0, Kx.useRef)(Ex);
+       (0, Kx.useEffect)((() => (jx.current = Ex, () => {
+         jx.current = !1
+       })), [Ex]);
+       const Yx = rx || Bx,
+         Sx = Bx || rx && (null === Px || void 0 === Px ? void 0 : Px.account) === Hx.whamm;
+       return (0, hx.jsxs)("div", {
+         className: "AccountSettingsDeleteAccountButtonContainer",
+ ... (71 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L478` → after: `L1002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R1002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L1002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L1002) · [Before (L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L478)

```diff
-       return `${ff}::${tf}`
+       return (0, gx.isDiscordClient)() ? "auth:discordActivityDeleteAccountLossWarning" : xx ? "auth:deleteAccountLossWarning" : Ex ? "auth:deleteGuestAccountLossWarning" : "auth:deleteGuestAccountWarning"
```

#### 42. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L480-L883` → after: `L1004-L1014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R1004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L1004-L1014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L1004-L1014) · [Before (L480-L883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L480-L883)

```diff
-     const df = new Set(["node_modules", ".git"]);
- 
-     function sf() {
-       return "undefined" !== typeof window && "function" === typeof window.showDirectoryPicker
-     }
- 
-     function Df() {
-       return new Promise(((ff, tf) => {
-         const If = indexedDB.open(Lf, 1);
-         If.onupgradeneeded = () => {
-           const ff = If.result;
-           ff.objectStoreNames.contains(nf) || ff.createObjectStore(nf)
-         }, If.onsuccess = () => {
-           ff(If.result)
-         }, If.onerror = () => {
-           var ff;
- ... (388 more removed lines; see GitHub link above)
+     async function hH(xx) {
+       try {
+         const {
+           accountCreatedAt: Ex
+         } = await (0, SE.i)(Lx.d.getPlayerProfile(xx, {
+           lowerCaseName: xx.getPlayerName().toLowerCase()
+         }), 5e3, "The player's profile got no answer in 5 s");
+         return null !== Ex && Date.now() - Ex >= 7 * Ox.j
+       } catch (Ex) {
+         return console.error("Delete Account: loading the account's age failed, so the prompt asks for its name:", Ex), !0
+       }
```

#### 43. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L888` → after: `L1022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R1022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L1022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L1022) · [Before (L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L888)

```diff
-         covered: tf
+         showing: Ex
```

#### 44. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L892-L917` → after: `L1026-L1029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R1026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L1026-L1029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L1026-L1029) · [Before (L892-L917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L892-L917)

```diff
-       } = (0, Jf.B)(), bf = (0, af.j)("useInventory");
-       return (0, Tf.jsxs)("div", {
-         className: Lf()("ControlsTutorialDiv", {
-           Covered: tf
-         }),
-         children: [(0, Tf.jsx)(Yf, {
-           header: If("controller:tutorialMine"),
-           noaAction: "primary-fire"
-         }), (0, Tf.jsx)(Yf, {
-           header: If("controller:tutorialPlace"),
-           noaAction: "alt-fire"
-         }), !1 !== bf && (0, Tf.jsx)(Yf, {
-           header: If("controller:tutorialInventory"),
-           noaAction: "OpenInventory"
-         }), (0, Tf.jsx)(Yf, {
-           header: If("controller:tutorialPause"),
- ... (10 more removed lines; see GitHub link above)
+       } = (0, fx.J)(), {
+         data: Kx,
+         failed: rx
+       } = (0, JE.j)(PH.e, Ex), vx = null === Kx ? null : (0, PH.g)(Kx);
```

#### 45. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L919` → after: `L1031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R1031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L1031) · [Before (L919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L919)

```diff
-         className: "KeyControlDiv",
+         className: "SettingBox BlockedAndIgnoredPlayers",
```

#### 46. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L921-L924` → after: `L1033-L1070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R1033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L1033-L1070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L1033-L1070) · [Before (L921-L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L921-L924)

```diff
-           className: "KeyHeader",
-           children: tf
-         }), (0, Tf.jsx)(of.b, {
-           noaAction: If
+           className: "AccountSettingsLabel",
+           children: Hx("settingsMenu:blockedAndIgnoredPlayers")
+         }), null === vx && !rx && (0, hx.jsx)(nx.d, {}), null === vx && rx && (0, hx.jsxs)("div", {
+           className: "BlockedAndIgnoredPlayersError",
+           children: [Hx("settingsMenu:blockedAndIgnoredPlayersLoadFailed"), (0, hx.jsx)(Tx.f, {
+             className: "SmallTextLight",
+             onClick: () => {
+               PH.e.refresh()
+             },
+             children: Hx("general:tryAgain")
+           })]
+         }), 0 === (null === vx || void 0 === vx ? void 0 : vx.length) && (0, hx.jsx)("div", {
+           className: "BlockedAndIgnoredPlayersEmpty",
+           children: Hx("settingsMenu:noBlockedOrIgnoredPlayers")
+         }), null !== vx && vx.length > 0 && (0, hx.jsx)("ul", {
+           className: "BlockedAndIgnoredPlayersList",
+ ... (22 more added lines; see GitHub link above)
```

#### 47. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L928-L994` → after: `L1074-L1075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R1074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L1074-L1075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L1074-L1075) · [Before (L928-L994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L928-L994)

```diff
- 
-     function Af(ff) {
-       let {
-         showingMovementControls: tf
-       } = ff;
-       const {
-         isTouchScreen: If
-       } = (0, Xf.m)(["isTouchScreen"]), ef = (0, Cf.u)(), Lf = (0, Uf.b)("OpenShop"), [nf, Ef] = (0, bf.useState)(!1), df = `SeenShopControls|${(0,uf.g)("connectedGame",(ff=>ff.gameNameWithVariation))}`, of = () => (!(0, Cf.i)() || null !== (0, wf.e)("OpenShop")) && !zf.l.getItem … [truncated]
-         Ef(!1)
-       }), 7e3));
-       (0, bf.useEffect)((() => {
-         let ff;
-         const tf = sf.f.subscribe("showShopTutorial", (() => {
-           of() && (ff = Jf())
-         }));
-         return () => {
- ... (51 more removed lines; see GitHub link above)
+     const SH = (0, Kx.memo)((function(xx) {
+       var Ex, Hx;
```

#### 48. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L996-L998` → after: `L1077-L1078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R1077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L1077-L1078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L1077-L1078) · [Before (L996-L998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L996-L998)

```diff
-         className: tf,
-         triggerElementRef: If,
-         options: nf
+         showing: rx,
+         inGame: vx
```

#### 49. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L1001-L1025` → after: `L1081-L1113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R1081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L1081-L1113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L1081-L1113) · [Before (L1001-L1025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L1001-L1025)

```diff
-         t: Cf
-       } = (0, Lf.B)(), [wf, Uf] = (0, bf.useState)(!1), [Jf, rf] = (0, bf.useState)({
-         x: 0,
-         y: 0
-       }), Tf = (0, bf.useRef)(null);
-       (0, bf.useEffect)((() => {
-         let ff = null;
-         const tf = tf => {
-             ff = {
-               x: tf.clientX,
-               y: tf.clientY
-             }
-           },
-           bf = tf => {
-             if (null === ff || !(0, uf.b)(ff, tf)) return;
-             ff = null;
- ... (9 more removed lines; see GitHub link above)
+         t: cx,
+         selectedLanguage: px
+       } = (0, fx.J)(), {
+         hideSocialLocationFrom: Px
+       } = (0, Dx.j)(["hideSocialLocationFrom"]), Zx = (0, ZE.usePurchasesAllowed)(), jx = (0, xH.g)();
+       (0, PE.h)();
+       const Yx = (0, Sx.e)(),
+         {
+           userContext: Gx,
+           isUserContextUpdating: ux
+         } = (0, dx.c)(),
+         [ax, tx] = (0, Kx.useState)(null !== (Ex = Gx.getPlayerName()) && void 0 !== Ex ? Ex : ""),
+         [Ax, bx] = (0, Kx.useState)(null),
+         Fx = (0, Ox.sc)((0, fx.r)(px.code, "general:timeLeft"), Gx.superRankInfo),
+         Xx = null === (Hx = eE(rx)) || void 0 === Hx ? void 0 : Hx.text,
+         sx = Date.now(),
+ ... (17 more added lines; see GitHub link above)
```

#### 50. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L1027-L1050` → after: `L1115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R1115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L1115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L1115) · [Before (L1027-L1050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L1027-L1050)

```diff
-           Lf = If.current;
-         return Lf.addEventListener("pointerdown", tf), Lf.addEventListener("pointerup", bf), Lf.addEventListener("mouseleave", ef), () => {
-           Lf.removeEventListener("pointerdown", tf), Lf.removeEventListener("pointerup", bf), Lf.removeEventListener("mouseleave", ef)
-         }
-       }), [If]), (0, bf.useEffect)((() => {
-         if (wf) return (0, zf.e)("pointerdown", (ff => {
-           !Tf.current || Tf.current.contains(ff.target) || If.current.contains(ff.target) || Uf(!1)
-         }))
-       }), [wf, If]), (0, bf.useLayoutEffect)((() => {
-         if (!wf || !Tf.current) return;
-         const ff = Tf.current.getBoundingClientRect().height,
-           tf = Math.max(5, window.innerHeight - ff - 5);
-         Jf.y > tf && rf({
-           x: Jf.x,
-           y: tf
-         })
- ... (8 more removed lines; see GitHub link above)
+           children: [(0, hx.jsx)(ix.h, {}), cx(KE.giftKey)]
```

#### 51. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L1052-L1100` → after: `L1117-L1131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R1117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L1117-L1131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L1117-L1131) · [Before (L1052-L1100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L1052-L1100)

```diff
-         style: {
-           width: `${of}rem`,
-           top: Jf.y,
-           left: Jf.x
-         },
-         children: Of.map((ff => {
-           let {
-             icon: tf,
-             text: If,
-             onPointerDown: bf,
-             analyticsClick: ef
-           } = ff;
-           return (0, Xf.jsxs)("div", {
-             className: "FloatingAction",
-             "data-pad-focusable": !0,
-             onPointerUp: ff => {
- ... (33 more removed lines; see GitHub link above)
+         YE = (0, ix.j)(Gx.getPlayerRanks(), sx),
+         SE = (0, ix.p)(Gx.superRankInfo, sx),
+         dE = function() {
+           var xx;
+           return (0, cE.e)(fE.N, (null !== (xx = (0, pE.h)()) && void 0 !== xx ? xx : TE.l).settingsLine)
+         }(),
+         GE = (0, hE.e)(null !== SE && void 0 !== SE ? SE : sx, "superRankEnds:settingsLine"),
+         uE = xE.id !== Wx.r.id || (0, Ox.Lc)(Gx.superRankInfo),
+         aE = uE && !YE && (0, Ox.Lc)(Gx.superRankInfo) ? Gx.superRankInfo : null,
+         RE = Fx ? cx("general:timeLeft", {
+           time: Fx
+         }) : !(uE && Zx) && Xx,
+         [tE, AE] = (0, Kx.useState)(!1),
+         [bE, QE] = (0, Kx.useState)(!1),
+         nE = (0, Kx.useRef)(null),
```

#### 52. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L1102-L1135` → after: `L1133-L1151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R1133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L1133-L1151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L1133-L1151) · [Before (L1102-L1135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L1102-L1135)

```diff
-       (0, af.e)("showBottomMessage", (tf => {
-         let {
-           message: If,
-           timeoutLength: bf = ff,
-           type: ef
-         } = tf;
-         Lf({
-           message: If,
-           type: ef
-         }), clearTimeout(Df.current), Df.current = setTimeout((() => {
-           Lf(null)
-         }), bf)
-       })), (0, af.e)("hideBottomMessage", (ff => {
-         Lf((tf => (null === tf || void 0 === tf ? void 0 : tf.message) === ff ? null : tf))
-       })), (0, af.e)("showPermanentBottomMessage", (ff => {
-         If(ff)
- ... (18 more removed lines; see GitHub link above)
+       (0, qx.e)(wE, vx);
+       const DE = (0, Kx.useRef)(null),
+         FE = (0, ex.g)({
+           showProgressUpdateMessage: !0,
+           enabled: !0
+         }),
+         XE = Gx !== Vx.NULL_USER_CONTEXT && !Gx.isLoggedIn(),
+         qE = XE && 0 !== (null === FE || void 0 === FE ? void 0 : FE.length),
+         gE = XE && !Gx.hasLogin(),
+         [VE, IE] = (0, Kx.useState)([]),
+         [lE, yE] = (0, Kx.useState)(!1),
+         JE = Gx.playerHasRank("youtuber"),
+         mE = (0, Kx.useCallback)((() => Lx.d.getPlayerProfile(Gx, {
+           lowerCaseName: Gx.getPlayerName().toLowerCase()
+         }).then((xx => {
+           IE(xx.socialLinks)
+ ... (3 more added lines; see GitHub link above)
```

#### 53. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L1137-L1150` → after: `L1153-L1154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R1153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L1153-L1154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L1153-L1154) · [Before (L1137-L1150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L1137-L1150)

```diff
-     function wf() {
-       let ff;
-       const tf = () => {
-           clearTimeout(ff), ff = setTimeout((() => {
-             Xf.gameBridge.latest("connectedGame").replay || (uf.f.Os("kickedForAfk"), Xf.gameBridge.send("leaveGame", {
-               reloadPath: "/"
-             }), (0, of.navigatePreserveSearch)("/"))
-           }), 3e5)
-         },
-         If = () => {
-           clearTimeout(ff)
-         };
-       return window.addEventListener("focus", If), window.addEventListener("blur", tf), () => {
-         window.removeEventListener("blur", tf), window.removeEventListener("focus", If), clearTimeout(ff)
+       function LE(xx) {
+         xx !== ax && ((0, Mx.k)(xx) ? (xx = (0, Mx.l)(xx), bx(cx("homePage:nameCharacters"))) : bx(null), nE.current && (nE.current.value = xx), tx(xx))
```

#### 54. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L1152-L1201` → after: `L1156-L1386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R1156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L1156-L1386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L1156-L1386) · [Before (L1152-L1201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L1152-L1201)

```diff
-     }
-     var Uf = If(1299),
-       Jf = If(40312),
-       rf = If(22),
-       Tf = If(3952),
-       Of = If(36),
-       kf = If(1379);
-     const Kf = "SeenSurvivalTouchArm";
- 
-     function lf() {
-       return (0, sf.jsx)("svg", {
-         className: "TouchHand",
-         viewBox: "0 0 64 64",
-         "aria-hidden": !0,
-         children: (0, sf.jsx)("path", {
-           d: "M24 6c3 0 5 2 5 5v17l2-1c0-3 2-5 5-5s5 2 5 5l2-1c1-2 3-3 5-3 3 0 5 2 5 5l1 0c3 0 5 2 5 5v9c0 11-8 20-19 20h-4c-7 0-12-3-16-9L8 39c-2-3-1-6 2-7 2-1 5 0 6 2l3 4V11c0-3 2-5 5-5z",
- ... (34 more removed lines; see GitHub link above)
+       return (0, Kx.useEffect)((() => (!0 === rx ? (clearInterval(DE.current), DE.current = setInterval(Yx, 1e3)) : clearInterval(DE.current), () => {
+         clearInterval(DE.current)
+       })), [rx, Yx]), (0, Kx.useEffect)((() => {
+         var xx;
+         tx(null !== (xx = Gx.getPlayerName()) && void 0 !== xx ? xx : "")
+       }), [Gx]), (0, Kx.useEffect)((() => {
+         if (!rx || !JE || ux) return;
+         let xx = !1;
+         return yE(!0), IE([]), Lx.d.getPlayerProfile(Gx, {
+           lowerCaseName: Gx.getPlayerName().toLowerCase()
+         }).then((Ex => {
+           xx || IE(Ex.socialLinks)
+         })).catch((xx => {
+           console.error("Failed to load social links", xx)
+         })).finally((() => {
+           xx || yE(!1)
+ ... (215 more added lines; see GitHub link above)
```

#### 55. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L1203` → after: `L1388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R1388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L1388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L1388) · [Before (L1203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L1203)

```diff
-               className: nf()("TouchCardPicture", tf),
+               className: "SettingBox AccountSettingsDeleteAccount SettingBoxWarning",
```

#### 56. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L1205-L1206` → after: `L1390-L1397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R1390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L1390-L1397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L1390-L1397) · [Before (L1205-L1206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L1205-L1206)

```diff
-                 className: "TouchCardMark"
-               }), (0, sf.jsx)(lf, {})]
+                 className: "AccountSettingsDeleteAccountButtonTitle",
+                 children: cx(dH(gE, qE))
+               }), (0, gx.isDiscordClient)() && (0, hx.jsx)("div", {
+                 className: "AccountSettingsDeleteAccountButtonTitle",
+                 children: cx("auth:discordActivityKickWarning")
+               }), (0, hx.jsx)(TH, {
+                 showing: rx
+               })]
```

#### 57. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L1208` → after: `L1399-L1400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R1399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L1399-L1400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L1399-L1400) · [Before (L1208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L1208)

```diff
-               children: If
+               className: "SettingBox SettingsBoxWarning",
+               children: cx(gE ? "auth:deleteGuestAccountSettingsWarning" : "auth:deleteAccountSettingsWarning")
```

#### 58. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L1210-L1211` → after: `L1402-L1403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R1402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L1402-L1403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L1402-L1403) · [Before (L1210-L1211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L1210-L1211)

```diff
-           }, tf)
-         }))
+           })]
+         })]
```

#### 59. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L1214-L1216` → after: `L1406-L1415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R1406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L1406-L1415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L1406-L1415) · [Before (L1214-L1216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L1214-L1216)

```diff
-     var Qf = If(4531),
-       Yf = If(2142),
-       Af = If(3716);
+ 
+     function dH(xx, Ex) {
+       return xx ? Ex ? "auth:deleteGuestAccountButtonTitle" : "auth:deleteGuestAccountNoLoginButtonTitle" : "auth:deleteAccountButtonTitle"
+     }
+     var GH = Hx(37344),
+       uH = Hx(5038),
+       aH = Hx(1755),
+       RH = Hx(2487),
+       tH = Hx(11612),
+       AH = Hx(37350);
```

#### 60. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L1219-L1221` → after: `L1418-L1426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R1418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L1418-L1426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L1418-L1426) · [Before (L1219-L1221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L1219-L1221)

```diff
-       var ff;
-       const tf = null === (ff = document.querySelector(".JoystickZone")) || void 0 === ff ? void 0 : ff.getBoundingClientRect();
-       return tf && tf.width > 0 ? tf : new DOMRect(0, .4 * window.innerHeight, .45 * window.innerWidth, .6 * window.innerHeight)
+       const {
+         t: xx
+       } = (0, fx.J)();
+       return (0, RH.m)("localPlayerAlive") ? (0, hx.jsx)(tH.e, {
+         icon: "camera-alt",
+         title: xx("screenshotMode:title"),
+         sub: xx("screenshotMode:entrySub"),
+         onClick: AH.g
+       }) : null
```

#### 61. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L1223` → after: `L1428-L1433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R1428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L1428-L1433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L1428-L1433) · [Before (L1223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L1223)

```diff
-     const Vf = (0, ef.memo)((function() {
+     var QH = Hx(37367);
+     const nH = [.8, .9, 1, 1.1, 1.25],
+       wH = (0, Kx.memo)((function(xx) {
+         let {
+           inGame: Ex
+         } = xx;
```

#### 62. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L1225-L1253` → after: `L1435-L1488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R1435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L1435-L1488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L1435-L1488) · [Before (L1225-L1253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L1225-L1253)

```diff
-           t: ff
-         } = (0, kf.B)(), tf = (0, Jf.l)();
-         (0, Qf.b)();
-         const [If, bf] = (0, ef.useState)((() => Of.l.getItem(Kf) ? null : "move")), Lf = (0, ef.useRef)({
-           step: If,
-           covered: tf
-         });
-         Lf.current = {
-           step: If,
-           covered: tf
-         };
-         const Ef = null !== If;
-         (0, ef.useEffect)((() => {
-           if (Ef) return (0, Af.e)()
-         }), [Ef]), (0, ef.useEffect)((() => {
-           if (!Ef) return;
- ... (13 more removed lines; see GitHub link above)
+           t: Hx,
+           selectedLanguage: Kx
+         } = (0, fx.J)(), {
+           clientEscMenuOptions: rx,
+           showDebugOverlay: vx,
+           isTouchScreen: Bx
+         } = (0, Dx.j)(["clientEscMenuOptions", "showDebugOverlay", "isTouchScreen"]), ox = (0, ux.l)("hideCoordinates");
+         let cx = "settingsMenu:showCoordinates",
+           Tx = "settingsMenu:showChunkCoordinates";
+ 
+         function px(xx) {
+           const Ex = new Intl.DisplayNames([xx], {
+             type: "language"
+           }).of(xx);
+           return Ex.charAt(0).toUpperCase() + Ex.slice(1)
+         }
+ ... (38 more added lines; see GitHub link above)
```

#### 63. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L1255` → after: `L1490-L1501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R1490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L1490-L1501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L1490-L1501) · [Before (L1255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L1255)

```diff
-               var nf, Ef, af
+             })]
+           }), (0, hx.jsx)(wx.h, {
+             label: Hx("settingsMenu:uiSize"),
+             options: nH.map((xx => ({
+               value: String(xx),
+               label: `${Math.round(100*xx)}%`
+             }))),
+             value: String(rx.uiSize),
+             onChange: xx => {
+               Dx.d.setClientEscMenuOptions({
+                 uiSize: Number(xx)
+               })
```

#### 64. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L1257-L1261` → after: `L1503-L1518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R1503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L1503-L1518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L1503-L1518) · [Before (L1257-L1261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L1257-L1261)

```diff
-             ef = ff => {
-               for (const If of Array.from(ff.changedTouches)) {
-                 const ff = tf.get(If.identifier);
-                 void 0 === ff || Lf.current.covered || ("move" === Lf.current.step && ff.onStick ? bf("look") : "look" === Lf.current.step && !ff.onStick && Math.abs(If.clientX - ff.x) > 30 && bf("break"))
-               }
+             circleInfoText: Hx("settingsMenu:uiSizeInfo")
+           }), Ex && Bx && (0, QH.e)() && (0, hx.jsx)(bH, {}), !(0, Rx.isMobileApp)() && (0, aH.k)() && Rx.featureFlags.useForceRotateForceFullscreenOverlay && (0, hx.jsx)(wx.d, {
+             label: Hx("settingsMenu:disableFullscreenMode"),
+             checked: rx.disableFullscreen,
+             onClick: xx => {
+               Dx.d.setClientEscMenuOptions({
+                 disableFullscreen: xx
+               })
+             }
+           }), (0, hx.jsx)(wx.d, {
+             label: Hx(cx),
+             checked: rx.showCoordinates,
+             onClick: xx => {
+               Dx.d.setClientEscMenuOptions({
+                 showCoordinates: xx
+               })
```

#### 65. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L1263-L1288` → after: `L1520-L1536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R1520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L1520-L1536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L1520-L1536) · [Before (L1263-L1288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L1263-L1288)

```diff
-             nf = If => {
-               for (const bf of Array.from(If.changedTouches)) clearTimeout(ff.get(bf.identifier)), ff.delete(bf.identifier), tf.delete(bf.identifier)
-             };
-           return document.addEventListener("touchstart", If, {
-             passive: !0
-           }), document.addEventListener("touchmove", ef, {
-             passive: !0
-           }), document.addEventListener("touchend", nf, {
-             passive: !0
-           }), document.addEventListener("touchcancel", nf, {
-             passive: !0
-           }), () => {
-             document.removeEventListener("touchstart", If), document.removeEventListener("touchmove", ef), document.removeEventListener("touchend", nf), document.removeEventListener("touchcancel", nf);
-             for (const tf of ff.values()) clearTimeout(tf)
-           }
-         }), [Ef]), (0, ef.useEffect)((() => {
- ... (10 more removed lines; see GitHub link above)
+             disabled: ox
+           }), (0, hx.jsx)(wx.d, {
+             label: Hx(Tx),
+             checked: rx.showChunkCoordinates,
+             onClick: xx => {
+               Dx.d.setClientEscMenuOptions({
+                 showChunkCoordinates: xx
+               })
+             },
+             disabled: ox
+           }), (0, hx.jsx)(wx.d, {
+             label: Hx("settingsMenu:showFps"),
+             checked: rx.showFPS,
+             onClick: xx => {
+               Dx.d.setClientEscMenuOptions({
+                 showFPS: xx
+ ... (1 more added lines; see GitHub link above)
```

#### 66. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L1290-L1296` → after: `L1538-L1544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R1538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L1538-L1544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L1538-L1544) · [Before (L1290-L1296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L1290-L1296)

```diff
-           }), [If]), (0, ef.useEffect)((() => {
-             if ("done" !== If) return;
-             const ff = setTimeout((() => {
-               bf(null)
-             }), 2500);
-             return () => {
-               clearTimeout(ff)
+           }), (0, hx.jsx)(wx.d, {
+             label: Hx("settingsMenu:disableBunnyHopping"),
+             checked: rx.disableBunnyHopping,
+             onClick: xx => {
+               Dx.d.setClientEscMenuOptions({
+                 disableBunnyHopping: xx
+               })
```

#### 67. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L1298-L1311` → after: `L1546-L1552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R1546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L1546-L1552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L1546-L1552) · [Before (L1298-L1311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L1298-L1311)

```diff
-           }), [If]), null === If) return null;
-         const df = {
-             move: ff("controls:touchCoachMove"),
-             look: ff("controls:touchCoachLook"),
-             break: ff("controls:touchCoachBreak"),
-             done: ff("controls:touchCoachDone")
-           } [If],
-           Df = "move" === If ? function() {
-             var ff;
-             const tf = null === (ff = document.querySelector(".JoystickBase")) || void 0 === ff ? void 0 : ff.getBoundingClientRect(),
-               If = tf && tf.width > 0 ? tf : Sf();
-             return {
-               left: If.right + 4 * (0, Yf.getRemInPx)(),
-               top: If.top + If.height / 2
+           }), (0, KH.y)() && (0, hx.jsx)(wx.d, {
+             label: Hx("settingsMenu:showChat"),
+             checked: rx.showChat,
+             onClick: xx => {
+               Dx.d.setClientEscMenuOptions({
+                 showChat: xx
+               })
```

#### 68. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L1313-L1352` → after: `L1554-L1647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R1554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L1554-L1647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L1554-L1647) · [Before (L1313-L1352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L1313-L1352)

```diff
-           }() : null;
-         return (0, sf.jsxs)("div", {
-           className: nf()("TouchControlsCoach", `Step-${If}`, {
-             Covered: tf
-           }),
-           children: ["done" !== If && (0, sf.jsxs)("div", {
-             className: "TouchCoachTarget",
-             style: Df ? {
-               left: Df.left,
-               top: Df.top
-             } : void 0,
-             children: ["move" !== If && (0, sf.jsx)("div", {
-               className: "TouchCoachRipple"
-             }), (0, sf.jsx)(lf, {})]
-           }), (0, sf.jsxs)("div", {
-             className: "TouchCoachLabel",
- ... (24 more removed lines; see GitHub link above)
+           }), (0, hx.jsx)(wx.d, {
+             label: Hx("settingsMenu:showDebugOverlay"),
+             checked: vx,
+             onClick: xx => {
+               Dx.d.set({
+                 showDebugOverlay: xx
+               })
+             }
+           }), Rx.featureFlags.useSocialFeatures && (0, hx.jsx)(wx.d, {
+             label: Hx("settingsMenu:showFriendOnlineToasts"),
+             checked: rx.showFriendOnlineToasts,
+             onClick: xx => {
+               Dx.d.setClientEscMenuOptions({
+                 showFriendOnlineToasts: xx
+               })
+             }
+ ... (78 more added lines; see GitHub link above)
```

#### 69. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L1355-L1358` → after: `L1650-L1668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R1650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L1650-L1668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L1650-L1668) · [Before (L1355-L1358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L1355-L1358)

```diff
-       } = (0, kf.B)(), {
-         steps: bf,
-         current: ef
-       } = tf, Lf = bf.filter((ff => ff.done)).length, Ef = bf[ef];
+       } = (0, fx.J)(), Ex = (0, VH.b)(), {
+         mobilePushNotificationsCanAsk: Hx
+       } = (0, Dx.j)(["mobilePushNotificationsCanAsk"]), [rx, vx] = (0, Kx.useState)(null), [Bx, ox] = (0, Kx.useState)(!1), [cx, px] = (0, Kx.useState)(null), [Px, Zx] = (0, Kx.useState)(!1), jx = (0, Kx.useCallback)((() => {
+         (0, qH.e)().then((xx => {
+           Ex.current && (vx(xx), ox(!1))
+         })).catch((xx => {
+           console.error("Failed to load push notification targets:", xx), Ex.current && ox(!0)
+         }))
+       }), [Ex]), Yx = (0, Kx.useCallback)((() => {
+         (0, gH.d)().then((xx => {
+           Ex.current && px((() => xx))
+         }))
+       }), [Ex]);
+       (0, Kx.useEffect)((() => {
+         jx()
+       }), [jx]), (0, Kx.useEffect)((() => {
+ ... (3 more added lines; see GitHub link above)
```

#### 70. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L1360-L1387` → after: `L1670-L1701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R1670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L1670-L1701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L1670-L1701) · [Before (L1360-L1387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L1360-L1387)

```diff
-         className: nf()("StarterGoalsCard", {
-           AllDone: void 0 === Ef
-         }),
-         children: [(0, sf.jsxs)("div", {
-           className: "StarterGoalsHeader",
-           children: [(0, sf.jsx)("span", {
-             children: If("classicGame:starterGoalsTitle")
-           }), (0, sf.jsxs)("span", {
-             children: [Lf, "/", bf.length]
-           })]
-         }), Ef && (0, sf.jsxs)("div", {
-           className: "StarterGoalsStep",
-           children: [(0, sf.jsx)("div", {
-             className: "StarterGoalsIcon",
-             children: (0, sf.jsx)(Rf.c, {
-               itemName: Ef.icon,
- ... (12 more removed lines; see GitHub link above)
+         className: "SettingBox PushNotificationSettings",
+         children: [(0, hx.jsx)("div", {
+           className: "SliderText",
+           children: xx("notificationSettings:pushNotifications")
+         }), null === rx && Bx && (0, hx.jsx)("div", {
+           className: "PushNotificationSettingsText",
+           children: xx("notificationSettings:pushTargetsLoadFailed")
+         }), null !== rx && 0 === Sx.length && (0, hx.jsx)("div", {
+           className: "PushNotificationSettingsText",
+           children: xx("notificationSettings:pushTargetsNone")
+         }), Sx.length > 0 && (0, hx.jsx)("ul", {
+           className: "PushNotificationSettingsTargets",
+           children: Sx.map((Ex => {
+             var Hx;
+             return (0, hx.jsx)("li", {
+               children: xx(IH[Ex], {
+ ... (16 more added lines; see GitHub link above)
```

#### 71. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L1390-L1441` → after: `L1704-L1722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R1704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L1704-L1722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L1704-L1722) · [Before (L1390-L1441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L1390-L1441)

```diff
-     var yf = If(1651),
-       mf = If(1686);
-     const hf = (0, ef.memo)((function() {
-       return (0, Qf.b)(), (0, sf.jsx)(vf, {})
-     }));
-     class vf extends ef.Component {
-       constructor(ff) {
-         super(ff), this.showQueue = [], this.slideDuration = 1, this.state = {
-           showQueue: [],
-           currState: null
-         }, this.currMessage = null, this.justShowed = !1
-       }
-       componentDidMount() {
-         this.sub = uf.f.subscribe("TopRightHelper", (ff => {
-           this.showQueue.push(ff), this.setState({
-             showQueue: this.showQueue
- ... (36 more removed lines; see GitHub link above)
+     var yH = Hx(4269),
+       UH = Hx(2915),
+       kH = Hx(2011),
+       MH = Hx(42);
+     async function JH() {
+       return "dailyDropReminderAsked_" + (await Vx.userContextManager.getCurrentUserContext()).whamm
+     }
+ 
+     function eH(xx) {
+       return async function(xx) {
+         if (xx.remindersOn || (0, Dx.g)(Dx.d.get("gameState"))) return null;
+         const Ex = await JH();
+         if (null !== MH.j.getItem(Ex)) return null;
+         const [Hx, Kx] = await Promise.all([(0, gH.d)().catch((xx => (console.error("Couldn't tell whether this device can take push notifications:", xx), null))), mH()]);
+         if (null === Hx && !Kx) return null;
+         if (null !== Hx && ((0, UH.b)() || (0, gH.e)())) return null;
+ ... (3 more added lines; see GitHub link above)
```

#### 72. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L1443-L1465` → after: `L1724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R1724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L1724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L1724) · [Before (L1443-L1465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L1443-L1465)

```diff
-         return Lf ? (0, sf.jsxs)("div", {
-           className: "TopRightHelperBox",
-           style: {
-             ...tf
-           },
-           children: [(0, sf.jsx)("div", {
-             className: "LeftSide",
-             style: If,
-             children: (0, sf.jsx)(mf.b, {
-               name: this.currMessage.icon,
-               className: `fa-${this.currMessage.iconSizeMult||3}x HelperIcon`
-             })
-           }), (0, sf.jsx)("div", {
-             className: "RightSide",
-             style: bf,
-             children: (0, sf.jsx)("div", {
- ... (7 more removed lines; see GitHub link above)
+       }(xx).catch((xx => (console.error("Failed to tell whether to ask about Lucky Skin Block reminders:", xx), null)))
```

#### 73. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L1467-L1495` → after: `L1726-L1752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R1726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L1726-L1752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L1726-L1752) · [Before (L1467-L1495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L1467-L1495)

```diff
-     var Nf = If(3678),
-       Gf = If(8710),
-       Zf = If(2605),
-       xf = If(11350),
-       Mf = If(5780),
-       Wf = If(452),
-       qf = If(440),
-       gf = If(2541),
-       pf = If(2455);
-     const Ff = -2;
-     var Hf = If(37395),
-       ft = If(1708);
-     const tt = (ff, tf, If) => {
-       let bf = tf,
-         ef = !1;
-       for (const Lf of If)(null === Lf || void 0 === Lf ? void 0 : Lf.idx) === ff && (ef = !0, bf > 0 && (bf -= Lf.amount));
- ... (13 more removed lines; see GitHub link above)
+ 
+     function mH() {
+       return (0, qH.e)().then((xx => xx.app + xx.browser + xx.msnPlay > 0), (xx => (console.error("Couldn't tell where push notifications reach this account:", xx), !0)))
+     }
+     async function LH(xx) {
+       const Ex = (0, yH.A)({
+           remindersOn: !0
+         }),
+         Hx = null === xx ? Promise.resolve() : xx(),
+         [Kx, rx] = await Promise.allSettled([Ex, Hx]);
+       "rejected" === Kx.status && console.error("Failed to turn on Lucky Skin Block reminders:", Kx.reason), "rejected" === rx.status && console.error("Failed to ask for push notifications for Lucky Skin Block reminders:", rx.reason), "rejected" !== Kx.status && "rejected" !== rx … [truncated]
+         translationKey: "dailyDrop:remindFailed"
+       })
+     }
+     const OH = {
+         toastAndTray: {
+ ... (11 more added lines; see GitHub link above)
```

#### 74. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L1497-L1520` → after: `L1754-L1761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R1754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L1754-L1761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L1754-L1761) · [Before (L1497-L1520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L1497-L1520)

```diff
-       bt = (0, ef.memo)((function(ff) {
-         var tf, If, bf;
-         let {
-           idx: ef,
-           setHovered: Lf,
-           pointerDown: Ef,
-           pointerUp: af,
-           draggedInfo: df,
-           specialItemInfo: Df,
-           craftFlyHoldbackInfo: zf,
-           defaultIconB64: uf = null,
-           variation: of,
-           isSelected: Cf = !1,
-           hotbarHighlighted: wf = !1,
-           hoverDisabled: Uf = !1,
-           showNumber: Jf = !1,
- ... (8 more removed lines; see GitHub link above)
+       WH = {
+         remindersOn: {
+           label: "dailyDrop:settingReminders",
+           reportAs: "reminders"
+         },
+         hidden: {
+           label: "dailyDrop:settingHide",
+           reportAs: "hidden"
```

#### 75. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L1522-L1570` → after: `L1763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R1763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L1763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L1763) · [Before (L1522-L1570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L1522-L1570)

```diff
-         const Qf = null === (tf = lf) || void 0 === tf || null === (If = tf.customAttributes) || void 0 === If ? void 0 : If.enchantmentTier,
-           Yf = (0, gf.h)(lf),
-           {
-             displayedAmt: Af,
-             shown: Sf
-           } = tt(ef, Kf, [df, Df, zf]),
-           Vf = Of && Sf,
-           jf = void 0 !== of && function(ff, tf) {
-             const {
-               enchantable: If,
-               salvageable: bf
-             } = Xf.gameBridge.latest("stationItems");
-             return "Enchanting Table" === ff ? !0 === If[tf] : "Salvaging Table" === ff && !0 === bf[tf]
-           }(of, Of);
-         return (0, sf.jsxs)("div", {
-           className: nf()("InvenItem", {
- ... (33 more removed lines; see GitHub link above)
+       };
```

#### 76. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L1575` → after: `L1767-L1768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R1767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L1767-L1768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L1767-L1768) · [Before (L1575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L1575)

```diff
-         slotIdx: Ef
+         setting: Ex,
+         value: Hx
```

#### 77. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L1577-L1639` → after: `L1770-L1781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R1770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L1770-L1781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L1770-L1781) · [Before (L1577-L1639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L1577-L1639)

```diff
-       const Df = (0, pf.g)("hotbar", (ff => {
-           var tf;
-           return null !== (tf = ff.items[Ef]) && void 0 !== tf ? tf : null
-         })),
-         zf = (0, pf.g)("hotbar", (ff => ff.ammo)),
-         [uf, Xf] = (0, ef.useState)(!1),
-         of = (0, ef.useRef)(null),
-         [Cf, wf] = (0, ef.useState)(null),
-         [Uf, Jf] = (0, ef.useState)(null),
-         rf = (0, Tf.f)("maxAuraLevel"),
-         Of = (0, Mf.f)(),
-         kf = (0, Nf.e)(),
-         Kf = (0, ef.useCallback)((() => {
-           if (clearTimeout(of.current), Df) {
-             var ff, tf, If, bf;
-             const Ef = Df.displayName,
- ... (47 more removed lines; see GitHub link above)
+       const {
+         t: rx
+       } = (0, fx.J)(), vx = (0, VH.b)(), [ox, cx] = (0, Kx.useState)(null), [Tx, px] = (0, Kx.useState)(!1), [Px, Zx] = (0, Kx.useState)(null);
+       return (0, Kx.useEffect)((() => {
+         "remindersOn" === Ex && (0, gH.d)().then((xx => {
+           vx.current && Zx((() => xx))
+         }), (xx => {
+           console.error("Couldn't tell whether this device can take push notifications:", xx)
+         }))
+       }), [Ex, vx]), (0, hx.jsx)(wx.d, {
+         className: Bx()({
+           DailyDropSettingFailed: Tx
```

#### 78. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L1641-L1652` → after: `L1783-L1825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R1783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L1783-L1825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L1783-L1825) · [Before (L1641-L1652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L1641-L1652)

```diff
-         Qf = (0, et.j)();
-       (0, af.e)(Lt.b, kf);
-       const Yf = Df && null !== (If = null === (bf = (0, Lt.i)()) || void 0 === bf ? void 0 : bf(Df)) && void 0 !== If ? If : null;
-       return (0, sf.jsx)(sf.Fragment, {
-         children: uf && Df && !Qf.showing && !Of ? (0, sf.jsxs)("div", {
-           className: nf()("SelectedItemName SmallTextBold", {
-             NoAuraBar: 0 === rf,
-             Enchanted: null !== Uf
-           }),
-           style: {
-             "--enchantmentColour": null !== (Lf = Wf.nb[Uf]) && void 0 !== Lf ? Lf : Wf.nb.None,
-             "--duration": Uf ? (0, Wf.jb)(Uf) + "s" : void 0
+         label: rx(WH[Ex].label),
+         checked: null !== ox && void 0 !== ox ? ox : Hx,
+         note: Tx ? rx("dailyDrop:settingFailed") : void 0,
+         onClick: xx => {
+           null === ox && (cx(xx), px(!1), xx && null !== Px && Px().catch((xx => {
+             console.error("Failed to ask for push notifications for Lucky Skin Block reminders:", xx)
+           })), (0, yH.x)("daily_drop.setting", `${WH[Ex].reportAs}_${xx?"on":"off"}`), "remindersOn" === Ex && JH().then((xx => {
+             MH.j.setItem(xx, !0)
+           }), (xx => {
+             console.error("Failed to keep the Lucky Skin Block reminders choice:", xx)
+           })), (0, yH.A)("hidden" === Ex ? {
+             hidden: xx
+           } : {
+             remindersOn: xx
+           }).catch((xx => {
+             console.error(`Failed to save the Lucky Skin Block's ${Ex} setting:`, xx), vx.current && px(!0)
+ ... (27 more added lines; see GitHub link above)
```

#### 79. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L1654-L1663` → after: `L1827-L1841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R1827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L1827-L1841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L1827-L1841) · [Before (L1654-L1663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L1654-L1663)

```diff
-           children: [Yf, null === Yf && Uf && (0, sf.jsxs)("div", {
-             className: "SelectedItemNameGradient",
-             children: [(0, sf.jsx)(df.d, {
-               text: Cf
-             }), Bf]
-           }), null === Yf && (0, sf.jsxs)("div", {
-             className: "SelectedItemNameNormal",
-             children: [(0, sf.jsx)(df.d, {
-               text: Cf
-             }), Bf]
+           circleInfoText: (0, hx.jsx)("div", {
+             className: "NotificationSettingLevelsInfo",
+             children: FH.b.map((Ex => (0, hx.jsxs)("div", {
+               children: [(0, hx.jsx)("b", {
+                 children: xx(OH[Ex].label)
+               }), ": ", xx(OH[Ex].info)]
+             }, Ex)))
+           })
+         }), null !== Kx && (0, hx.jsxs)(hx.Fragment, {
+           children: [(0, hx.jsx)(iH, {
+             setting: "remindersOn",
+             value: Kx.remindersOn
+           }), (0, hx.jsx)(iH, {
+             setting: "hidden",
+             value: Kx.hidden
```

#### 80. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L1665` → after: `L1843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R1843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L1843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L1843) · [Before (L1665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L1665)

```diff
-         }) : null
+         }), (0, hx.jsx)(lH, {})]
```

#### 81. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L1667-L1668` → after: `L1845-L1856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R1845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L1845-L1856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L1845-L1856) · [Before (L1667-L1668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L1667-L1668)

```diff
-     }
-     let Et = 0;
+     }));
+     var NH = Hx(37376),
+       CH = Hx(873),
+       sH = Hx(982),
+       xK = Hx(1035),
+       EK = Hx(5330),
+       HK = Hx(5322),
+       KK = Hx(735),
+       rK = Hx(30),
+       vK = Hx(1118),
+       BK = Hx(1134),
+       oK = Hx(1124);
```

#### 82. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L1671` → after: `L1859-L1893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R1859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L1859-L1893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L1859-L1893) · [Before (L1671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L1671)

```diff
-       return Et += 1, Et
+       const {
+         t: xx
+       } = (0, fx.J)(), {
+         clientEscMenuOptions: Ex
+       } = (0, Dx.j)(["clientEscMenuOptions"]), Hx = (0, oK.o)(vK.p), rx = (0, Kx.useRef)({
+         landscape: !1,
+         portrait: !1
+       });
+       rx.current.landscape ||= (0, BK.d)(), rx.current.portrait ||= (0, BK.h)();
+       const vx = function(xx, Ex, Hx) {
+         return xx ? Ex ? ["portrait", "landscape"] : ["portrait"] : Hx ? ["landscape", "portrait"] : ["landscape"]
+       }(Hx, rx.current.landscape, rx.current.portrait);
+       return (0, hx.jsx)(hx.Fragment, {
+         children: vx.map((Hx => {
+           const Kx = function(xx) {
+               return "portrait" === xx ? "cameraFOVPortrait" : "cameraFOV"
+ ... (19 more added lines; see GitHub link above)
```

#### 83. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L1674-L1680` → after: `L1904-L1905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R1904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L1904-L1905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L1904-L1905) · [Before (L1674-L1680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L1674-L1680)

```diff
-     function ct(ff, tf) {
-       let If = 0;
-       for (const bf of ff) "ingredient" !== bf.kind && bf.zc === tf && (If += bf.amount);
-       return If > 0 ? {
-         idx: tf,
-         amount: If
-       } : null
+     function ZK(xx) {
+       return PK.has(xx) ? tx.gameBridge.lookup("oR", null) : null
```

#### 84. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L1684-L1725` → after: `L1909-L1927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R1909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L1909-L1927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L1909-L1927) · [Before (L1684-L1725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L1684-L1725)

```diff
-       var tf, If;
-       let {
-         anim: bf,
-         onComplete: Lf
-       } = ff;
-       const Ef = null !== (tf = bf.delayMs) && void 0 !== tf ? tf : 0,
-         af = null !== (If = bf.durationMs) && void 0 !== If ? If : 350,
-         [df, Df] = (0, ef.useState)(bf.from),
-         [zf, uf] = (0, ef.useState)(0 === Ef),
-         [Xf, of] = (0, ef.useState)(!1),
-         Cf = (0, ef.useRef)(!1);
-       return (0, ef.useEffect)((() => {
-         let ff, tf;
-         const If = () => {
-             Cf.current = !0, uf(!0), ff = requestAnimationFrame((() => {
-               tf = requestAnimationFrame((() => {
- ... (26 more removed lines; see GitHub link above)
+       if (!(0, KK.F)(Dx.d.get("clientEscMenuOptions")[xx])) return Dx.d.get("clientEscMenuOptions")[xx];
+       const Ex = ZK(xx);
+       return null !== Ex ? Ex[PK.get(xx)] : MH.j.getItem(xx)
+     }
+ 
+     function YK(xx, Ex, Hx) {
+       return null !== Hx && xx >= Ex && Hx > xx
+     }
+ 
+     function SK(xx) {
+       let Ex, Hx = null;
+       const Kx = {
+         own(Kx) {
+           const rx = function(xx, Ex) {
+             if ((0, KK.F)(MH.j.getItem(xx))) return null;
+             const Hx = "vertical" === PK.get(xx) ? 1 : 0;
+ ... (3 more added lines; see GitHub link above)
```

#### 85. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L1727-L1731` → after: `L1929-L1941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R1929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L1929-L1941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L1929-L1941) · [Before (L1727-L1731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L1727-L1731)

```diff
-         children: (0, sf.jsx)(Rf.c, {
-           itemName: bf.itemName,
-           amount: bf.amount
-         })
-       })
+         toSave(xx, Hx, rx) {
+           const vx = Kx.own(rx);
+           return Ex = YK(xx, Hx, vx) ? vx : xx, Ex
+         }
+       };
+       return Kx
+     }
+ 
+     function dK(xx, Ex, Hx) {
+       return Kx => {
+         const rx = Ex.own(Hx);
+         return YK(Kx, xx, rx) ? `\u2066${`${rx}\xa0\u2192\xa0${Kx}`}\u2069` : String(Kx)
+       }
```

#### 86. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L1733-L1738` → after: `L1943-L1957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R1943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L1943-L1957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L1943-L1957) · [Before (L1733-L1738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L1733-L1738)

```diff
-     var Dt = If(730),
-       zt = If(5703),
-       ut = If(5711);
-     var Xt = If(1153),
-       ot = If(1297),
-       Ct = If(4089);
+ 
+     function GK(xx, Ex) {
+       let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Ex;
+       if ("useTouchControls" === xx) return void(0, hK.b)(Ex);
+       xx in Dx.d.get("clientEscMenuOptions") && Dx.d.setClientEscMenuOptions({
+         [xx]: Ex
+       });
+       const Kx = ZK(xx);
+       null !== Kx && tx.gameBridge.send("setChunkAddDistance", {
+         ...Kx,
+         [PK.get(xx)]: Ex
+       }), MH.j.setItem(xx, Hx)
+     }
+     var uK = Hx(6368),
+       aK = Hx(37380);
```

#### 87. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L1741` → after: `L1960-L1988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R1960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L1960-L1988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L1960-L1988) · [Before (L1741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L1741)

```diff
-       return parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--touch-hotbar-ends-spare")) >= 0
+       var xx;
+       const {
+         t: Ex
+       } = (0, fx.J)(), {
+         clientEscMenuOptions: Hx
+       } = (0, Dx.j)(["clientEscMenuOptions"]), [rx, vx] = (0, Kx.useState)(!1), [Bx, ox] = (0, Kx.useState)(!1), cx = () => {
+         vx((0, aK.q)()), ox((0, uK.e)("pixelScale"))
+       };
+       (0, Kx.useEffect)((() => (cx(), (0, aK.w)(cx))), []), (0, XH.g)("appManagerUpdated|clientEscMenuOptions", cx);
+       const Tx = Hx.pixelSmoothing && (Bx || rx) ? (0, hx.jsx)(tK, {
+         on: !Bx
+       }) : null;
+       return (0, hx.jsx)(wx.i, {
+         name: Ex("settingsMenu:pixelScale"),
+         min: 1,
+         max: 8,
+ ... (13 more added lines; see GitHub link above)
```

#### 88. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L1962` → after: `L1993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R1993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L1993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L1993) · [Before (L1962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L1962)

```diff
-         player: tf
+         on: Ex
```

#### 89. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L1964` → after: `L1995-L2008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R1995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L1995-L2008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L1995-L2008) · [Before (L1964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L1964)

```diff
-       return tf.some((ff => null !== ff && Wf.Sc.includes(ff.name)))
+       const {
+         t: Hx
+       } = (0, fx.J)();
+       return (0, hx.jsx)(Tx.ab, {
+         ariaLabel: Hx("settingsMenu:pixelScaleAutoLabel"),
+         active: Ex,
+         pressed: Ex,
+         onClick: () => {
+           Ex ? (0, uK.i)("pixelScale") : ((0, uK.b)("pixelScale"), Dx.d.setClientEscMenuOptions({
+             pixelScale: (0, Rx.getDeviceDefaultPixelScale)()
+           })), (0, aK.d)()
+         },
+         children: Hx("settingsMenu:pixelScaleAuto")
+       })
```

#### 90. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L1968-L1970` → after: `L2015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R2015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L2015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L2015) · [Before (L1968-L1970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L1968-L1970)

```diff
-       ff.creative || Of.l.getItem("LogInInventoryRedDotTutorialComplete") || (At(ff) ? (uf.f.Os("RedDotOpenInventoryIcon", !0), uf.f.Os("TouchTutorialOpenInventoryIcon", !0)) : (uf.f.Os("RedDotOpenInventoryIcon", !1), uf.f.Os("TouchTutorialOpenInventoryIcon", !1)))
-     }
-     const Vt = (0, ef.memo)((function(ff) {
+       var Ex, rx, vx;
```

#### 91. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L1972` → after: `L2017-L2020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R2017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L2017-L2020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L2017-L2020) · [Before (L1972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L1972)

```diff
-         touchKey: tf = !1
+         minChunkAddDist: ox,
+         getValue: cx,
+         onChange: Tx,
+         setApplySettingsCallback: px
```

#### 92. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L1975-L1995` → after: `L2028-L2071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R2028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L2028-L2071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L2028-L2071) · [Before (L1975-L1995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L1975-L1995)

```diff
-         (0, Mf.b)() || St(Xf.gameBridge.latest("inventory"))
-       }), []), (0, pf.c)("inventory", (ff => {
-         (0, Mf.b)() || St(ff)
-       }));
-       const If = (0, Cf.p)();
-       return (0, af.e)("toggleMenu", (ff => {
-         If.shown && (null !== ff && void 0 !== ff && ff.startsWith("inventory") && !(0, Mf.b)() && At(Xf.gameBridge.latest("inventory")) ? (Of.l.setItem("LogInInventoryRedDotTutorialComplete", !0), uf.f.Os("RedDotOpenInventoryIcon", !1), uf.f.Os("TouchTutorialOpenInventoryIcon",  … [truncated]
-       })), tf ? (0, sf.jsx)(Zf.c, {
-         icon: "backpack",
-         noaAction: "OpenInventory",
-         touchPressOn: "pointerdown",
-         onClick: () => {
-           uf.f.Os("toggleMenu", "inventory")
-         },
-         showRedDotPubSubId: "RedDotOpenInventoryIcon",
-         showTouchTutorialPubSubId: "TouchTutorialOpenInventoryIcon",
- ... (5 more removed lines; see GitHub link above)
+         let xx = !1;
+         return (0, Rx.hasUsableWebGpuAdapter)().then((async Ex => {
+           const Hx = !Ex && await (0, QK.f)();
+           xx || (dx(Ex || Hx), ax(Hx))
+         })), (0, HK.j)(Rx.featureFlags.settings.canUseShaderPacks) && (0, EK.g)().then((async Ex => {
+           const Kx = null !== Ex && await async function(xx) {
+             const [{
+               isShaderPackActive: Ex
+             }, {
+               loadPageShaderPackCompiler: Kx
+             }] = await Promise.all([Hx.e(182).then((() => Hx(9076))), Promise.all([Hx.e(104), Hx.e(175)]).then((() => Hx(9037)))]);
+             return Ex(xx, await Kx())
+           }(Ex);
+           xx || Ax(Kx)
+         })), () => {
+           xx = !0
+ ... (28 more added lines; see GitHub link above)
```

#### 93. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L1997-L2001` → after: `L2073-L2099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R2073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L2073-L2099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L2073-L2099) · [Before (L1997-L2001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L1997-L2001)

```diff
-         children: (0, sf.jsx)(Zf.c, {
-           icon: "backpack",
-           noaAction: "OpenInventory",
-           onPointerDown: ff => {
-             uf.f.Os("toggleMenu", "inventory"), ff.stopPropagation()
+         Ux = (0, ux.l)("fogChunkDistanceOverride"),
+         kx = (0, ux.l)("fogBlockDistanceOverride"),
+         Mx = !(0, KK.F)(Ux) || !(0, KK.F)(kx),
+         Jx = Mx ? "settingsMenu:showFogForcedOn" : "settingsMenu:showFog",
+         [ex, mx] = (0, NH.d)(ox),
+         [Lx, Ox] = (0, bK.e)(ox),
+         Wx = Px("settingsMenu:chunkLoadDistanceDeviceLimit"),
+         ix = Math.min(null !== (Ex = cx("chunkHorizAddDist")) && void 0 !== Ex ? Ex : ox[0], Lx),
+         [zx] = (0, Kx.useState)((() => SK("chunkHorizAddDist"))),
+         [Nx] = (0, Kx.useState)((() => SK("chunkVertAddDist"))),
+         Cx = !Mx && function(xx, Ex) {
+           return !0 === xx.showFog && xx.fogChunkDistance > Ex
+         }(Zx, ix);
+       return (0, hx.jsxs)("div", {
+         className: "SettingsMenuRightInner",
+         children: [(0, hx.jsx)(wx.i, {
+ ... (11 more added lines; see GitHub link above)
```
