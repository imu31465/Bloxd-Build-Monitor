# Changed — Bundle Modifications Report (Part 018 / 082)

- **Updated at**: `2026-12-09T00:42 JST`
- **Part**: `18 / 82` (**330** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 017](part-017.md) · [Part 019 →](part-019.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/289.js` (0b7cto.2022fe5f → i61msn.7a9e44af · continued)

- **File**: `bundles/bloxd.io/chunks/js/289.js` (64 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848)

#### 19. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L329-L350` → after: `L804-L835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L804-L835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/289.js#L804-L835) · [Before (L329-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/289.js#L329-L350)

```diff
-           jx(xx.schematicBlocks, Float32Array.from(Zx), Float32Array.from(Px), Px.length / 4), xx.needsRender = !0
-         }(xx, Ox, Wx)
-       }), [Ox, Wx]), (0, Zx.useEffect)((() => {
-         const xx = kp.current;
-         null !== xx && null !== xx.chunkGrid && (xx.chunkGrid.isVisible = op, xx.needsRender = !0)
-       }), [op, Wx]), (0, Zx.useEffect)((() => {
-         const xx = kp.current;
-         null !== xx && function(xx, px, gx) {
-           const {
-             camera: Zx
-           } = xx;
-           Zx.position.set(px.position[0], px.position[1], px.position[2]), Zx.rotation.set(px.pitch, px.heading, 0);
-           const Px = (Dx + 1) * Nx.f.Is * Math.sqrt(3);
-           Zx.maxZ = Math.max(Px, Math.hypot(...bp(px.position, Fp(Pp({
-             min: [0, 0, 0],
-             max: gx
- ... (6 more removed lines; see GitHub link above)
+         }), RP
+       }, TP = (PP, JP) => {
+         null !== JP && "error" in JP && RP.showStatus(PP, {
+           ok: !1,
+           text: [GP(JP.error)]
+         })
+       }, hP = async PP => {
+         if (null === lP || PP === lP.visibility) return;
+         (0, fP.reportAnalyticsClick)({
+           id: "lobby_manage.set_mode",
+           value: PP
+         });
+         const JP = "whitelist" === PP ? (0, CP.g)((0, CP.i)(yP.friends, sP, xP.here.map((PP => PP.name))), (0, MP.e)(sP), lP.whitelist) : [],
+           RP = await DP({
+             setVisibility: PP
+           }, (JP => ({
+ ... (16 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L352-L372` → after: `L837-L881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L837-L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/289.js#L837-L881) · [Before (L352-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/289.js#L352-L372)

```diff
-         className: "StudioHeatmapMap StudioHeatmap3D",
-         ref: fp,
-         children: [(0, ox.jsx)("canvas", {
-           className: "StudioHeatmapMapCanvas",
-           ref: zp,
-           style: {
-             width: `${sp.width}px`,
-             height: `${sp.height}px`
-           },
-           tabIndex: 0,
-           "aria-label": rx("3D heatmap"),
-           onClick: () => {
-             const xx = zp.current;
-             if (null === xx) return;
-             if (xx.focus({
-                 preventScroll: !0
- ... (5 more removed lines; see GitHub link above)
+         className: "LobbyManagePage",
+         children: [(0, rP.jsxs)("div", {
+           className: "LobbyManageBox",
+           children: [(0, rP.jsx)(pP.e, {
+             label: GP("worldSocial:whoCanJoin")
+           }), null === lP && wP && (0, rP.jsx)("div", {
+             className: "LobbyManageLoading",
+             children: (0, rP.jsx)(zP.b, {})
+           }), null === lP && !wP && (0, rP.jsx)(ZP.f, {
+             className: "SmallTextLight",
+             onClick: gP,
+             children: GP("worldSocial:loadFailed")
+           }), null !== lP && (0, rP.jsx)(BP.e, {
+             visibility: lP.visibility,
+             onPick: PP => {
+               hP(PP)
+ ... (29 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L374-L381` → after: `L883-L904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L883-L904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/289.js#L883-L904) · [Before (L374-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/289.js#L374-L381)

```diff
-           ...Vp,
-           onKeyDown: xx => {
-             if (qp && Cx.has(xx.code)) return xx.preventDefault(), void(() => {
-               const xx = zp.current;
-               null !== xx && document.pointerLockElement === xx ? (0, hx.b)() : null === xx || void 0 === xx || xx.blur()
-             })();
-             const px = Hx[xx.code];
-             return qp && void 0 !== px ? (xx.preventDefault(), void Mx(px)) : qp && (0, qx.c)("replayPlayPause", xx.code) && !(0, qx.c)("Zoom", xx.code) ? (xx.preventDefault(), void(xx.repeat || Sx())) : qp && xx.code === Bx ? (xx.preventDefault(), void Gx()) : qp && xx.code ===  … [truncated]
+           RY: async PP => {
+             (0, fP.reportAnalyticsClick)({
+               id: "lobby_manage.whitelist_add",
+               value: "field"
+             });
+             const JP = await DP({
+               whitelistAdd: [PP]
+             }, (JP => (0, CP.q)(JP, [PP], !0)));
+             return null === JP ? {
+               ok: !1,
+               error: GP("worldSocial:changeFailed")
+             } : "error" in JP ? {
+               ok: !1,
+               error: GP(JP.error)
+             } : (0, CP.l)(JP.notFound, PP) ? {
+               ok: !1,
+ ... (6 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L383-L384` → after: `L906-L941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L906-L941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/289.js#L906-L941) · [Before (L383-L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/289.js#L383-L384)

```diff
-           onFocus: () => {
-             Yp(!0)
+           statusOf: PP => RP.statusOf(`whitelist:${PP.toLowerCase()}`)
+         }), "public" === (null === lP || void 0 === lP ? void 0 : lP.visibility) && null !== xP.listing && (0, rP.jsx)(EP, {
+           manage: RP,
+           listing: xP.listing
+         })]
+       })
+     }
+ 
+     function AJ(PP) {
+       var JP;
+       let {
+         manage: RP,
+         lobbyName: AP
+       } = PP;
+       const {
+         t: sP
+ ... (20 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L386-L409` → after: `L943-L957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L943-L957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/289.js#L943-L957) · [Before (L386-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/289.js#L386-L409)

```diff
-           onBlur: () => {
-             Yp(!1), Vp.onBlur()
-           }
-         }), ap && (0, ox.jsx)("div", {
-           className: "StudioHeatmap3DUnavailable SmallTextLight",
-           children: rx("3D view isn't available in this browser.")
-         }), qp && (0, ox.jsx)("div", {
-           className: "StudioHeatmap3DCrosshair"
-         }), (0, ox.jsx)("div", {
-           className: "StudioHeatmap3DCoordinates SmallTextLight",
-           children: Wp.position.map(((xx, px) => (xx + Hp[px]).toFixed(2))).join(" ")
-         }), op && (0, ox.jsx)(mx, {
-           heading: Wp.heading,
-           pitch: Wp.pitch,
-           onViewFrom: xx => {
-             const px = Fp(xx, -1),
- ... (8 more removed lines; see GitHub link above)
+           nH: (PP, JP) => {
+             (0, fP.reportAnalyticsClick)(JP ? {
+               id: "lobby_manage.whitelist_add",
+               value: "cg"
+             } : {
+               id: "lobby_manage.whitelist_remove"
+             });
+             const AP = PP.toLowerCase();
+             GP.hold(AP, JP, RP.send(JP ? {
+               type: "whitelistAdd",
+               names: [PP]
+             } : {
+               type: "whitelistRemove",
+               name: PP
+             }, `whitelist:${AP}`))
```

#### 24. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L411-L415` → after: `L959-L973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L959-L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/289.js#L959-L973) · [Before (L411-L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/289.js#L411-L415)

```diff
-           onTurn: (xx, px) => {
-             Cp((gx => function(xx, px, gx, Zx) {
-               return Zp(xx, px, {
-                 heading: xx.heading + gx * ux,
-                 pitch: Math.max(-Kx, Math.min(Kx, xx.pitch + Zx * ux))
+           RY: async PP => {
+             (0, fP.reportAnalyticsClick)({
+               id: "lobby_manage.whitelist_add",
+               value: "field"
+             });
+             const JP = await RP.send({
+               type: "whitelistAdd",
+               names: [PP]
+             }, "whitelist-field");
+             return JP.ok ? {
+               ok: !0
+             } : {
+               ok: !1,
+               error: (0, rP.jsx)(mP.d, {
+                 text: JP.message
```

#### 25. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L417` → after: `L975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/289.js#L975) · [Before (L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/289.js#L417)

```diff
-             }(null !== gx && void 0 !== gx ? gx : tp.current.fittedView, Pp(Qp), xx, px)))
+             }
```

#### 26. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L419-L425` → after: `L977-L1060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L977-L1060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/289.js#L977-L1060) · [Before (L419-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/289.js#L419-L425)

```diff
-           onFlip: () => {
-             Cp((xx => function(xx, px) {
-               return Zp(xx, px, {
-                 heading: xx.heading + Math.PI,
-                 pitch: -xx.pitch
-               })
-             }(null !== xx && void 0 !== xx ? xx : tp.current.fittedView, Pp(Qp))))
+           statusOf: PP => RP.statusOf(`whitelist:${PP.toLowerCase()}`)
+         }), "public" === SP.visibility && null !== SP.listing && (0, rP.jsx)(EP, {
+           manage: RP,
+           listing: SP.listing
+         })]
+       })
+     }
+     var fJ = RP(7075),
+       sJ = RP(1673);
+     const SJ = /[\p{Script_Extensions=Han}\p{Script_Extensions=Hiragana}\p{Script_Extensions=Katakana}\p{Script_Extensions=Hangul}\u{3000}-\u{303F}\u{FF01}-\u{FF60}\u{FFE0}-\u{FFE6}]/u;
+     const GJ = (0, AP.memo)((function(PP) {
+       var JP;
+       let {
+         rule: RP,
+         value: AP,
+         status: fP,
+ ... (68 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L427-L438` → after: `L1062-L1084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R1062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L1062-L1084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/289.js#L1062-L1084) · [Before (L427-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/289.js#L427-L438)

```diff
-         }), null !== Op && (0, ox.jsx)("div", {
-           className: "StudioHeatmapMapReadout SmallTextLight",
-           children: null === ix ? rx("studio:heatmapBlockReadout", {
-             x: Op.x,
-             y: Op.y,
-             z: Op.z,
-             count: (0, wx.S)(Op.value)
-           }) : ix(Op.x, Op.y, Op.z, Op.value)
-         }), (0, ox.jsxs)("div", {
-           className: "StudioHeatmapMapControls",
-           children: [Vx, (0, ox.jsx)(vx.S, {
-             active: null === Tp,
+         }), "action" === RP.kind && (0, rP.jsxs)("div", {
+           className: "LobbyManageRuleInput",
+           children: [pP.length > 3 && (0, rP.jsx)(aP.c, {
+             options: pP,
+             value: {
+               value: "",
+               label: null !== zP && void 0 !== zP ? zP : jP
+             },
+             disabled: sP,
+             revealOnOpen: !0,
+             onChange: PP => {
+               gP(PP.value)
+             }
+           }), pP.length > 0 && pP.length <= 3 && pP.map((PP => (0, rP.jsx)(ZP.f, {
+             className: "SmallTextLight",
+             disabled: sP,
+ ... (7 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L440` → after: `L1086-L1124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R1086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L1086-L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/289.js#L1086-L1124) · [Before (L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/289.js#L440)

```diff
-               Cp(null)
+               gP()
+             },
+             children: null !== zP && void 0 !== zP ? zP : jP
+           })]
+         }), "names" === RP.kind && (0, rP.jsx)(lJ, {
+           names: Array.isArray(AP) ? AP : [],
+           pending: sP,
+           onAction: gP
+         }), LP]
+       })
+     }));
+ 
+     function lJ(PP) {
+       let {
+         names: JP,
+         pending: RP,
+ ... (23 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L443` → after: `L1127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R1127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L1127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/289.js#L1127) · [Before (L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/289.js#L443)

```diff
-               name: "eye"
+               name: "xmark"
```

#### 30. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L452-L456` → after: `L1196-L1197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R1196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L1196-L1197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/289.js#L1196-L1197) · [Before (L452-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/289.js#L452-L456)

```diff
-         heading: px,
-         pitch: gx,
-         onViewFrom: Px,
-         onTurn: Ux,
-         onFlip: bx
+         manage: JP,
+         rowsShown: RP
```

#### 31. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L460-L490` → after: `L1201-L1230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R1201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L1201-L1230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/289.js#L1201-L1230) · [Before (L460-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/289.js#L460-L490)

```diff
-       } = (0, lx.D)(), fx = (0, Zx.useRef)(null), zx = xp({
-         heading: px,
-         pitch: gx
-       }), kx = pp(px), sx = zp(zx, kx), ax = Mx + Gx + 2, wx = Vx.flatMap((xx => [1, -1].map((px => {
-         const gx = Fp(xx.direction, px);
-         return {
-           ...xx,
-           sign: px,
-           direction: gx,
-           endX: ax + fp(gx, kx) * Mx,
-           endY: ax - fp(gx, sx) * Mx,
-           depth: fp(gx, zx)
-         }
-       })))).sort(((xx, px) => px.depth - xx.depth));
-       return (0, ox.jsxs)("svg", {
-         className: "StudioHeatmap3DGizmo",
- ... (15 more removed lines; see GitHub link above)
+       } = (0, vP.A)(), SP = (0, HP.l)("hiddenPlayerNames"), {
+         rules: GP
+       } = JP.state, lP = IP(), wP = PP => {
+         const JP = lP.get(PP.key);
+         return void 0 === JP ? PP.value : JP
+       }, gP = IJ(GP, wP), [jP] = (0, AP.useState)((() => gJ(gP).map((PP => PP.key)))), yP = RP === 1 / 0 ? null : new Set(jP.slice(0, RP)), zP = PP => null === yP || yP.has(PP.key), {
+         hold: xP
+       } = lP, LP = (0, AP.useCallback)(((PP, RP) => {
+         (0, fP.reportAnalyticsClick)({
+           id: "lobby_manage.set_rule",
+           value: PP.key
+         });
+         const AP = JP.send({
+           type: "setRule",
+           key: PP.key,
+           value: RP
+ ... (14 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L493-L502` → after: `L1281-L1283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R1281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L1281-L1283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/289.js#L1281-L1283) · [Before (L493-L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/289.js#L493-L502)

```diff
-         onPointerMove: xx => {
-           const px = fx.current;
-           if (null === px || px.pointerId !== xx.pointerId) return;
-           const gx = xx.clientX - px.x,
-             Zx = xx.clientY - px.y;
-           px.x = xx.clientX, px.y = xx.clientY, px.travel += Math.abs(gx) + Math.abs(Zx), px.travel >= ix && Ux(gx, Zx)
-         },
-         onPointerUp: xx => {
-           const px = fx.current;
-           fx.current = null, null === px || px.pointerId !== xx.pointerId || px.travel >= ix || (null !== px.side ? Px(px.side) : px.isOnMiddle && bx())
+         joining: {
+           icon: "door-open",
+           title: "lobbyManage:joining"
```

#### 33. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L504-L505` → after: `L1285-L1287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R1285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L1285-L1287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/289.js#L1285-L1287) · [Before (L504-L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/289.js#L504-L505)

```diff
-         onPointerCancel: () => {
-           fx.current = null
+         rules: {
+           icon: "list",
+           title: "lobbyManage:rules"
```

#### 34. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L507-L554` → after: `L1289-L1334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R1289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L1289-L1334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/289.js#L1289-L1334) · [Before (L507-L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/289.js#L507-L554)

```diff
-         children: [wx.map(((xx, px) => {
-           const gx = xx.sign > 0;
-           return (0, ox.jsxs)("g", {
-             children: [(0, ox.jsx)("line", {
-               x1: ax,
-               y1: ax,
-               x2: xx.endX,
-               y2: xx.endY,
-               stroke: xx.colour,
-               strokeOpacity: gx ? 1 : .5,
-               strokeWidth: 2,
-               strokeLinecap: "round"
-             }), (0, ox.jsx)("circle", {
-               className: "StudioHeatmap3DGizmoEnd",
-               "data-end": px,
-               cx: xx.endX,
- ... (32 more removed lines; see GitHub link above)
+         leaderboard: {
+           icon: "trophy",
+           title: "lobbyManage:leaderboard"
+         }
+       },
+       yJ = 5,
+       zJ = (0, AP.memo)((function(PP) {
+         let {
+           page: JP,
+           manage: RP,
+           leaderboard: fP,
+           focusRequest: sP,
+           onFocused: SP,
+           ruleRowsShown: GP
+         } = PP;
+         return "leaderboard" === JP ? (0, rP.jsx)(AP.Suspense, {
+ ... (30 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L560` → after: `L1340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R1340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L1340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/289.js#L1340) · [Before (L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/289.js#L560)

```diff
-       var px, gx, Zx;
+       var JP;
```

#### 36. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L562-L590` → after: `L1342-L1420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R1342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L1342-L1420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/289.js#L1342-L1420) · [Before (L562-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/289.js#L562-L590)

```diff
-         chunkGridOrigin: Px,
-         camera: Ux
-       } = xx;
-       if (null === Px) return;
-       const bx = [Ux.position.x, Ux.position.y, Ux.position.z],
-         Fx = [0, 2].map((xx => Math.floor((bx[xx] + Px[xx]) / Nx.f.Is))),
-         fx = xx.chunkGridCentre;
-       if (null !== fx && fx.every(((xx, px) => xx === Fx[px]))) return;
-       const sx = null === (px = null === (gx = xx.chunkGrid) || void 0 === gx ? void 0 : gx.isVisible) || void 0 === px || px;
-       null === (Zx = xx.chunkGrid) || void 0 === Zx || Zx.dispose();
-       const [wx, lx] = [0, 2].map(((xx, px) => {
-         const gx = [];
-         for (let Zx = Fx[px] - Dx; Zx <= Fx[px] + Dx + 1; Zx++) gx.push(Zx * Nx.f.Is - Px[xx]);
-         return gx
-       })), Ix = -Px[1], cx = [];
-       for (const zx of lx) cx.push([new kx.rN(wx[0], Ix, zx), new kx.rN(wx[wx.length - 1], Ix, zx)]);
- ... (13 more removed lines; see GitHub link above)
+         t: RP
+       } = (0, vP.A)(), {
+         pages: sP,
+         landing: SP
+       } = PP, lP = (0, AP.useRef)(null), wP = (0, AP.useRef)(null), IP = (0, AP.useRef)(null), gP = (0, AP.useRef)(new Map), [yP, zP] = (0, AP.useState)(null), HP = (0, AP.useRef)(yP), ZP = (0, AP.useRef)(0), [nP, DP] = (0, AP.useState)(sP[0]), TP = null !== yP && void 0 !== yP ? … [truncated]
+         const JP = gJ(IJ(PP.manage.state.rules, (PP => PP.value)));
+         return Math.max(1, Math.ceil(JP.length / yJ))
+       })), iP = aP.flatMap((PP => "rules" === PP ? Array(YP).fill(PP) : [PP])), WP = function(PP, JP) {
+         const [RP, fP] = (0, AP.useState)(PP), sP = RP >= JP;
+         return sP && RP !== 1 / 0 && fP(1 / 0), (0, AP.useLayoutEffect)((() => {
+           if (sP) return;
+           let PP = !0;
+           return (0, LP.g)().then((() => {
+             PP && fP((PP => PP + 1))
+           })), () => {
+             PP = !1
+ ... (63 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L592-L593` → after: `L1422-L1492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R1422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L1422-L1492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/289.js#L1422-L1492) · [Before (L592-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/289.js#L592-L593)

```diff
-         return gx
-       }(px, Zx), 16, !0), xx.Mgx("color", gx, 4, !0), xx.isVisible = Zx > 0
+       }), []), (0, AP.useLayoutEffect)((() => {
+         const PP = IP.current,
+           JP = null === PP || void 0 === PP ? void 0 : PP.querySelector(".SegmentedToggleOptionSelected");
+         JP && (PP.scrollLeft = Math.min(JP.offsetLeft, Math.max(PP.scrollLeft, JP.offsetLeft + JP.offsetWidth - PP.clientWidth)))
+       }), [TP]);
+       return (0, rP.jsxs)("div", {
+         ref: lP,
+         className: "MenuBody LobbyManageBody",
+         onScroll: () => {
+           null === HP.current ? eP() : Math.abs(lP.current.scrollTop - ZP.current) > 1 && dP()
+         },
+         onClick: PP => {
+           var JP;
+           null !== (JP = IP.current) && void 0 !== JP && JP.contains(PP.target) || dP()
+         },
+         onFocus: PP => {
+ ... (55 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L597-L609` → after: `L1496-L1498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R1496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L1496-L1498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/289.js#L1496-L1498) · [Before (L597-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/289.js#L597-L609)

```diff
-       const {
-         camera: px,
-         translucent: gx
-       } = xx, Zx = [px.position.x, px.position.y, px.position.z], Px = xx.translucentSortedFrom;
-       if (null !== Px && Math.hypot(Zx[0] - Px[0], Zx[1] - Px[1], Zx[2] - Px[2]) < yx) return;
-       xx.translucentSortedFrom = Zx;
-       const Ux = new Float64Array(gx.count),
-         bx = new Uint32Array(gx.count);
-       for (let zx = 0; zx < gx.count; zx++) {
-         const xx = gx.NI[3 * zx] - Zx[0],
-           px = gx.NI[3 * zx + 1] - Zx[1],
-           Px = gx.NI[3 * zx + 2] - Zx[2];
-         Ux[zx] = xx * xx + px * px + Px * Px, bx[zx] = zx
+       return void 0 === (null === PP || void 0 === PP ? void 0 : PP.page) ? null : {
+         page: PP.page,
+         seq: PP.seq
```

#### 39. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L628` → after: `L1503-L1556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R1503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L1503-L1556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/289.js#L1503-L1556) · [Before (L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/289.js#L628)

```diff
-       return [Math.sin(xx.heading) * Math.cos(xx.pitch), -Math.sin(xx.pitch), Math.cos(xx.heading) * Math.cos(xx.pitch)]
+       let {
+         leaderboard: JP
+       } = PP;
+       const RP = function() {
+           const PP = (0, lP.j)("lobbyManage"),
+             [JP, RP] = (0, AP.useReducer)((PP => PP + 1), 0),
+             [fP] = (0, AP.useState)((() => new wP.e(RP)));
+           return (0, AP.useEffect)((() => {
+             const PP = fP.nextDeadline();
+             if (null === PP) return;
+             const JP = setTimeout((() => {
+               fP.expire(Date.now()), RP()
+             }), Math.max(0, PP - Date.now()));
+             return () => {
+               clearTimeout(JP)
+             }
+ ... (38 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L632` → after: `L1571-L1593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R1571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L1571-L1593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/289.js#L1571-L1593) · [Before (L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/289.js#L632)

```diff
-       return [Math.cos(xx), 0, -Math.sin(xx)]
+       const JP = ++GP;
+       return new Promise((RP => {
+         const GP = JP => {
+             lP(), clearTimeout(wP), !1 === (null === JP || void 0 === JP ? void 0 : JP.ok) && (0, AP.reportAnalyticsClick)({
+               id: "lobby_manage.refused",
+               value: PP.type
+             }), RP(JP)
+           },
+           lP = fP.b.subscribe("lobbyManage", (PP => {
+             const RP = function(PP, JP) {
+               var RP;
+               return null !== (RP = null === PP || void 0 === PP ? void 0 : PP.results.find((PP => PP.requestId === JP))) && void 0 !== RP ? RP : null
+             }(PP, JP);
+             null !== RP && GP(RP)
+           })),
+           wP = setTimeout((() => {
+ ... (7 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L636-L653` → after: `L1664-L1672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R1664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L1664-L1672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/289.js#L1664-L1672) · [Before (L636-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/289.js#L636-L653)

```diff
-       let Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
-         heading: Wx,
-         pitch: tx
-       };
-       const Px = [xx.max[0] - xx.min[0], xx.max[1] - xx.min[1], xx.max[2] - xx.min[2]],
-         Ux = xp(Zx),
-         bx = pp(Zx.heading),
-         Fx = zp(Ux, bx),
-         fx = Math.tan(gx / 2),
-         zx = fx * px;
-       let kx = 1;
-       for (const sx of [-Px[0] / 2, Px[0] / 2])
-         for (const xx of [-Px[1] / 2, Px[1] / 2])
-           for (const px of [-Px[2] / 2, Px[2] / 2]) {
-             const gx = [sx, xx, px],
-               Zx = fp(gx, Ux);
- ... (2 more removed lines; see GitHub link above)
+       const AP = PP.filter((PP => PP.name !== JP)),
+         fP = AP.filter((PP => "none" === PP.role)).sort(((PP, JP) => JP.at - PP.at)),
+         sP = AP.filter((PP => "none" !== PP.role)).sort(((PP, JP) => RP.indexOf(PP.role) - RP.indexOf(JP.role) || JP.at - PP.at));
+       return [...PP.some((PP => PP.name === JP)) && null !== JP ? [JP] : [], ...[...fP, ...sP].map((PP => PP.name))]
+     }
+ 
+     function sP(PP, JP) {
+       const RP = PP.banned.map((PP => PP.name)),
+         AP = new Set(RP);
```

#### 42. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L655-L657` → after: `L1674-L1676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R1674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L1674-L1676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/289.js#L1674-L1676) · [Before (L655-L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/289.js#L655-L657)

```diff
-         position: bp([xx.min[0] + Px[0] / 2, xx.min[1] + Px[1] / 2, xx.min[2] + Px[2] / 2], Fp(Ux, -kx * Ox)),
-         heading: Zx.heading,
-         pitch: Zx.pitch
+         here: fP(PP.here, JP, PP.roles.map((PP => PP.role))),
+         away: PP.away.filter((PP => !AP.has(PP.name))).map((PP => PP.name)),
+         banned: RP
```

#### 43. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L662-L665` → after: `L1681-L1687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R1681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L1681-L1687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/289.js#L1681-L1687) · [Before (L662-L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/289.js#L662-L665)

```diff
-       const Zx = Up(xx),
-         Px = Up(gx),
-         Ux = bp(xx.position, Fp(px, -1)),
-         bx = [0, 1, 2].reduce(((xx, px) => bp(xx, Fp(Px[px], fp(Ux, Zx[px])))), [0, 0, 0]);
+       const AP = new Set([...PP.here, ...PP.away, ...PP.banned]),
+         fP = sP(JP, RP),
+         SP = JP => {
+           const RP = fP[JP].filter((PP => !AP.has(PP)));
+           for (const PP of RP) AP.add(PP);
+           return [...PP[JP], ...RP]
+         };
```

#### 44. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L667-L669` → after: `L1689-L1691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R1689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L1689-L1691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/289.js#L1689-L1691) · [Before (L667-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/289.js#L667-L669)

```diff
-         position: bp(px, bx),
-         heading: gx.heading,
-         pitch: gx.pitch
+         here: SP("here"),
+         away: SP("away"),
+         banned: SP("banned")
```

#### 45. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L673-L674` → after: `L1695-L1712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R1695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L1695-L1712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/289.js#L1695-L1712) · [Before (L673-L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/289.js#L673-L674)

```diff
-     function Pp(xx) {
-       return Fp(bp(xx.min, xx.max), .5)
+     function GP(PP, JP) {
+       const RP = PP.here.find((PP => PP.name === JP));
+       if (RP) return {
+         section: "here",
+         player: RP
+       };
+       const AP = PP.banned.find((PP => PP.name === JP));
+       if (AP) return {
+         section: "banned",
+         bannedAt: AP.at
+       };
+       const fP = PP.away.find((PP => PP.name === JP));
+       return fP ? {
+         section: "away",
+         player: fP
+       } : {
+ ... (2 more added lines; see GitHub link above)
```

#### 46. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L678-L680` → after: `L1724-L1725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R1724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L1724-L1725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/289.js#L1724-L1725) · [Before (L678-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/289.js#L678-L680)

```diff
-       const px = xp(xx),
-         gx = pp(xx.heading);
-       return [px, gx, zp(px, gx)]
+       const JP = PP.can.roles.filter((JP => "none" !== JP || "none" !== PP.role));
+       return JP.some((JP => JP !== PP.role)) ? JP : []
```

#### 47. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L684` → after: `L1729-L1744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R1729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L1729-L1744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/289.js#L1729-L1744) · [Before (L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/289.js#L684)

```diff
-       return [xx[0] + px[0], xx[1] + px[1], xx[2] + px[2]]
+       if ("banned" === PP.section) return {
+         ...lP,
+         unban: !0
+       };
+       if ("gone" === PP.section) return lP;
+       const {
+         player: RP
+       } = PP, AP = "here" === PP.section, fP = wP(RP), sP = AP && JP && null !== RP.gamemode && RP.can.gamemode;
+       return {
+         gamemode: sP,
+         roles: fP,
+         fixedRole: 0 !== fP.length || "none" === RP.role && !sP ? null : RP.role,
+         kick: AP && RP.can.kick,
+         ban: RP.can.ban,
+         unban: !1
+       }
```

#### 48. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L688` → after: `L1748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R1748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L1748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/289.js#L1748) · [Before (L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/289.js#L688)

```diff
-       return [xx[0] * px, xx[1] * px, xx[2] * px]
+       return PP.here.filter((PP => PP.name !== JP && "none" === PP.role && PP.can.kick)).length
```

#### 49. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L691-L692` → after: `L1764-L1822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R1764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L1764-L1822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/289.js#L1764-L1822) · [Before (L691-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/289.js#L691-L692)

```diff
-     function fp(xx, px) {
-       return xx[0] * px[0] + xx[1] * px[1] + xx[2] * px[2]
+     function gP(PP) {
+       let {
+         label: JP,
+         icon: RP,
+         placeholder: fP,
+         onSubmit: gP
+       } = PP;
+       const jP = (0, AP.useRef)(null),
+         [vP, yP] = (0, AP.useState)(""),
+         [zP, pP] = (0, AP.useState)("Enter"),
+         [xP, LP] = (0, AP.useState)(null);
+       (0, AP.useEffect)((() => {
+         if ("Success" !== zP && "Error" !== zP) return;
+         const PP = setTimeout((() => {
+           "Success" === zP && jP.current && (jP.current.value = "", yP("")), pP("Enter")
+         }), "Success" === zP ? 1e3 : 4e3);
+ ... (43 more added lines; see GitHub link above)
```

#### 50. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L695-L696` → after: `L1843-L1894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R1843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L1843-L1894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/289.js#L1843-L1894) · [Before (L695-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/289.js#L695-L696)

```diff
-     function zp(xx, px) {
-       return [xx[1] * px[2] - xx[2] * px[1], xx[2] * px[0] - xx[0] * px[2], xx[0] * px[1] - xx[1] * px[0]]
+     function gP(PP) {
+       let {
+         visibility: JP,
+         onPick: RP
+       } = PP;
+       const {
+         t: fP
+       } = (0, SP.A)(), gP = (0, AP.useRef)([]);
+       return (0, lP.jsx)("div", {
+         className: "WorldSocialTiles",
+         role: "group",
+         "aria-label": fP("worldSocial:whoCanJoin"),
+         children: IP.map(((PP, AP) => {
+           const SP = PP === JP;
+           return (0, lP.jsxs)("button", {
+             ref: PP => {
+ ... (36 more added lines; see GitHub link above)
```

#### 51. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L699` → after: `L1897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R1897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L1897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/289.js#L1897) · [Before (L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/289.js#L699)

```diff
-   40247: (xx, px, gx) => {
+   40606: (PP, JP, RP) => {
```

#### 52. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L701-L712` → after: `L1899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R1899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L1899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/289.js#L1899) · [Before (L701-L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/289.js#L701-L712)

```diff
-       A: () => cx,
-       C: () => kx,
-       G: () => fx,
-       H: () => sx,
-       d: () => Zx,
-       g: () => Px,
-       k: () => Nx,
-       l: () => wx,
-       o: () => Fx,
-       r: () => Ix,
-       u: () => ax,
-       y: () => zx
+       b: () => GP
```

#### 53. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L714-L717` → after: `L1901-L1904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R1901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L1901-L1904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/289.js#L1901-L1904) · [Before (L714-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/289.js#L714-L717)

```diff
-     const Zx = Math.PI / 2 - .001,
-       Px = .0066 * Math.PI / 180,
-       Ux = 2 * Math.PI,
-       bx = 1e-9;
+     var AP = RP(1442),
+       fP = RP(4756),
+       sP = RP(5937),
+       SP = RP(1536);
```

#### 54. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L719-L720` → after: `L1906-L1943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R1906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L1906-L1943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/289.js#L1906-L1943) · [Before (L719-L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/289.js#L719-L720)

```diff
-     function Fx(xx, px) {
-       px.heading = xx.heading, px.pitch = xx.pitch
+     function GP(PP) {
+       let {
+         cg: JP,
+         children: RP,
+         ...GP
+       } = PP;
+       const {
+         t: lP
+       } = (0, AP.A)();
+       return (0, SP.jsx)("div", {
+         className: "WhitelistTickRow",
+         onClick: () => {
+           JP.onChange(!JP.on)
+         },
+         children: (0, SP.jsx)(fP.c, {
+           ...GP,
+ ... (22 more added lines; see GitHub link above)
```

#### 55. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L724-L725` → after: `L2047-L2057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R2047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L2047-L2057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/289.js#L2047-L2057) · [Before (L724-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/289.js#L724-L725)

```diff
-       const gx = px - xx;
-       return gx - Ux * Math.floor((gx + Math.PI) / Ux)
+       var RP;
+       return {
+         isError: !1,
+         name: PP,
+         ranks: [...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : []],
+         cosmetics: null !== JP && void 0 !== JP ? JP : {},
+         nameColour: null !== (RP = null === JP || void 0 === JP ? void 0 : JP.nameColour) && void 0 !== RP ? RP : AP.b,
+         location: {
+           status: "offline"
+         }
+       }
```

#### 56. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L728-L729` → after: `L2060-L2103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R2060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L2060-L2103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/289.js#L2060-L2103) · [Before (L728-L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/289.js#L728-L729)

```diff
-     function zx(xx, px, gx) {
-       return xx + fx(xx, px) * gx
+     function jP(PP) {
+       let {
+         player: JP,
+         isFriend: RP = !1,
+         status: AP,
+         showLocation: lP = void 0 === AP,
+         cg: gP,
+         onSendFriendRequest: jP,
+         actions: vP,
+         zIndex: yP
+       } = PP;
+       const {
+         t: zP
+       } = (0, fP.A)();
+       let pP = AP;
+       null !== gP && void 0 !== gP && gP.on && (pP = (0, IP.jsxs)(IP.Fragment, {
+ ... (28 more added lines; see GitHub link above)
```

#### 57. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L733-L735` → after: `L2107-L2132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R2107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L2107-L2132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/289.js#L2107-L2132) · [Before (L733-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/289.js#L733-L735)

```diff
-       if (!Number.isFinite(xx)) return xx;
-       const px = xx - Ux * Math.floor(xx / Ux);
-       return px < Ux ? px : 0
+       let {
+         row: JP,
+         cg: RP,
+         canInvite: AP,
+         invited: sP,
+         onInvite: SP,
+         zIndex: GP
+       } = PP;
+       const {
+         t: wP
+       } = (0, fP.A)(), gP = "online" === JP.place ? lP.c : lP.f;
+       return (0, IP.jsx)(jP, {
+         player: JP.friend,
+         isFriend: !0,
+         status: "here" === JP.place ? wP("worldSocial:inThisWorld") : void 0,
+         showLocation: !0,
+ ... (10 more added lines; see GitHub link above)
```

#### 58. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L738-L739` → after: `L2145-L2153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R2145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L2145-L2153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/289.js#L2145-L2153) · [Before (L738-L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/289.js#L738-L739)

```diff
-     function sx(xx, px) {
-       return xx + fx(xx, px)
+     function SP(PP) {
+       const JP = {
+         lobbyName: PP,
+         answer: null,
+         response: fP.e.getSocialSettings(PP)
+       };
+       return JP.response.then((PP => {
+         JP.answer = PP
+       })), JP
```

#### 59. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L743` → after: `L2158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R2158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L2158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/289.js#L2158) · [Before (L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/289.js#L743)

```diff
-       return xx < .5 ? 4 * xx * xx * xx : 1 - (-2 * xx + 2) ** 3 / 2
+       GP.set(PP.lobbyName, PP)
```

#### 60. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L747` → after: `L2162-L2252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R2162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L2162-L2252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/289.js#L2162-L2252) · [Before (L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/289.js#L747)

```diff
-       return Math.max(-Zx, Math.min(Zx, xx))
+       const [JP] = (0, AP.useState)((() => function(PP) {
+         var JP;
+         const RP = null !== (JP = GP.get(PP)) && void 0 !== JP ? JP : null;
+         return null !== RP && void 0 !== RP && RP.answer && "error" in RP.answer ? null : RP
+       }(PP))), [RP, SP] = (0, AP.useState)((() => null !== JP && void 0 !== JP && JP.answer && "settings" in JP.answer ? JP.answer.settings : null)), [lP, wP] = (0, AP.useState)(!0), [IP, gP] = (0, AP.useState)(null !== RP), jP = (0, AP.useRef)(RP);
+       jP.current = RP;
+       const vP = (0, AP.useRef)(0),
+         yP = (0, AP.useRef)(0),
+         zP = (0, AP.useRef)(!1),
+         pP = (0, AP.useRef)(!0),
+         xP = (0, AP.useCallback)((async JP => {
+           const RP = ++vP.current,
+             AP = await (null !== JP && void 0 !== JP ? JP : fP.e.getSocialSettings(PP));
+           pP.current && RP === vP.current && (gP(!0), wP(!1), "error" in AP || SP(AP.settings))
+         }), [PP]),
+         LP = (0, AP.useCallback)((() => {
+ ... (75 more added lines; see GitHub link above)
```

#### 61. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L751-L752` → after: `L2256-L2269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R2256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L2256-L2269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/289.js#L2256-L2269) · [Before (L751-L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/289.js#L751-L752)

```diff
-       const Zx = Math.cos(px);
-       return gx[0] = Zx * Math.sin(xx), gx[1] = -Math.sin(px), gx[2] = Zx * Math.cos(xx), gx
+       const fP = [],
+         sP = [],
+         SP = [];
+       for (const GP of PP) !GP.isError && GP.name && ("inGame" === GP.location.status && GP.location.inLobbyName === JP || AP(RP, GP.name) ? sP.push({
+         friend: GP,
+         place: "here"
+       }) : "offline" === GP.location.status ? SP.push({
+         friend: GP,
+         place: "offline"
+       }) : fP.push({
+         friend: GP,
+         place: "online"
+       }));
+       return [...fP, ...sP, ...SP]
```

#### 62. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L755-L757` → after: `L2272-L2276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R2272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L2272-L2276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/289.js#L2272-L2276) · [Before (L755-L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/289.js#L755-L757)

```diff
-     function lx(xx, px, gx, Zx) {
-       const Px = Math.sqrt(xx * xx + gx * gx);
-       return Px < bx && Math.abs(px) < bx || (Px >= bx && (Zx.heading = Math.atan2(xx, gx)), Zx.pitch = wx(Math.atan2(-px, Px) + 0)), Zx
+     function sP(PP, JP, RP) {
+       const fP = [],
+         sP = PP.flatMap((PP => "here" === PP.place ? [PP.friend.name] : []));
+       for (const SP of [...sP, ...JP]) AP(fP, SP) || AP(RP, SP) || fP.push(SP);
+       return fP
```

#### 63. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L761` → after: `L2280-L2288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R2280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L2280-L2288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/289.js#L2280-L2288) · [Before (L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/289.js#L761)

```diff
-       return lx(xx[0], xx[1], xx[2], px)
+       return null === PP || void 0 === PP || !PP.canManage || AP(PP.whitelist, JP) ? "none" : "whitelist" === PP.visibility ? "required" : "quiet"
+     }
+ 
+     function GP(PP) {
+       if (null === PP) return !0;
+       const {
+         visibility: JP
+       } = PP;
+       return "public" === JP || "unlisted" === JP || "whitelist" === JP && PP.canManage
```

#### 64. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L765` → after: `L2292-L2340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R2292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L2292-L2340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/289.js#L2292-L2340) · [Before (L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/289.js#L765)

```diff
-       return lx(px[0] - xx[0], px[1] - xx[1], px[2] - xx[2], gx)
+       if (RP) {
+         const RP = JP.filter((JP => !AP(PP.whitelist, JP)));
+         return {
+           ...PP,
+           whitelist: [...PP.whitelist, ...RP]
+         }
+       }
+       return {
+         ...PP,
+         whitelist: PP.whitelist.filter((PP => !AP(JP, PP)))
+       }
+     }
+ 
+     function wP(PP, JP) {
+       const RP = [];
+       for (let AP = 0; AP < PP.length; AP += JP) RP.push(PP.slice(AP, AP + JP));
+ ... (33 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/290.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/290.js` (38 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b)

#### 1. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/290.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/290.js#L4-L7)

```diff
-   45048: (xx, px, gx) => {
-     gx.d(px, {
-       b: () => fx,
-       c: () => Fx
+   44376: (PP, JP, RP) => {
+     RP.r(JP), RP.d(JP, {
+       default: () => UP
```

#### 2. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L9-L16` → after: `L8-L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L8-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/290.js#L8-L66) · [Before (L9-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/290.js#L9-L16)

```diff
-     var Zx = gx(39699),
-       Px = gx(1429),
-       Ux = gx(39722),
-       bx = gx(1526);
- 
-     function Fx(xx) {
-       return `AchievementDifficulty-${xx}`
-     }
+     RP(8514);
+     var AP = RP(71),
+       fP = RP(44379),
+       sP = RP(44638),
+       SP = RP(44754),
+       GP = RP(44799),
+       lP = RP(44819),
+       wP = RP(41084),
+       IP = RP(40965),
+       gP = RP(44952),
+       jP = RP(45005),
+       vP = (RP(45029), RP(433)),
+       yP = RP(898),
+       zP = RP(1442),
+       pP = RP(16),
+       xP = RP(4940),
+ ... (43 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L20-L21` → after: `L70-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L70-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/290.js#L70-L80) · [Before (L20-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/290.js#L20-L21)

```diff
-         difficulty: px,
-         labelShown: gx = !0
+         heatmap: JP,
+         scale: RP,
+         fullyOpaqueFrom: XP,
+         bounds: kP,
+         fitBounds: qP,
+         schematic: eP,
+         controls: dP,
+         onStepTime: KP,
+         onShowAllTime: BP,
+         onTogglePlaying: QP,
+         getReadout: MP = null
```

#### 4. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L25-L36` → after: `L84-L445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L84-L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/290.js#L84-L445) · [Before (L25-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/290.js#L25-L36)

```diff
-       } = (0, Px.D)(), zx = Zx.g.indexOf(px) + 1;
-       return (0, bx.jsxs)("span", {
-         className: `AchievementDifficultyPips ${Fx(px)}`,
-         children: [(0, bx.jsx)("span", {
-           className: "AchievementDifficultyPipRow",
-           "aria-hidden": !0,
-           children: Zx.g.map(((xx, px) => (0, bx.jsx)("span", {
-             className: px < zx ? "AchievementDifficultyPip Filled" : "AchievementDifficultyPip"
-           }, xx)))
-         }), (0, bx.jsx)("span", {
-           className: gx ? "AchievementDifficultyLabel" : "VisuallyHidden",
-           children: (0, Ux.j)(fx, px)
+       } = (0, zP.A)(), {
+         clientEscMenuOptions: sJ
+       } = (0, pP.q)(["clientEscMenuOptions"]), lJ = (0, AP.useRef)(null), wJ = (0, AP.useRef)(null), IJ = (0, AP.useRef)(null), gJ = (0, xP.b)(lJ), [jJ, vJ] = (0, AP.useState)(!1), [yJ, zJ] = (0, AP.useState)(!1), [pJ, xJ] = (0, AP.useState)(!0), LJ = (0, AP.useRef)(!1), [HJ, ZJ] … [truncated]
+       mJ[0] === WJ[0] && mJ[1] === WJ[1] && mJ[2] === WJ[2] || (OJ(WJ), null !== YJ && iJ({
+         ...YJ,
+         position: SJ(YJ.position, SJ(mJ, GJ(WJ, -1)))
+       }));
+       const rJ = (0, AP.useMemo)((() => function(PP) {
+           return [PP.max[0] - PP.min[0] + 1, PP.max[1] - PP.min[1] + 1, PP.max[2] - PP.min[2] + 1]
+         }(kP)), [kP]),
+         XJ = (0, AP.useMemo)((() => function(PP, JP) {
+           const RP = [],
+             AP = [];
+           for (const [fP, sP] of Object.entries(PP.frequencies)) {
+             const PP = Number(fP);
+             for (const [fP, SP] of Object.entries(sP)) {
+ ... (346 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L52-L54` → after: `L452-L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L452-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/290.js#L452-L456) · [Before (L52-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/290.js#L52-L54)

```diff
-         value: px,
-         target: gx,
-         compact: Zx = !1
+         heading: JP,
+         pitch: RP,
+         onViewFrom: fP,
+         onTurn: sP,
+         onFlip: SP
```

#### 6. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L57-L78` → after: `L459-L553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L459-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/290.js#L459-L553) · [Before (L57-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/290.js#L57-L78)

```diff
-         t: Fx,
-         selectedLanguage: fx
-       } = (0, Ux.D)(), zx = Fx("achievements:progress", {
-         value: px.toLocaleString(fx.code),
-         target: gx.toLocaleString(fx.code)
-       });
-       return (0, bx.jsxs)("div", {
-         className: Px()("AchievementProgress", {
-           Compact: Zx
-         }),
-         children: [(0, bx.jsx)("div", {
-           className: "AchievementProgressBar",
-           role: "progressbar",
-           "aria-valuemin": 0,
-           "aria-valuemax": gx,
-           "aria-valuenow": px,
- ... (6 more removed lines; see GitHub link above)
+         t: GP
+       } = (0, zP.A)(), lP = (0, AP.useRef)(null), wP = PJ({
+         heading: JP,
+         pitch: RP
+       }), IP = JJ(JP), gP = wJ(wP, IP), jP = KP + BP + 2, vP = dP.flatMap((PP => [1, -1].map((JP => {
+         const RP = GJ(PP.direction, JP);
+         return {
+           ...PP,
+           sign: JP,
+           direction: RP,
+           endX: jP + lJ(RP, IP) * KP,
+           endY: jP - lJ(RP, gP) * KP,
+           depth: lJ(RP, wP)
+         }
+       })))).sort(((PP, JP) => JP.depth - PP.depth));
+       return (0, hP.jsxs)("svg", {
+ ... (79 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L99-L102` → after: `L560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/290.js#L560) · [Before (L99-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/290.js#L99-L102)

```diff
-       let {
-         rarity: px,
-         className: gx
-       } = xx;
+       var JP, RP, AP;
```

#### 8. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L104-L112` → after: `L562-L582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L562-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/290.js#L562-L582) · [Before (L104-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/290.js#L104-L112)

```diff
-         t: Zx,
-         selectedLanguage: zx
-       } = (0, Ux.D)();
-       return (0, fx.jsxs)("span", {
-         className: Px()("AchievementRarityLabel", `AchievementRarity-${px.tier}`, gx),
-         children: [(0, fx.jsx)(bx.b, {
-           name: "gem"
-         }), (0, Fx.q)(Zx, zx.code, px)]
-       })
+         chunkGridOrigin: fP,
+         camera: sP
+       } = PP;
+       if (null === fP) return;
+       const SP = [sP.position.x, sP.position.y, sP.position.z],
+         GP = [0, 2].map((PP => Math.floor((SP[PP] + fP[PP]) / yP.d.hg))),
+         lP = PP.chunkGridCentre;
+       if (null !== lP && lP.every(((PP, JP) => PP === GP[JP]))) return;
+       const gP = null === (JP = null === (RP = PP.chunkGrid) || void 0 === RP ? void 0 : RP.isVisible) || void 0 === JP || JP;
+       null === (AP = PP.chunkGrid) || void 0 === AP || AP.dispose();
+       const [vP, zP] = [0, 2].map(((PP, JP) => {
+         const RP = [];
+         for (let AP = GP[JP] - oP; AP <= GP[JP] + oP + 1; AP++) RP.push(AP * yP.d.hg - fP[PP]);
+         return RP
+       })), pP = -fP[1], xP = [];
+       for (const wP of zP) xP.push([new IP.Cy(vP[0], pP, wP), new IP.Cy(vP[vP.length - 1], pP, wP)]);
+ ... (5 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L133-L145` → after: `L585-L593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L585-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/290.js#L585-L593) · [Before (L133-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/290.js#L133-L145)

```diff
-     function bx(xx) {
-       var px, gx;
-       const Zx = xx.filter((xx => null !== xx.unlockedAt)),
-         Px = null !== (px = Zx.at(-1)) && void 0 !== px ? px : xx[0],
-         Ux = null !== (gx = xx.slice(null === Px.unlockedAt ? 0 : xx.indexOf(Px) + 1).find((xx => null === xx.unlockedAt))) && void 0 !== gx ? gx : null,
-         bx = Zx.filter((xx => xx.toClaim));
-       return {
-         key: xx[0].key,
-         tiers: xx,
-         face: Px,
-         next: Ux,
-         toClaim: bx
-       }
+     function VP(PP, JP, RP, AP) {
+       PP.zAP("matrix", function(PP, JP) {
+         const RP = new Float32Array(16 * JP);
+         for (let AP = 0; AP < JP; AP++) {
+           const JP = 16 * AP;
+           RP[JP] = 1, RP[JP + 5] = 1, RP[JP + 10] = 1, RP[JP + 12] = PP[3 * AP], RP[JP + 13] = PP[3 * AP + 1], RP[JP + 14] = PP[3 * AP + 2], RP[JP + 15] = 1
+         }
+         return RP
+       }(JP, AP), 16, !0), PP.zAP("color", RP, 4, !0), PP.isVisible = AP > 0
```

#### 10. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L149-L158` → after: `L597-L609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L597-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/290.js#L597-L609) · [Before (L149-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/290.js#L149-L158)

```diff
-       if (0 === xx.toClaim.length) return null;
-       const px = xx.toClaim.filter((xx => xx.claimableHere)),
-         gx = px.length > 0 ? px : xx.toClaim;
-       let Zx = 0;
-       for (const Px of gx) Zx += Px.xp;
-       return {
-         keys: px.map((xx => xx.key)),
-         xp: Zx,
-         rewards: (0, Px.k)(gx.map((xx => xx.reward))),
-         here: px.length > 0
+       const {
+         camera: JP,
+         translucent: RP
+       } = PP, AP = [JP.position.x, JP.position.y, JP.position.z], fP = PP.translucentSortedFrom;
+       if (null !== fP && Math.hypot(AP[0] - fP[0], AP[1] - fP[1], AP[2] - fP[2]) < XP) return;
+       PP.translucentSortedFrom = AP;
+       const sP = new Float64Array(RP.count),
+         SP = new Uint32Array(RP.count);
+       for (let wP = 0; wP < RP.count; wP++) {
+         const PP = RP.pp[3 * wP] - AP[0],
+           JP = RP.pp[3 * wP + 1] - AP[1],
+           fP = RP.pp[3 * wP + 2] - AP[2];
+         sP[wP] = PP * PP + JP * JP + fP * fP, SP[wP] = wP
```

#### 11. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L160-L174` → after: `L611-L616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L611-L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/290.js#L611-L616) · [Before (L160-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/290.js#L160-L174)

```diff
-     }
- 
-     function fx(xx) {
-       let px = null;
-       for (const gx of xx.toClaim) gx.claimableHere && (null === px || gx.unlockedAt > px) && (px = gx.unlockedAt);
-       return px
-     }
- 
-     function zx(xx, px) {
-       let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
-       return sx((0, Ux.o)(xx, px, gx).filter((xx => !(0, Zx.kb)(xx.definition, gx) || (0, Ux.u)(xx.definition, px, gx))), (0, Zx.bb)(px))
-     }
- 
-     function kx(xx, px) {
-       return (0, Zx.fb)(xx, px).length > 0
+       SP.sort(((PP, JP) => sP[JP] - sP[PP]));
+       const GP = new Float32Array(3 * RP.count),
+         lP = new Float32Array(4 * RP.count);
+       SP.forEach(((PP, JP) => {
+         GP.set(RP.pp.subarray(3 * PP, 3 * PP + 3), 3 * JP), lP.set(RP.colours.subarray(4 * PP, 4 * PP + 4), 4 * JP)
+       })), VP(PP.translucentCells, GP, lP, RP.count), PP.needsRender = !0
```

#### 12. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L178-L191` → after: `L620-L623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L620-L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/290.js#L620-L623) · [Before (L178-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/290.js#L178-L191)

```diff
-       const gx = new Map(xx.map((xx => [xx.id, xx]))),
-         Zx = new Map;
-       for (const Ux of px) {
-         const xx = Ux.ids.flatMap((xx => {
-           var px;
-           return null !== (px = gx.get(xx)) && void 0 !== px ? px : []
-         }));
-         for (const px of Ux.ids) Zx.set(px, xx)
-       }
-       const Px = [];
-       for (const Ux of xx) {
-         const xx = Zx.get(Ux.id);
-         xx ? xx[0] === Ux && Px.push(bx(xx)) : Px.push(bx([Ux]))
-       }
+       const RP = (RP, AP, fP) => new IP.Cy(0 === RP ? PP[0] : JP[0], 0 === AP ? PP[1] : JP[1], 0 === fP ? PP[2] : JP[2]),
+         AP = [];
+       for (const fP of [0, 1])
+         for (const PP of [0, 1]) AP.push([RP(0, fP, PP), RP(1, fP, PP)], [RP(fP, 0, PP), RP(fP, 1, PP)], [RP(fP, PP, 0), RP(fP, PP, 1)]);
```

#### 13. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L196-L221` → after: `L628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/290.js#L628) · [Before (L196-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/290.js#L196-L221)

```diff
-       let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
-       const gx = xx.scopes.filter((xx => xx !== Zx.hb)),
-         Px = xx => {
-           if (xx.scope === Zx.hb) return gx.length;
-           const px = gx.indexOf(xx.scope);
-           return -1 === px ? gx.length + 1 : px
-         };
-       return xx.shown.sets.filter((xx => kx(xx, px))).sort(((xx, px) => Px(xx) - Px(px)))
-     }
- 
-     function wx(xx, px) {
-       return xx.tiers.some((xx => xx.key === px))
-     }
- 
-     function Nx(xx, px) {
-       var gx;
- ... (10 more removed lines; see GitHub link above)
+       return [Math.sin(PP.heading) * Math.cos(PP.pitch), -Math.sin(PP.pitch), Math.cos(PP.heading) * Math.cos(PP.pitch)]
```

#### 14. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L225-L294` → after: `L632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/290.js#L632) · [Before (L225-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/290.js#L225-L294)

```diff
-       var px, gx;
-       let Zx = null;
-       for (const bx of xx) {
-         var Px;
-         const {
-           next: xx
-         } = bx;
-         if (!xx || !(0, Ux.y)(xx)) continue;
-         const px = null === (Px = Zx) || void 0 === Px ? void 0 : Px.next;
-         (!px || (0, Ux.f)(xx, px) < 0) && (Zx = bx)
-       }
-       return null !== (px = null === (gx = Zx) || void 0 === gx ? void 0 : gx.key) && void 0 !== px ? px : null
-     }
- 
-     function vx(xx, px) {
-       var gx, Zx, Px, bx, Fx;
- ... (54 more removed lines; see GitHub link above)
+       return [Math.cos(PP), 0, -Math.sin(PP)]
```

#### 15. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L300-L334` → after: `L635-L657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L635-L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/290.js#L635-L657) · [Before (L300-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/290.js#L300-L334)

```diff
-     function zx() {
-       const [xx, px] = (0, Zx.useState)((() => Px.achievementClientState.getSnapshot()));
-       return (0, Zx.useEffect)((() => (px(Px.achievementClientState.getSnapshot()), Px.achievementClientState.subscribe((() => {
-         px(Px.achievementClientState.getSnapshot())
-       })))), []), xx
-     }
-     const kx = new class {
-       constructor(xx) {
-         let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
-         this.fetchRarities = xx, this.now = px, this.rarities = new Map, this.listeners = new Set, this.fetchedAtMs = null, this.fetching = !1, this.mocked = !1
-       }
-       get() {
-         return this.rarities
-       }
-       subscribe(xx) {
-         return this.listeners.add(xx), () => {
- ... (19 more removed lines; see GitHub link above)
+     function RJ(PP, JP, RP) {
+       let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
+         heading: kP,
+         pitch: qP
+       };
+       const fP = [PP.max[0] - PP.min[0], PP.max[1] - PP.min[1], PP.max[2] - PP.min[2]],
+         sP = PJ(AP),
+         SP = JJ(AP.heading),
+         GP = wJ(sP, SP),
+         lP = Math.tan(RP / 2),
+         wP = lP * JP;
+       let IP = 1;
+       for (const gP of [-fP[0] / 2, fP[0] / 2])
+         for (const PP of [-fP[1] / 2, fP[1] / 2])
+           for (const JP of [-fP[2] / 2, fP[2] / 2]) {
+             const RP = [gP, PP, JP],
+ ... (7 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L376-L386` → after: `L661-L669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L661-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/290.js#L661-L669) · [Before (L376-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/290.js#L376-L386)

```diff
-     function sx(xx, px) {
-       const gx = xx - px;
-       return gx <= 0 ? null : gx >= kx ? {
-         unit: "days",
-         count: Math.floor(gx / kx)
-       } : gx >= zx ? {
-         unit: "hours",
-         count: Math.floor(gx / zx)
-       } : {
-         unit: "minutes",
-         count: Math.max(1, Math.floor(gx / fx))
+     function AJ(PP, JP, RP) {
+       const AP = sJ(PP),
+         fP = sJ(RP),
+         sP = SJ(PP.position, GJ(JP, -1)),
+         SP = [0, 1, 2].reduce(((PP, JP) => SJ(PP, GJ(fP[JP], lJ(sP, AP[JP])))), [0, 0, 0]);
+       return {
+         position: SJ(JP, SP),
+         heading: RP.heading,
+         pitch: RP.pitch
```

#### 17. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L391-L394` → after: `L674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/290.js#L674) · [Before (L391-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/290.js#L391-L394)

```diff
-       let {
-         retiresAt: px
-       } = xx;
-       return void 0 === px ? null : Date.parse(px)
+       return GJ(SJ(PP.min, PP.max), .5)
```

#### 18. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L398` → after: `L678-L680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L678-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/290.js#L678-L680) · [Before (L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/290.js#L398)

```diff
-       return xx.retiresUnannounced ? null : ax(xx)
+       const JP = PJ(PP),
+         RP = JJ(PP.heading);
+       return [JP, RP, wJ(JP, RP)]
```

#### 19. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L402` → after: `L684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/290.js#L684) · [Before (L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/290.js#L402)

```diff
-       return (0, Px.kb)(xx, px) ? null : wx(xx)
+       return [PP[0] + JP[0], PP[1] + JP[1], PP[2] + JP[2]]
```

#### 20. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L406-L452` → after: `L688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/290.js#L688) · [Before (L406-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/290.js#L406-L452)

```diff
-       let gx = null;
-       for (const Zx of xx.tiers) {
-         const xx = null === Zx.unlockedAt ? Nx(Zx.definition, px) : null;
-         null !== xx && (null === gx || xx < gx) && (gx = xx)
-       }
-       return gx
-     }
- 
-     function Ix(xx) {
-       const px = Object.values(xx.achievements).map((xx => {
-         var px;
-         return null !== (px = wx(xx)) && void 0 !== px ? px : Number.NaN
-       }));
-       return px.length > 0 && !Number.isNaN(px[0]) && px.every((xx => xx === px[0])) ? px[0] : null
-     }
- 
- ... (31 more removed lines; see GitHub link above)
+       return [PP[0] * JP, PP[1] * JP, PP[2] * JP]
```

#### 21. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L456-L468` → after: `L692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/290.js#L692) · [Before (L456-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/290.js#L456-L468)

```diff
-       const gx = [],
-         Zx = [];
-       for (const Px of xx.shown.sets) {
-         const bx = dx(xx, Px, px);
-         0 !== bx.length && ((0, Ux.w)(Px, px) ? gx.push(...bx) : Zx.push({
-           set: Px,
-           badges: bx
-         }))
-       }
-       return gx.length > 0 ? [{
-         set: null,
-         badges: gx
-       }, ...Zx] : Zx
+       return PP[0] * JP[0] + PP[1] * JP[1] + PP[2] * JP[2]
```

#### 22. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L471-L487` → after: `L695-L696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L695-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/290.js#L695-L696) · [Before (L471-L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/290.js#L471-L487)

```diff
-     function qx(xx) {
-       const [px, gx] = (0, Zx.useState)(Date.now);
-       let Ux = Number.POSITIVE_INFINITY;
-       for (const Zx of xx)
-         for (const xx of Object.values(Zx.achievements)) {
-           const gx = (0, Px.kb)(xx, px) ? null : ax(xx);
-           Ux = Math.min(Ux, null !== gx && void 0 !== gx ? gx : Number.POSITIVE_INFINITY)
-         }
-       return (0, Zx.useEffect)((() => {
-         if (Ux === Number.POSITIVE_INFINITY) return;
-         const xx = setTimeout((() => {
-           gx(Date.now())
-         }), Math.min(fx, Ux - px));
-         return () => {
-           clearTimeout(xx)
-         }
- ... (1 more removed lines; see GitHub link above)
+     function wJ(PP, JP) {
+       return [PP[1] * JP[2] - PP[2] * JP[1], PP[2] * JP[0] - PP[0] * JP[2], PP[0] * JP[1] - PP[1] * JP[0]]
```

#### 23. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L490` → after: `L699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/290.js#L699) · [Before (L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/290.js#L490)

```diff
-   45035: (xx, px, gx) => {
+   40548: (PP, JP, RP) => {
```

#### 24. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L492-L494` → after: `L701-L702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L701-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/290.js#L701-L702) · [Before (L492-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/290.js#L492-L494)

```diff
-       A: () => dx,
-       D: () => ox,
-       b: () => wx,
+       c: () => AP,
+       d: () => fP,
```

#### 25. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L496-L497` → after: `L704-L706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L704-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/290.js#L704-L706) · [Before (L496-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/290.js#L496-L497)

```diff
-       g: () => Ix,
-       i: () => ax,
+       j: () => vP,
+       k: () => GP,
+       l: () => pP,
```

#### 26. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L504-L595` → after: `L714-L717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L714-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/290.js#L714-L717) · [Before (L504-L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/290.js#L504-L595)

```diff
-     var Zx = gx(142),
-       Px = gx(39699),
-       Ux = gx(39709),
-       bx = gx(39707),
-       Fx = gx(45002),
-       fx = gx(39739);
-     const zx = new Map;
- 
-     function kx(xx) {
-       let px = zx.get(xx);
-       if (!px) {
-         px = new Map;
-         for (const gx of (0, Px.bb)(xx)) gx.ids.forEach(((xx, Zx) => {
-           px.set(xx, {
-             index: Zx + 1,
-             count: gx.ids.length
- ... (76 more removed lines; see GitHub link above)
+     const AP = Math.PI / 2 - .001,
+       fP = .0066 * Math.PI / 180,
+       sP = 2 * Math.PI,
+       SP = 1e-9;
```

#### 27. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L598-L611` → after: `L720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/290.js#L720) · [Before (L598-L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/290.js#L598-L611)

```diff
-       var gx, Px, Ux;
-       return null !== (gx = (0, Zx.d)(null !== (Px = null === (Ux = xx.otherPlayer) || void 0 === Ux ? void 0 : Ux.secrets) && void 0 !== Px ? Px : {}, px)) && void 0 !== gx ? gx : 0
-     }
- 
-     function lx(xx) {
-       const px = new Map;
-       for (const {
-           definition: Zx
-         }
-         of xx) {
-         var gx;
-         if (Zx.hint) px.set(Zx.hint, (null !== (gx = px.get(Zx.hint)) && void 0 !== gx ? gx : 0) + 1)
-       }
-       return [...px]
+       JP.heading = PP.heading, JP.pitch = PP.pitch
```

#### 28. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L615-L617` → after: `L724-L725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L724-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/290.js#L724-L725) · [Before (L615-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/290.js#L615-L617)

```diff
-       const gx = (0, Ux.j)(px),
-         Zx = gx && xx.shown.getAchievementSet(gx.scope);
-       return Zx && Object.hasOwn(Zx.achievements, gx.name) ? ax(xx, Zx, gx.name) : null
+       const RP = JP - PP;
+       return RP - sP * Math.floor((RP + Math.PI) / sP)
```

#### 29. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L621` → after: `L729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/290.js#L729) · [Before (L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/290.js#L621)

```diff
-       return !0 === xx.retiresUnannounced && (0, Px.fb)(px, gx).length > 0
+       return PP + lP(PP, JP) * RP
```

#### 30. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L624-L626` → after: `L732-L735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L732-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/290.js#L732-L735) · [Before (L624-L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/290.js#L624-L626)

```diff
-     function vx(xx, px) {
-       let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
-       return Object.keys(px.achievements).map((gx => ax(xx, px, gx))).filter((xx => !(0, Px.kb)(xx.definition, gx) || null !== xx.unlockedAt))
+     function IP(PP) {
+       if (!Number.isFinite(PP)) return PP;
+       const JP = PP - sP * Math.floor(PP / sP);
+       return JP < sP ? JP : 0
```

#### 31. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L630-L655` → after: `L739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/290.js#L739) · [Before (L630-L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/290.js#L630-L655)

```diff
-       let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now(),
-         bx = 0,
-         Fx = 0,
-         fx = 0;
-       const zx = (0, Px.fb)(px, gx);
-       for (const Zx of zx) {
-         const gx = (0, Px.db)(px.achievements[Zx]);
-         fx += gx;
-         const zx = (0, Ux.f)(px.scope, Zx);
-         Object.hasOwn(xx.unlocks, zx) && (bx++, Fx += Object.hasOwn(xx.claims, zx) ? gx : 0)
-       }
-       return bx = Math.min(zx.length, bx + Nx(xx, px.scope)), {
-         scope: px.scope,
-         unlocked: bx,
-         total: zx.length,
-         toClaim: xx.unclaimed.filter((xx => {
- ... (10 more removed lines; see GitHub link above)
+       return PP + lP(PP, JP)
```

#### 32. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L659` → after: `L743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/290.js#L743) · [Before (L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/290.js#L659)

```diff
-       return null === xx.progress ? 0 : xx.progress.value / xx.progress.target
+       return PP < .5 ? 4 * PP * PP * PP : 1 - (-2 * PP + 2) ** 3 / 2
```

#### 33. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L663` → after: `L747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/290.js#L747) · [Before (L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/290.js#L663)

```diff
-       return null === xx.unlockedAt && !xx.hidden && !(0, Px.kb)(xx.definition) && null !== xx.progress && xx.progress.value > 0
+       return Math.max(-AP, Math.min(AP, PP))
```

#### 34. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L666-L667` → after: `L750-L752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L750-L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/290.js#L750-L752) · [Before (L666-L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/290.js#L666-L667)

```diff
-     function hx(xx, px) {
-       return Yx(px) - Yx(xx) || xx.xp - px.xp
+     function yP(PP, JP, RP) {
+       const AP = Math.cos(JP);
+       return RP[0] = AP * Math.sin(PP), RP[1] = -Math.sin(JP), RP[2] = AP * Math.cos(PP), RP
```

#### 35. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L677-L682` → after: `L755-L757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L755-L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/290.js#L755-L757) · [Before (L677-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/290.js#L677-L682)

```diff
-     function ox(xx) {
-       let px = xx,
-         gx = "";
-       for (const [Zx, Px] of nx)
-         for (; px >= Zx;) gx += Px, px -= Zx;
-       return gx
+     function zP(PP, JP, RP, AP) {
+       const fP = Math.sqrt(PP * PP + RP * RP);
+       return fP < SP && Math.abs(JP) < SP || (fP >= SP && (AP.heading = Math.atan2(PP, RP)), AP.pitch = vP(Math.atan2(-JP, fP) + 0)), AP
```

#### 36. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L695-L696` → after: `L760-L761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L760-L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/290.js#L760-L761) · [Before (L695-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/290.js#L695-L696)

```diff
-     function bx(xx) {
-       return "object" === typeof xx && null !== xx && !Array.isArray(xx)
+     function pP(PP, JP) {
+       return zP(PP[0], PP[1], PP[2], JP)
```

#### 37. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L699-L700` → after: `L764-L765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L764-L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/290.js#L764-L765) · [Before (L699-L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/290.js#L699-L700)

```diff
-     function Fx(xx) {
-       return bx(xx) && Ux.includes(xx.achKind) ? xx : (console.warn("Ignored a malformed achievements message"), null)
+     function xP(PP, JP, RP) {
+       return zP(JP[0] - PP[0], JP[1] - PP[1], JP[2] - PP[2], RP)
```

#### 38. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L702-L703` → after: `L767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/290.js#L767) · [Before (L702-L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/290.js#L702-L703)

```diff
-   },
-   45081: () => {}
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/291.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/291.js` (42 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4)

#### 1. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/291.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/291.js#L4)

```diff
-   40487: (xx, px, gx) => {
+   45504: (PP, JP, RP) => {
```

#### 2. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/291.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/291.js#L6)

```diff
-       b: () => qx,
+       d: () => lP,
```

#### 3. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L9-L26` → after: `L9-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L9-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/291.js#L9-L12) · [Before (L9-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/291.js#L9-L26)

```diff
-     var Zx = gx(3629),
-       Px = gx(1764),
-       Ux = gx(74),
-       bx = gx(8539),
-       Fx = gx(3598),
-       fx = gx(1540),
-       zx = gx(2406),
-       kx = gx(2357),
-       sx = gx(1770),
-       ax = gx(1429),
-       wx = gx(40490),
-       Nx = gx(1352),
-       lx = gx.n(Nx),
-       Ix = gx(1620),
-       cx = gx(1693),
-       vx = gx(1511),
- ... (2 more removed lines; see GitHub link above)
+     var AP = RP(4067),
+       fP = RP(1442),
+       sP = RP(39930),
+       SP = RP(1536);
```

#### 4. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L28` → after: `L14-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L14-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/291.js#L14-L22) · [Before (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/291.js#L28)

```diff
-     function qx() {
+     function GP(PP) {
+       return `AchievementDifficulty-${PP}`
+     }
+ 
+     function lP(PP) {
+       let {
+         difficulty: JP,
+         labelShown: RP = !0
+       } = PP;
```

#### 5. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L31-L36` → after: `L25-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L25-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/291.js#L25-L48) · [Before (L31-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/291.js#L31-L36)

```diff
-       } = (0, ax.D)(), [px, gx] = (0, Ux.useState)(!1), [Nx, qx] = (0, Ux.useState)(null), [nx, ox] = (0, Ux.useState)(1), [Lx, Tx] = (0, Ux.useState)(!1), [Cx, Hx] = (0, Ux.useState)(!1), Bx = (0, Ux.useRef)(0), ex = (0, Ux.useRef)(!1), Xx = (0, Ux.useRef)(!1), yx = (0, Ux.useRe … [truncated]
- 
-       function Jx() {
-         const xx = null !== Nx && void 0 !== Nx ? Nx : "Rested Speed";
-         zx.gameBridge.send("wakeUp", Cx ? xx : null), Dx.current = null, gx(!1), qx(null), ox(1), Tx(!1), Hx(!1)
-       }
+       } = (0, fP.A)(), wP = AP.i.indexOf(JP) + 1;
+       return (0, SP.jsxs)("span", {
+         className: `AchievementDifficultyPips ${GP(JP)}`,
+         children: [(0, SP.jsx)("span", {
+           className: "AchievementDifficultyPipRow",
+           "aria-hidden": !0,
+           children: AP.i.map(((PP, JP) => (0, SP.jsx)("span", {
+             className: JP < wP ? "AchievementDifficultyPip Filled" : "AchievementDifficultyPip"
+           }, PP)))
+         }), (0, SP.jsx)("span", {
+           className: RP ? "AchievementDifficultyLabel" : "VisuallyHidden",
+           children: (0, sP.m)(lP, JP)
+         })]
+       })
+     }
+   },
+ ... (8 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L38-L136` → after: `L50-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L50-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/291.js#L50-L78) · [Before (L38-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/291.js#L38-L136)

```diff
-       function Qx() {
-         return !Lx && (Jx(), !0)
-       }
-       return (0, Px.g)("PlayerPhysicsTypeUpdate", (xx => {
-         xx !== Dx.current && (Dx.current = xx, xx === bx.s.SLEEPING ? (Xx.current || (Bx.current = zx.gameBridge.lookup("cameraZoom", null), Xx.current = !0), ex.current = !0, zx.gameBridge.send("setCameraZoom", 3), gx(!0), ox(function() {
-           for (const xx of zx.gameBridge.lookup("blocksStandingOn", null)) {
-             if (wx.d.leafBeds.includes(xx)) return console.log(`Found leaf bed: ${xx}`), 1;
-             if (wx.d.woolBeds.includes(xx)) return console.log(`Found woold bed: ${xx}`), 2;
-             if (wx.d.strongBeds.includes(xx)) return console.log(`Found strong bed ${xx}`), 3
-           }
-           return 1
-         }())) : (Xx.current = !1, gx(!1), qx(null), ox(1)))
-       })), (0, Ux.useEffect)((() => () => {
-         (0, fx.q)(Yx)
-       }), []), (0, Ux.useEffect)((() => {
-         px ? (0, fx.u)(Yx) : ((0, fx.q)(Yx), ex.current && (zx.gameBridge.send("setCameraZoom", Bx.current), ex.current = !1))
- ... (83 more removed lines; see GitHub link above)
+     function GP(PP) {
+       let {
+         value: JP,
+         target: RP,
+         compact: AP = !1
+       } = PP;
+       const {
+         t: GP,
+         selectedLanguage: lP
+       } = (0, sP.A)(), wP = GP("achievements:progress", {
+         value: JP.toLocaleString(lP.code),
+         target: RP.toLocaleString(lP.code)
+       });
+       return (0, SP.jsxs)("div", {
+         className: fP()("AchievementProgress", {
+           Compact: AP
+ ... (13 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L138` → after: `L80-L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L80-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/291.js#L80-L83) · [Before (L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/291.js#L138)

```diff
-         })
+         }), (0, SP.jsx)("span", {
+           className: "AchievementProgressLabel",
+           children: wP
+         })]
```

#### 8. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L141` → after: `L86-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L86-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/291.js#L86-L98) · [Before (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/291.js#L141)

```diff
-     const hx = (0, Ux.memo)((function(xx) {
+   },
+   45527: (PP, JP, RP) => {
+     RP.d(JP, {
+       c: () => wP
+     });
+     var AP = RP(1337),
+       fP = RP.n(AP),
+       sP = RP(1442),
+       SP = RP(1706),
+       GP = RP(39930),
+       lP = RP(1536);
+ 
+     function wP(PP) {
```

#### 9. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L143-L146` → after: `L100-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L100-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/291.js#L100-L101) · [Before (L143-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/291.js#L143-L146)

```diff
-         children: px,
-         restedEffect: gx,
-         Lb: Zx,
-         setChosenRestedEffect: Px
+         rarity: JP,
+         className: RP
```

#### 10. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L148-L157` → after: `L103-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L103-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/291.js#L103-L111) · [Before (L148-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/291.js#L148-L157)

```diff
-       return gx === Zx ? (0, dx.jsx)(sx.p, {
-         onClick: xx => {
-           xx.stopPropagation()
-         },
-         children: px
-       }) : (0, dx.jsx)(sx.j, {
-         onClick: xx => {
-           Px(gx), xx.stopPropagation()
-         },
-         children: px
+       const {
+         t: AP,
+         selectedLanguage: wP
+       } = (0, sP.A)();
+       return (0, lP.jsxs)("span", {
+         className: fP()("AchievementRarityLabel", `AchievementRarity-${JP.tier}`, RP),
+         children: [(0, lP.jsx)(SP.b, {
+           name: "gem"
+         }), (0, GP.w)(AP, wP.code, JP)]
```

#### 11. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L159` → after: `L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/291.js#L113) · [Before (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/291.js#L159)

```diff
-     }))
+     }
```

#### 12. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L161` → after: `L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/291.js#L115) · [Before (L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/291.js#L161)

```diff
-   44662: (xx, px, gx) => {
+   45487: (PP, JP, RP) => {
```

#### 13. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L163` → after: `L117-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L117-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/291.js#L117-L127) · [Before (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/291.js#L163)

```diff
-       d: () => Rx
+       b: () => vP,
+       f: () => gP,
+       i: () => pP,
+       j: () => GP,
+       k: () => jP,
+       l: () => xP,
+       m: () => LP,
+       n: () => zP,
+       p: () => wP,
+       r: () => yP,
+       v: () => IP
```

#### 14. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L165-L196` → after: `L129-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L129-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/291.js#L129-L144) · [Before (L165-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/291.js#L165-L196)

```diff
-     var Zx = gx(24),
-       Px = gx(32),
-       Ux = gx(5723),
-       bx = gx(475),
-       Fx = gx(1980),
-       fx = gx(10494),
-       zx = gx(5735),
-       kx = gx(11036),
-       sx = gx(10531),
-       ax = gx(10506),
-       wx = gx(10534),
-       Nx = gx(1715),
-       lx = gx(2078),
-       Ix = gx(10542),
-       cx = gx(10996),
-       vx = gx(11151),
- ... (16 more removed lines; see GitHub link above)
+     var AP = RP(4067),
+       fP = RP(45440),
+       sP = RP(45493);
+ 
+     function SP(PP) {
+       var JP, RP;
+       const AP = PP.filter((PP => null !== PP.unlockedAt)),
+         fP = null !== (JP = AP.at(-1)) && void 0 !== JP ? JP : PP[0],
+         sP = null !== (RP = PP.slice(null === fP.unlockedAt ? 0 : PP.indexOf(fP) + 1).find((PP => null === PP.unlockedAt))) && void 0 !== RP ? RP : null,
+         SP = AP.filter((PP => PP.toClaim));
+       return {
+         key: PP[0].key,
+         tiers: PP,
+         face: fP,
+         next: sP,
+         toClaim: SP
```

#### 15. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L199-L218` → after: `L147-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L147-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/291.js#L147-L158) · [Before (L199-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/291.js#L199-L218)

```diff
-     class Cx {
-       constructor(xx, px) {
-         this.press = xx, this.release = px, this.downAtMs = null, this.token = null, this.latched = !1
-       }
-       update(xx, px, gx, Zx) {
-         if (xx && null === this.downAtMs) return this.downAtMs = gx, this.latched = Zx, void(this.token = this.press(Zx));
-         null !== this.downAtMs && (this.latched ? xx && this.end() : !px && gx - this.downAtMs >= 40 && this.end())
-       }
-       isLatched() {
-         return null !== this.downAtMs && this.latched
-       }
-       unlatch() {
-         this.latched = !1
-       }
-       cancel() {
-         null !== this.downAtMs && this.end()
- ... (4 more removed lines; see GitHub link above)
+ 
+     function GP(PP) {
+       if (0 === PP.toClaim.length) return null;
+       const JP = PP.toClaim.filter((PP => PP.claimableHere)),
+         RP = JP.length > 0 ? JP : PP.toClaim;
+       let AP = 0;
+       for (const fP of RP) AP += fP.xp;
+       return {
+         keys: JP.map((PP => PP.key)),
+         xp: AP,
+         rewards: (0, fP.g)(RP.map((PP => PP.reward))),
+         here: JP.length > 0
```

#### 16. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L221-L311` → after: `L161-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L161-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/291.js#L161-L185) · [Before (L221-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/291.js#L221-L311)

```diff
-     const Hx = {
-         kind: "specialAction",
-         action: "SpecialAction2"
-       },
-       Bx = xx => {
-         let px = null;
-         const gx = new Lx.c,
-           Zx = () => {
-             px && (((xx, px, gx) => {
-               switch (gx.kind) {
-                 case "reload":
-                   return void px.specialActionUp("SpecialAction1");
-                 case "specialAction":
-                   return void px.specialActionUp(gx.action);
-                 case "customButton":
-                   return void qx.gameBridge.send("pressCustomButton", {
- ... (75 more removed lines; see GitHub link above)
+ 
+     function lP(PP) {
+       let JP = null;
+       for (const RP of PP.toClaim) RP.claimableHere && (null === JP || RP.unlockedAt > JP) && (JP = RP.unlockedAt);
+       return JP
+     }
+ 
+     function wP(PP, JP) {
+       let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
+       return gP((0, sP.m)(PP, JP, RP).filter((PP => !(0, AP.rb)(PP.definition, RP))), (0, AP.gb)(JP))
+     }
+ 
+     function IP(PP, JP) {
+       return (0, AP.kb)(PP, JP).length > 0
+     }
+ 
+ ... (9 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L313-L314` → after: `L187-L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L187-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/291.js#L187-L190) · [Before (L313-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/291.js#L313-L314)

```diff
-       release() {
-         this.gesture.release(), this.endZoom()
+       const fP = [];
+       for (const sP of PP) {
+         const PP = AP.get(sP.id);
+         PP ? PP[0] === sP && fP.push(SP(PP)) : fP.push(SP([sP]))
```

#### 18. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L316` → after: `L192-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L192-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/291.js#L192-L227) · [Before (L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/291.js#L316)

```diff
-       endZoom() {
+       return fP
+     }
+ 
+     function jP(PP) {
+       let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
+       const RP = PP.scopes.filter((PP => PP !== AP.nb)),
+         fP = PP => {
+           if (PP.scope === AP.nb) return RP.length;
+           const JP = RP.indexOf(PP.scope);
+           return -1 === JP ? RP.length + 1 : JP
+         };
+       return PP.shown.sets.filter((PP => IP(PP, JP))).sort(((PP, JP) => fP(PP) - fP(JP)))
+     }
+ 
+     function vP(PP, JP) {
+       return PP.tiers.some((PP => PP.key === JP))
+ ... (20 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L318` → after: `L229-L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L229-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/291.js#L229-L234) · [Before (L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/291.js#L318)

```diff
-         null === (xx = this.zoomBodies) || void 0 === xx || xx.zoom(!1), this.zoomBodies = null
+         const {
+           next: PP
+         } = SP;
+         if (!PP || !(0, sP.q)(PP)) continue;
+         const JP = null === (fP = AP) || void 0 === fP ? void 0 : fP.next;
+         (!JP || (0, sP.c)(PP, JP) < 0) && (AP = SP)
```

#### 20. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L321-L331` → after: `L238-L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L238-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/291.js#L238-L253) · [Before (L321-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/291.js#L321-L331)

```diff
-     var ux = gx(11004),
-       ix = gx(11065);
-     const rx = () => ux.b[(0, ax.h)().tapHoldTime].wheelMs,
-       mx = () => ((0, kx.b)(), (0, ix.b)("controllerMenuKey")),
-       Ex = (xx, px, gx) => new Cx((gx => {
-         const Zx = xx.bodies();
-         return {
-           bodies: Zx,
-           press: px(Zx, gx)
-         }
-       }), (xx => {
+ 
+     function LP(PP, JP) {
+       var RP, AP, fP, SP, GP;
+       let wP = null;
+       for (const sP of JP) {
+         const PP = lP(sP);
+         null !== PP && (null === wP || PP > wP.at) && (wP = {
+           key: sP.key,
+           at: PP
+         })
+       }
+       if (wP) return wP.key;
+       const IP = null === (RP = JP[0]) || void 0 === RP ? void 0 : RP.face.scope,
+         gP = void 0 !== IP && PP.scopes.includes(IP) ? xP(JP) : null;
+       if (null !== gP) return gP;
+       const jP = null !== (AP = null !== (fP = null !== (SP = JP.find((PP => {
```

#### 21. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L333-L334` → after: `L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/291.js#L255) · [Before (L333-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/291.js#L333-L334)

```diff
-           bodies: px,
-           press: Zx
+           next: JP
```

#### 22. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L336-L514` → after: `L257-L270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L257-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/291.js#L257-L270) · [Before (L336-L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/291.js#L336-L514)

```diff
-         gx(px, Zx)
-       })),
-       jx = {
-         running: !1,
-         latchedAtMs: -1 / 0
-       },
-       Rx = xx => {
-         const px = {
-           x: 0,
-           y: 0,
-           magnitude: 0,
-           headingOffset: 0,
-           jumpHeld: !1,
-           jumpPressed: !1,
-           running: !1,
-           sprintHeld: !1
- ... (163 more removed lines; see GitHub link above)
+         return null !== JP && (0, sP.q)(JP)
+       }))) && void 0 !== SP ? SP : JP.find((PP => {
+         let {
+           next: JP
+         } = PP;
+         return null !== JP && !JP.hidden
+       }))) && void 0 !== fP ? fP : JP.find((PP => {
+         let {
+           next: JP
+         } = PP;
+         return null !== JP
+       }))) && void 0 !== AP ? AP : JP[0];
+       return null !== (GP = null === jP || void 0 === jP ? void 0 : jP.key) && void 0 !== GP ? GP : null
+     }
```

#### 23. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L516` → after: `L272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/291.js#L272) · [Before (L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/291.js#L516)

```diff
-   44659: (xx, px, gx) => {
+   45476: (PP, JP, RP) => {
```

#### 24. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L518-L520` → after: `L274-L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L274-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/291.js#L274-L276) · [Before (L518-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/291.js#L518-L520)

```diff
-       e: () => Nx,
-       g: () => Ix,
-       h: () => wx
+       c: () => gP,
+       d: () => wP,
+       g: () => vP
```

#### 25. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L522-L545` → after: `L278-L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L278-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/291.js#L278-L316) · [Before (L522-L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/291.js#L522-L545)

```diff
-     var Zx = gx(1540),
-       Px = gx(5723),
-       Ux = gx(11135),
-       bx = gx(40487),
-       Fx = gx(2126),
-       fx = gx(1425),
-       zx = gx(10542),
-       kx = gx(11051),
-       sx = gx(11160);
-     const ax = {
-         emoteWheel: Ux.i,
-         quickChatWheel: kx.c,
-         actionWheel: sx.p
-       },
-       wx = Object.keys(ax),
-       Nx = "dead",
- ... (8 more removed lines; see GitHub link above)
+     var AP = RP(71),
+       fP = RP(45433);
+ 
+     function sP(PP) {
+       let {
+         achRarities: JP
+       } = PP;
+       return new Map(Object.entries(JP).map((PP => {
+         let [JP, {
+           achPercent: RP,
+           achTier: AP
+         }] = PP;
+         return [JP, {
+           percent: RP,
+           tier: AP
+         }]
+ ... (23 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L549` → after: `L357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/291.js#L357) · [Before (L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/291.js#L549)

```diff
-   44653: (xx, px, gx) => {
+   45518: (PP, JP, RP) => {
```

#### 27. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L554-L558` → after: `L362-L365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L362-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/291.js#L362-L365) · [Before (L554-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/291.js#L554-L558)

```diff
-       i: () => kx,
-       m: () => bx,
-       q: () => Ux,
-       r: () => zx,
-       t: () => sx
+       g: () => LP,
+       j: () => xP,
+       k: () => pP,
+       l: () => nP
```

#### 28. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L560-L563` → after: `L367-L386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L367-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/291.js#L367-L386) · [Before (L560-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/291.js#L560-L563)

```diff
-     var Zx = gx(10485);
-     class Px {
-       constructor() {
-         this.fullTiltSinceMs = null
+     var AP = RP(71),
+       fP = RP(4067),
+       sP = RP(45487),
+       SP = RP(39930),
+       GP = RP(45493);
+     const lP = 6e4,
+       wP = 60 * lP,
+       IP = 24 * wP;
+ 
+     function gP(PP, JP) {
+       const RP = PP - JP;
+       return RP <= 0 ? null : RP >= IP ? {
+         unit: "days",
+         count: Math.floor(RP / IP)
+       } : RP >= wP ? {
+         unit: "hours",
+ ... (4 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L565-L571` → after: `L388-L409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L388-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/291.js#L388-L409) · [Before (L565-L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/291.js#L565-L571)

```diff
-       update(xx, px, gx) {
-         const Px = (0, Zx.m)(xx, px.lookDeadzone);
-         if (Math.hypot(Px.x, Px.y) < .9 || Math.abs(Px.x) < Math.abs(Px.y)) return this.fullTiltSinceMs = null, 1;
-         null === this.fullTiltSinceMs && (this.fullTiltSinceMs = gx);
-         const Ux = (bx = px.lookSensitivityX, Math.min(1, 100 / bx));
-         var bx;
-         return 1 + (1.6 - 1) * Math.max(0, Math.min(1, (gx - this.fullTiltSinceMs - 250 * Ux) / (200 * Ux)))
+     }
+ 
+     function jP(PP) {
+       let {
+         retiresAt: JP
+       } = PP;
+       return void 0 === JP ? null : Date.parse(JP)
+     }
+ 
+     function vP(PP) {
+       return PP.hidesCountdown ? null : jP(PP)
+     }
+ 
+     function yP(PP, JP) {
+       return (0, fP.rb)(PP, JP) ? null : vP(PP)
+     }
+ ... (6 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L573-L574` → after: `L411-L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L411-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/291.js#L411-L460) · [Before (L573-L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/291.js#L573-L574)

```diff
-       reset() {
-         this.fullTiltSinceMs = null
+       return RP
+     }
+ 
+     function pP(PP) {
+       const JP = Object.values(PP.achievements).map((PP => {
+         var JP;
+         return null !== (JP = vP(PP)) && void 0 !== JP ? JP : Number.NaN
+       }));
+       return JP.length > 0 && !Number.isNaN(JP[0]) && JP.every((PP => PP === JP[0])) ? JP[0] : null
+     }
+ 
+     function xP(PP) {
+       if (void 0 === PP.retiresAt) return null;
+       const JP = void 0 === PP.addedAt ? Number.NEGATIVE_INFINITY : Date.parse(PP.addedAt);
+       return Math.max(JP, Date.parse(PP.retiresAt) - IP)
+     }
+ ... (34 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L577-L621` → after: `L467-L474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L467-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/291.js#L467-L474) · [Before (L577-L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/291.js#L577-L621)

```diff
-     const Ux = (xx, px, gx, Px, Ux) => {
-         let bx = 1;
-         return "boost" === gx.lookCurve ? bx = xx.update(px, gx, Ux) : xx.reset(),
-           function(xx, px) {
-             let {
-               yawBoost: gx = 1,
-               aiming: Px = !1
-             } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-             const Ux = (0, Zx.j)((0, Zx.m)(xx, px.lookDeadzone), px.lookCurve),
-               bx = 220 * Math.PI / 180,
-               Fx = Px ? px.aimLookSensitivity / 100 : 1,
-               fx = px.lookSensitivityX / 100 * Fx,
-               zx = px.lookSensitivityY / 100 * Fx;
-             return {
-               yawRadPerSec: Ux.x * bx * fx * gx * (px.invertLookX ? -1 : 1),
-               pitchRadPerSec: Ux.y * bx * .7 * zx * (px.invertLookY ? -1 : 1)
- ... (29 more removed lines; see GitHub link above)
+ 
+     function nP(PP) {
+       const [JP, RP] = (0, AP.useState)(Date.now);
+       let sP = Number.POSITIVE_INFINITY;
+       for (const AP of PP)
+         for (const PP of Object.values(AP.achievements)) {
+           const RP = (0, fP.rb)(PP, JP) ? null : jP(PP);
+           sP = Math.min(sP, null !== RP && void 0 !== RP ? RP : Number.POSITIVE_INFINITY)
```

#### 32. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L623-L648` → after: `L476-L482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L476-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/291.js#L476-L482) · [Before (L623-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/291.js#L623-L648)

```diff
-       },
-       zx = (xx, px) => {
-         let {
-           sprintPressed: gx,
-           magnitude: Zx,
-           autoSprint: Px,
-           nowMs: Ux
-         } = px;
-         const bx = gx ? Ux : xx.latchedAtMs,
-           Fx = (xx => {
-             let {
-               running: px,
-               magnitude: gx,
-               sprintPressed: Zx,
-               autoSprint: Px
-             } = xx;
- ... (10 more removed lines; see GitHub link above)
+       return (0, AP.useEffect)((() => {
+         if (sP === Number.POSITIVE_INFINITY) return;
+         const PP = setTimeout((() => {
+           RP(Date.now())
+         }), Math.min(lP, sP - JP));
+         return () => {
+           clearTimeout(PP)
```

#### 33. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L650-L658` → after: `L484-L485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L484-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/291.js#L484-L485) · [Before (L650-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/291.js#L650-L658)

```diff
-       },
-       kx = (xx, px, gx) => gx && xx.gyroAiming && "button" === xx.gyroActivation && xx.gyroButton !== px ? xx.gyroButton : null,
-       sx = (xx, px) => px ? {
-         ...xx,
-         isHeld: gx => gx !== px && xx.isHeld(gx),
-         wasPressed: gx => gx !== px && xx.wasPressed(gx),
-         wasReleased: gx => gx !== px && xx.wasReleased(gx),
-         value: gx => gx === px ? 0 : xx.value(gx)
-       } : xx
+       }), [JP, sP]), JP
+     }
```

#### 34. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L660` → after: `L487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/291.js#L487) · [Before (L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/291.js#L660)

```diff
-   44668: (xx, px, gx) => {
+   45493: (PP, JP, RP) => {
```

#### 35. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L663` → after: `L492-L498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L492-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/291.js#L492-L498) · [Before (L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/291.js#L663)

```diff
-       h: () => Zx
+       g: () => vP,
+       k: () => pP,
+       m: () => HP,
+       p: () => zP,
+       q: () => DP,
+       s: () => ZP,
+       u: () => aP
```

#### 36. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L665-L686` → after: `L500-L519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L500-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/291.js#L500-L519) · [Before (L665-L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/291.js#L665-L686)

```diff
-     const Zx = xx => {
-       let {
-         mode: px,
-         sneakHeld: gx,
-         sneakPressed: Zx,
-         sneakTogglePressed: Px,
-         descending: Ux,
-         canCrouch: bx,
-         toggled: Fx
-       } = xx;
-       return bx ? Ux ? {
-         crouchHeld: gx,
-         toggled: !1
-       } : "hold" === px ? {
-         crouchHeld: gx,
-         toggled: Px ? !Fx : Fx
- ... (6 more removed lines; see GitHub link above)
+     var AP = RP(151),
+       fP = RP(4067),
+       sP = RP(4063),
+       SP = RP(39921),
+       GP = RP(45450),
+       lP = RP(39953),
+       wP = RP(4049);
+     const IP = new Map;
+ 
+     function gP(PP) {
+       let JP = IP.get(PP);
+       if (!JP) {
+         JP = new Map;
+         for (const RP of (0, fP.gb)(PP)) RP.ids.forEach(((PP, AP) => {
+           JP.set(PP, {
+             index: AP + 1,
+ ... (4 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L688-L691` → after: `L521-L563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L521-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/291.js#L521-L563) · [Before (L688-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/291.js#L688-L691)

```diff
-     };
-     class Px {
-       constructor() {
-         this.regainPending = !1, this.regainedAtMs = -1 / 0, this.graceEndsMs = -1 / 0, this.ignoringHeld = !1
+       return JP
+     }
+ 
+     function jP(PP, JP) {
+       var RP;
+       const AP = null === (RP = JP.progress) || void 0 === RP ? void 0 : RP.counter;
+       return PP.scope === fP.nb && void 0 !== AP && fP.E.includes(AP)
+     }
+ 
+     function vP(PP, JP, RP) {
+       var GP, lP, wP, IP;
+       const vP = JP.achievements[RP],
+         yP = (0, sP.d)(JP.scope, RP),
+         zP = Object.hasOwn(PP.unlocks, yP) ? PP.unlocks[yP] : null,
+         pP = null !== zP && !Object.hasOwn(PP.claims, yP),
+         xP = null !== (GP = null === (lP = vP.progress) || void 0 === lP ? void 0 : lP.target) && void 0 !== GP ? GP : 0,
+ ... (27 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L693-L694` → after: `L565-L590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L565-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/291.js#L565-L590) · [Before (L693-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/291.js#L693-L694)

```diff
-       lostToPadScreen() {
-         this.regainPending = !0
+     }
+ 
+     function yP(PP, JP, RP) {
+       var fP, sP;
+       const wP = (0, AP.h)();
+       for (const AP of JP.achUnlocked) wP[AP] = 0;
+       return {
+         hasRecord: !0,
+         releasedScopes: RP,
+         shown: (0, GP.c)(SP.g, RP).shown,
+         scopes: [],
+         rewardScopes: [],
+         unlocks: wP,
+         claims: wP,
+         counters: (0, AP.h)(),
+         xp: null !== (fP = PP.achXp) && void 0 !== fP ? fP : 0,
+ ... (10 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L696-L702` → after: `L592-L602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L592-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/291.js#L592-L602) · [Before (L696-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/291.js#L696-L702)

```diff
-       filter(xx, px) {
-         this.regainPending && (this.regainPending = !1, this.regainedAtMs = px, this.graceEndsMs = px + 500);
-         const gx = px < this.graceEndsMs;
-         return gx && (xx.sneakPressed || xx.sneakTogglePressed) && (this.graceEndsMs = Math.min(this.regainedAtMs + 1e3, Math.max(this.graceEndsMs, px + 300))), xx.sneakHeld ? gx && xx.sneakPressed && (this.ignoringHeld = !0) : this.ignoringHeld = !1, {
-           sneakHeld: xx.sneakHeld && !this.ignoringHeld,
-           sneakPressed: xx.sneakPressed && !this.ignoringHeld,
-           sneakTogglePressed: xx.sneakTogglePressed && !gx
+     }
+ 
+     function zP(PP, JP) {
+       var RP, fP, sP;
+       return null !== (RP = (0, AP.b)(null !== (fP = null === (sP = PP.otherPlayer) || void 0 === sP ? void 0 : sP.secrets) && void 0 !== fP ? fP : {}, JP)) && void 0 !== RP ? RP : 0
+     }
+ 
+     function pP(PP) {
+       const JP = new Map;
+       for (const {
+           definition: AP
```

#### 40. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L707-L710` → after: `L681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/291.js#L681) · [Before (L707-L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/291.js#L707-L710)

```diff
-   44640: (xx, px, gx) => {
-     gx(11196)
-   },
-   44644: (xx, px, gx) => {
+   40695: (PP, JP, RP) => {
```

#### 41. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L712` → after: `L683-L685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L683-L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/291.js#L683-L685) · [Before (L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/291.js#L712)

```diff
-       c: () => dx
+       e: () => fP,
+       i: () => AP,
+       j: () => GP
```

#### 42. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L714-L802` → after: `L687-L699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L687-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/291.js#L687-L699) · [Before (L714-L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/291.js#L714-L802)

```diff
-     var Zx = gx(32),
-       Px = gx(11135),
-       Ux = gx(11144),
-       bx = gx(10494),
-       Fx = gx(10531),
-       fx = gx(10506),
-       zx = gx(44653),
-       kx = gx(44659),
-       sx = gx(10542),
-       ax = gx(10485),
-       wx = gx(11051),
-       Nx = gx(11160);
-     const lx = [{
-         isOpen: Px.k,
-         openButton: () => (0, bx.j)("emoteWheel"),
-         aim: xx => {
- ... (73 more removed lines; see GitHub link above)
+     const AP = "Plugin|Achievements",
+       fP = 8,
+       sP = ["snapshot", "unlock", "claimed", "progress", "seeded", "levelUp", "ui"];
+ 
+     function SP(PP) {
+       return "object" === typeof PP && null !== PP && !Array.isArray(PP)
+     }
+ 
+     function GP(PP) {
+       return SP(PP) && sP.includes(PP.achKind) ? PP : (console.warn("Ignored a malformed achievements message"), null)
+     }
+   },
+   45539: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/292.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/292.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76)

#### 1. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L4-L10` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/292.js#L4-L7) · [Before (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/292.js#L4-L10)

```diff
-   43941: (xx, px, gx) => {
-     gx.r(px), gx.d(px, {
-       getBlockFaces: () => ax,
-       getIngameIconUrl: () => lx,
-       getItemIconUrl: () => Nx,
-       getItemTextureUrl: () => wx,
-       getParticleTextureUrl: () => Ix
+   40804: (PP, JP, RP) => {
+     RP.d(JP, {
+       d: () => nP,
+       f: () => ZP
```

#### 2. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L12-L18` → after: `L9-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L9-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/292.js#L9-L26) · [Before (L12-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/292.js#L12-L18)

```diff
-     var Zx = gx(6026),
-       Px = gx(40602),
-       Ux = gx(11657),
-       bx = gx(5212);
-     const Fx = new Set,
-       fx = new Set;
-     let zx = null;
+     var AP = RP(3626),
+       fP = RP(1781),
+       sP = RP(71),
+       SP = RP(8524),
+       GP = RP(3592),
+       lP = RP(1548),
+       wP = RP(2404),
+       IP = RP(2359),
+       gP = RP(1784),
+       jP = RP(1442),
+       vP = RP(40810),
+       yP = RP(1337),
+       zP = RP.n(yP),
+       pP = RP(1630),
+       xP = RP(1706),
+       LP = RP(1521),
+ ... (2 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L20-L23` → after: `L28-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L28-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/292.js#L28-L139) · [Before (L20-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/292.js#L20-L23)

```diff
-     function kx(xx) {
-       Fx.has(xx) || (Fx.add(xx), fx.add(xx), zx ??= setTimeout((() => {
-         console.warn(`Docs gallery: no default texture for ${fx.size} names`, [...fx]), fx.clear(), zx = null
-       }), 1e3))
+     function nP() {
+       const {
+         t: PP
+       } = (0, jP.A)(), [JP, RP] = (0, sP.useState)(!1), [yP, nP] = (0, sP.useState)(null), [TP, hP] = (0, sP.useState)(1), [aP, YP] = (0, sP.useState)(!1), [iP, WP] = (0, sP.useState)(!1), mP = (0, sP.useRef)(0), OP = (0, sP.useRef)(!1), rP = (0, sP.useRef)(!1), XP = (0, sP.useRe … [truncated]
+ 
+       function NP() {
+         const PP = null !== yP && void 0 !== yP ? yP : "Rested Speed";
+         wP.gameBridge.send("wakeUp", iP ? PP : null), oP.current = null, RP(!1), nP(null), hP(1), YP(!1), WP(!1)
+       }
+ 
+       function cP() {
+         return !aP && (NP(), !0)
+       }
+       return (0, fP.h)("PlayerPhysicsTypeUpdate", (PP => {
+         PP !== oP.current && (oP.current = PP, PP === SP.s.SLEEPING ? (rP.current || (mP.current = wP.gameBridge.lookup("cameraZoom", null), rP.current = !0), OP.current = !0, wP.gameBridge.send("setCameraZoom", 3), RP(!0), hP(function() {
+           for (const PP of wP.gameBridge.lookup("blocksStandingOn", null)) {
+ ... (96 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L25-L30` → after: `L141-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L141-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/292.js#L141-L196) · [Before (L25-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/292.js#L25-L30)

```diff
- 
-     function sx(xx, px) {
-       try {
-         return (0, Ux.getDefaultTexture)(xx, px).url
-       } catch {
-         return kx(xx), null
+     const DP = (0, sP.memo)((function(PP) {
+       let {
+         children: JP,
+         restedEffect: RP,
+         pI: AP,
+         setChosenRestedEffect: fP
+       } = PP;
+       return RP === AP ? (0, HP.jsx)(gP.j, {
+         onClick: PP => {
+           PP.stopPropagation()
+         },
+         children: JP
+       }) : (0, HP.jsx)(gP.f, {
+         onClick: PP => {
+           fP(RP), PP.stopPropagation()
+         },
+ ... (40 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L33-L49` → after: `L199-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L199-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/292.js#L199-L219) · [Before (L33-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/292.js#L33-L49)

```diff
- 
-     function ax(xx) {
-       var px, gx;
-       const Ux = Px.j[xx];
-       if (!Ux || Ux.itemTexture || !Ux.textureInfo) return null;
-       const {
-         textureInfo: Fx,
-         texturePerSide: fx
-       } = Ux, zx = xx => {
-         return "string" === typeof(px = fx && Array.isArray(Fx) ? Fx[fx[xx]] : Fx) ? sx(px, bx.i.BLOCK) : px && "object" === typeof px && "animTextures" in px ? sx((0, Zx.l)(px), bx.i.BLOCK) : null;
-         var px
-       }, kx = zx(2);
-       return kx ? {
-         top: kx,
-         left: null !== (px = zx(4)) && void 0 !== px ? px : kx,
-         right: null !== (gx = zx(0)) && void 0 !== gx ? gx : kx
- ... (1 more removed lines; see GitHub link above)
+     class iP {
+       constructor(PP, JP) {
+         this.press = PP, this.release = JP, this.downAtMs = null, this.token = null, this.latched = !1
+       }
+       update(PP, JP, RP, AP) {
+         if (PP && null === this.downAtMs) return this.downAtMs = RP, this.latched = AP, void(this.token = this.press(AP));
+         null !== this.downAtMs && (this.latched ? PP && this.end() : !JP && RP - this.downAtMs >= 40 && this.end())
+       }
+       isLatched() {
+         return null !== this.downAtMs && this.latched
+       }
+       unlatch() {
+         this.latched = !1
+       }
+       cancel() {
+         null !== this.downAtMs && this.end()
+ ... (5 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L51-L55` → after: `L221-L319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L221-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/292.js#L221-L319) · [Before (L51-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/292.js#L51-L55)

```diff
- 
-     function wx(xx) {
-       var px;
-       const gx = Px.j[xx];
-       return sx(null !== (px = null === gx || void 0 === gx ? void 0 : gx.itemTexture) && void 0 !== px ? px : "string" === typeof(null === gx || void 0 === gx ? void 0 : gx.textureInfo) ? gx.textureInfo : xx, bx.i.ITEM)
+     const WP = {
+         kind: "specialAction",
+         action: "SpecialAction2"
+       },
+       mP = PP => {
+         let JP = null;
+         const RP = new aP.b,
+           AP = () => {
+             JP && (((PP, JP, RP) => {
+               switch (RP.kind) {
+                 case "reload":
+                   return void JP.specialActionUp("SpecialAction1");
+                 case "specialAction":
+                   return void JP.specialActionUp(RP.action);
+                 case "customButton":
+                   return void nP.gameBridge.send("pressCustomButton", {
+ ... (83 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L57-L60` → after: `L321-L575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L321-L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/292.js#L321-L575) · [Before (L57-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/292.js#L57-L60)

```diff
- 
-     function Nx(xx) {
-       var px, gx;
-       return Px.j[xx] ? null !== (px = null === (gx = ax(xx)) || void 0 === gx ? void 0 : gx.top) && void 0 !== px ? px : wx(xx) : null
+     var CP = RP(11002),
+       MP = RP(11056);
+     const UP = () => CP.c[(0, jP.k)().tapHoldTime].wheelMs,
+       tP = () => ((0, IP.b)(), (0, MP.c)("controllerMenuKey")),
+       bP = (PP, JP, RP) => new iP((RP => {
+         const AP = PP.bodies();
+         return {
+           bodies: AP,
+           press: JP(AP, RP)
+         }
+       }), (PP => {
+         let {
+           bodies: JP,
+           press: AP
+         } = PP;
+         RP(JP, AP)
+ ... (239 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L62-L71` → after: `L577-L703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L577-L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/292.js#L577-L703) · [Before (L62-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/292.js#L62-L71)

```diff
- 
-     function lx(xx) {
-       return sx(xx, bx.i.ICON)
-     }
- 
-     function Ix(xx) {
-       try {
-         return gx(5364)(`./${xx}.png`)
-       } catch {
-         return kx(xx), null
+     const sP = (PP, JP, RP, fP, sP) => {
+         let SP = 1;
+         return "boost" === RP.lookCurve ? SP = PP.update(JP, RP, sP) : PP.reset(),
+           function(PP, JP) {
+             let {
+               yawBoost: RP = 1,
+               aiming: fP = !1
+             } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+             const sP = (0, AP.h)((0, AP.i)(PP, JP.lookDeadzone), JP.lookCurve),
+               SP = 220 * Math.PI / 180,
+               GP = fP ? JP.aimLookSensitivity / 100 : 1,
+               lP = JP.lookSensitivityX / 100 * GP,
+               wP = JP.lookSensitivityY / 100 * GP;
+             return {
+               yawRadPerSec: sP.x * SP * lP * RP * (JP.invertLookX ? -1 : 1),
+               pitchRadPerSec: sP.y * SP * .7 * wP * (JP.invertLookY ? -1 : 1)
+ ... (111 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L75` → after: `L707-L710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L707-L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/292.js#L707-L710) · [Before (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/292.js#L75)

```diff
-   40633: (xx, px, gx) => {
+   45090: (PP, JP, RP) => {
+     RP(11203)
+   },
+   45095: (PP, JP, RP) => {
```

#### 10. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L77` → after: `L712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/292.js#L712) · [Before (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/292.js#L77)

```diff
-       b: () => Zx
+       d: () => HP
```

#### 11. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L79-L85` → after: `L714-L766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L714-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/292.js#L714-L766) · [Before (L79-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/292.js#L79-L85)

```diff
-     const Zx = {
-       "skyblock:forged:astral-astral-astral": {
-         name: "Heart of the Cosmos",
-         lore: "Three shards of the night sky, forged as one. The stars answer whoever holds it.",
-         damageMultiplier: 1.8,
-         cooldownMultiplier: .8,
-         ability: "starfall"
+     var AP = RP(23),
+       fP = RP(11134),
+       sP = RP(11139),
+       SP = RP(10529),
+       GP = RP(10562),
+       lP = RP(10541),
+       wP = RP(45103),
+       IP = RP(45106),
+       gP = RP(10573),
+       jP = RP(10502),
+       vP = RP(11046),
+       yP = RP(11164);
+     const zP = [{
+         isOpen: fP.k,
+         openButton: () => (0, SP.j)("emoteWheel"),
+         aim: PP => {
+ ... (37 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L87-L237` → after: `L768-L801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L768-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/292.js#L768-L801) · [Before (L87-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/292.js#L87-L237)

```diff
-       "skyblock:forged:astral-moonstone-sanguine": {
-         name: "Eclipse Edge",
-         lore: "Moonlight over starlight over blood: the sky goes dark wherever it is drawn.",
-         damageMultiplier: 1.7,
-         cooldownMultiplier: .81,
-         ability: "eclipseField"
-       },
-       "skyblock:forged:astral-diamond-moonstone": {
-         name: "Starcutter",
-         lore: "A blade so sharp the Forge Mother swears it once cut a falling star in two.",
-         damageMultiplier: 1.65,
-         cooldownMultiplier: .83,
-         ability: "starfall"
-       },
-       "skyblock:forged:astral-sanguine-magmasteel": {
-         name: "Triune Flame",
- ... (135 more removed lines; see GitHub link above)
+       xP = PP => (0, SP.U)(PP.openButton()),
+       LP = (PP, JP) => !(0, jP.F)(PP.frame.values, JP),
+       HP = () => {
+         let PP = null,
+           JP = !1,
+           RP = !1;
+         return GP.d.register({
+           name: "wheel",
+           isActive: () => null !== pP(),
+           peek: () => {
+             const PP = pP();
+             return PP && xP(PP) ? null : {
+               over: "gameplay",
+               stick: (0, lP.k)().swapSticks ? "right" : "left"
+             }
+           },
+ ... (18 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/293.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/293.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663)

#### 1. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4` → after: `L4-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/293.js#L4-L75) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/293.js#L4)

```diff
-   40670: (xx, px, gx) => {
+   44357: (PP, JP, RP) => {
+     RP.r(JP), RP.d(JP, {
+       getBlockFaces: () => jP,
+       getIngameIconUrl: () => zP,
+       getItemIconUrl: () => yP,
+       getItemTextureUrl: () => vP,
+       getParticleTextureUrl: () => pP
+     });
+     var AP = RP(6095),
+       fP = RP(40906),
+       sP = RP(11643),
+       SP = RP(5324);
+     const GP = new Set,
+       lP = new Set;
+     let wP = null;
+ 
+ ... (56 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L6-L8` → after: `L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/293.js#L77) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/293.js#L6-L8)

```diff
-       e: () => Ux,
-       f: () => Zx,
-       i: () => Px
+       b: () => AP
```

#### 3. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L10-L207` → after: `L79-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L79-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/293.js#L79-L178) · [Before (L10-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/293.js#L10-L207)

```diff
-     const Zx = 1 / 2.2,
-       Px = 2.2;
-     Math.sqrt(5);
-     let Ux = .001
-   },
-   40700: (xx, px, gx) => {
-     function Zx(xx) {
-       return parseInt(xx.toString().replace(/\W/g, ""))
-     }
- 
-     function Px(xx, px) {
-       let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1401298e-51;
-       return Math.abs(xx - px) <= gx
-     }
- 
-     function Ux(xx, px, gx) {
- ... (182 more removed lines; see GitHub link above)
+     const AP = {
+       "skyblock:forged:astral-astral-astral": {
+         name: "Heart of the Cosmos",
+         lore: "Three shards of the night sky, forged as one. The stars answer whoever holds it.",
+         damageMultiplier: 1.8,
+         cooldownMultiplier: .8,
+         ability: "starfall"
+       },
+       "skyblock:forged:astral-moonstone-sanguine": {
+         name: "Eclipse Edge",
+         lore: "Moonlight over starlight over blood: the sky goes dark wherever it is drawn.",
+         damageMultiplier: 1.7,
+         cooldownMultiplier: .81,
+         ability: "eclipseField"
+       },
+       "skyblock:forged:astral-diamond-moonstone": {
+ ... (84 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L209-L211` → after: `L180-L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L180-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/293.js#L180-L235) · [Before (L209-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/293.js#L209-L211)

```diff
-       }(xx, gx, px)));
-       return () => {
-         for (const xx of gx) xx?.()
+       },
+       "skyblock:forged:diamond-moonstone-gold": {
+         name: "Jeweller's Pride",
+         lore: "Too pretty to fight with. Fight with it anyway.",
+         damageMultiplier: 1.24,
+         cooldownMultiplier: .91,
+         ability: "gildedEdge"
+       },
+       "skyblock:forged:gold-gold-gold": {
+         name: "King's Ransom",
+         lore: "Worth more than the treasure it guards.",
+         damageMultiplier: 1.18,
+         cooldownMultiplier: .91,
+         ability: "gildedEdge",
+         traits: {
+           coins: 2.5
+ ... (40 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/294.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/294.js` (37 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b)

#### 1. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L3` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/294.js#L2) · [Before (L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/294.js#L3)

```diff
- export const ids = [294, 301];
+ export const ids = [294];
```

#### 2. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L5-L25` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/294.js#L4-L8) · [Before (L5-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/294.js#L5-L25)

```diff
-   41925: xx => {
-     xx.exports = function(xx) {
-       return null != xx && null != xx.constructor && "function" === typeof xx.constructor.isBuffer && xx.constructor.isBuffer(xx)
-     }
-   },
-   41913: (xx, px, gx) => {
-     var Zx = gx(41921),
-       Px = gx(41923),
-       Ux = gx(41925);
-     gx.g.__TYPEDARRAY_POOL || (gx.g.__TYPEDARRAY_POOL = {
-       UINT8: Px([32, 0]),
-       UINT16: Px([32, 0]),
-       UINT32: Px([32, 0]),
-       INT8: Px([32, 0]),
-       INT16: Px([32, 0]),
-       INT32: Px([32, 0]),
- ... (5 more removed lines; see GitHub link above)
+   40976: (PP, JP, RP) => {
+     RP.d(JP, {
+       e: () => sP,
+       h: () => AP,
+       j: () => fP
```

#### 3. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L27-L133` → after: `L10-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L10-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/294.js#L10-L13) · [Before (L27-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/294.js#L27-L133)

```diff
-     var bx = "undefined" !== typeof Uint8ClampedArray,
-       Fx = gx.g.__TYPEDARRAY_POOL;
-     Fx.UINT8C || (Fx.UINT8C = Px([32, 0])), Fx.BUFFER || (Fx.BUFFER = Px([32, 0]));
-     var fx = Fx.DATA,
-       zx = Fx.BUFFER;
- 
-     function kx(xx) {
-       if (xx) {
-         var px = xx.length || xx.byteLength,
-           gx = Zx.log2(px);
-         fx[gx].push(xx)
-       }
-     }
- 
-     function sx(xx) {
-       xx = Zx.nextPow2(xx);
- ... (91 more removed lines; see GitHub link above)
+     const AP = 1 / 2.2,
+       fP = 2.2;
+     Math.sqrt(5);
+     let sP = .001
```

#### 4. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L135` → after: `L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/294.js#L15) · [Before (L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/294.js#L135)

```diff
-   41921: (xx, px) => {
+   41003: (PP, JP, RP) => {
```

#### 5. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L137-L186` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/294.js#L17) · [Before (L137-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/294.js#L137-L186)

```diff
-       var px = 32;
-       return (xx &= -xx) && px--, 65535 & xx && (px -= 16), 16711935 & xx && (px -= 8), 252645135 & xx && (px -= 4), 858993459 & xx && (px -= 2), 1431655765 & xx && (px -= 1), px
-     }
-     px.INT_BITS = 32, px.INT_MAX = 2147483647, px.INT_MIN = -1 << 31, px.sign = function(xx) {
-       return (xx > 0) - (xx < 0)
-     }, px.abs = function(xx) {
-       var px = xx >> 31;
-       return (xx ^ px) - px
-     }, px.min = function(xx, px) {
-       return px ^ (xx ^ px) & -(xx < px)
-     }, px.max = function(xx, px) {
-       return xx ^ (xx ^ px) & -(xx < px)
-     }, px.isPow2 = function(xx) {
-       return !(xx & xx - 1) && !!xx
-     }, px.log2 = function(xx) {
-       var px, gx;
- ... (34 more removed lines; see GitHub link above)
+       return parseInt(PP.toString().replace(/\W/g, ""))
```

#### 6. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L210-L212` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/294.js#L21-L22) · [Before (L210-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/294.js#L210-L212)

```diff
-       for (var gx = 0; gx < xx; ++gx)
-         if (!(px[gx] <= px[gx + xx])) return !0;
-       return !1
+       let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1401298e-51;
+       return Math.abs(PP - JP) <= RP
```

#### 7. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L215-L245` → after: `L25-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L25-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/294.js#L25-L27) · [Before (L215-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/294.js#L215-L245)

```diff
-     function fx(xx, px, gx, Zx) {
-       for (var Px = 0, Ux = 0, bx = 0, fx = xx.length; bx < fx; ++bx) {
-         var zx = xx[bx];
-         if (!Fx(px, zx)) {
-           for (var kx = 0; kx < 2 * px; ++kx) gx[Px++] = zx[kx];
-           Zx[Ux++] = bx
-         }
-       }
-       return Ux
-     }
- 
-     function zx(xx, px, gx, Zx) {
-       var Fx = xx.length,
-         zx = px.length;
-       if (!(Fx <= 0 || zx <= 0)) {
-         var kx = xx[0].length >>> 1;
- ... (15 more removed lines; see GitHub link above)
+     function sP(PP, JP, RP) {
+       let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1401298e-51;
+       return PP < JP - AP || PP > RP + AP
```

#### 8. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L249-L435` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/294.js#L31) · [Before (L249-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/294.js#L249-L435)

```diff
-       Zx.push([xx, px])
-     }
-   },
-   41942: (xx, px) => {
-     var gx = "d",
-       Zx = "ax",
-       Px = "fp",
-       Ux = "es",
-       bx = "rs",
-       Fx = "re",
-       fx = "rb",
-       zx = "bs",
-       kx = "be",
-       sx = "bb",
-       ax = [gx, Zx, "vv", bx, Fx, fx, "ri", zx, kx, sx, "bi"];
- 
- ... (171 more removed lines; see GitHub link above)
+       return PP === JP ? PP : Math.random() * (JP - PP) + PP
```

#### 9. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L513-L522` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/294.js#L35) · [Before (L513-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/294.js#L513-L522)

```diff
-       for (var Zx = 2 * (xx + 1), Px = xx + 1; Px <= px; ++Px) {
-         for (var Ux = gx[Zx++], bx = gx[Zx++], Fx = Px, fx = Zx - 2; Fx-- > xx;) {
-           var zx = gx[fx - 2],
-             kx = gx[fx - 1];
-           if (zx < Ux) break;
-           if (zx === Ux && kx < bx) break;
-           gx[fx] = zx, gx[fx + 1] = kx, fx -= 2
-         }
-         gx[fx] = Ux, gx[fx + 1] = bx
-       }
+       return PP + (JP - PP) * RP
```

#### 10. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L526-L529` → after: `L39-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L39-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/294.js#L39-L40) · [Before (L526-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/294.js#L526-L529)

```diff
-       px *= 2;
-       var Zx = gx[xx *= 2],
-         Px = gx[xx + 1];
-       gx[xx] = gx[px], gx[xx + 1] = gx[px + 1], gx[px] = Zx, gx[px + 1] = Px
+       let AP = pP(JP - PP, 360);
+       return AP > 180 && (AP -= 360), PP + AP * jP(RP)
```

#### 11. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L533-L540` → after: `L44-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L44-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/294.js#L44-L45) · [Before (L533-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/294.js#L533-L540)

```diff
-       px *= 2, gx[xx *= 2] = gx[px], gx[xx + 1] = gx[px + 1]
-     }
- 
-     function Ux(xx, px, gx, Zx) {
-       px *= 2, gx *= 2;
-       var Px = Zx[xx *= 2],
-         Ux = Zx[xx + 1];
-       Zx[xx] = Zx[px], Zx[xx + 1] = Zx[px + 1], Zx[px] = Zx[gx], Zx[px + 1] = Zx[gx + 1], Zx[gx] = Px, Zx[gx + 1] = Ux
+       let AP;
+       return AP = PP != JP ? jP((RP - PP) / (JP - PP)) : 0, AP
```

#### 12. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L544-L1099` → after: `L49-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L49-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/294.js#L49-L51) · [Before (L544-L1099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/294.js#L544-L1099)

```diff
-       px *= 2, Px[xx *= 2] = Px[px], Px[px] = gx, Px[xx + 1] = Px[px + 1], Px[px + 1] = Zx
-     }
- 
-     function Fx(xx, px, gx) {
-       px *= 2;
-       var Zx = gx[xx *= 2],
-         Px = gx[px];
-       return !(Zx < Px) && (Zx !== Px || gx[xx + 1] > gx[px + 1])
-     }
- 
-     function fx(xx, px, gx, Zx) {
-       var Px = Zx[xx *= 2];
-       return Px < px || Px === px && Zx[xx + 1] < gx
-     }
- 
-     function zx(xx, kx, sx) {
- ... (540 more removed lines; see GitHub link above)
+       const sP = fP * fP,
+         SP = fP * sP;
+       return PP * (2 * SP - 3 * sP + 1) + RP * (-2 * SP + 3 * sP) + JP * (SP - 2 * sP + fP) + AP * (SP - sP)
```

#### 13. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L1102-L1113` → after: `L54-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L54-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/294.js#L54-L56) · [Before (L1102-L1113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/294.js#L1102-L1113)

```diff
-     function ix(xx, px) {
-       return function(gx) {
-         return xx(px(gx))
-       }
-     }
- 
-     function rx(xx) {
-       var px = -1,
-         gx = Array(xx.size);
-       return xx.forEach((function(xx) {
-         gx[++px] = xx
-       })), gx
+     function gP(PP, JP, RP, AP, fP) {
+       const sP = fP * fP;
+       return 6 * (sP - fP) * PP + (3 * sP - 4 * fP + 1) * JP + 6 * (-sP + fP) * RP + (3 * sP - 2 * fP) * AP
```

#### 14. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L1152-L1157` → after: `L60-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L60-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/294.js#L60-L62) · [Before (L1152-L1157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/294.js#L1152-L1157)

```diff
-       var px = -1,
-         gx = xx ? xx.length : 0;
-       for (this.clear(); ++px < gx;) {
-         var Zx = xx[px];
-         this.set(Zx[0], Zx[1])
-       }
+       let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+         RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
+       return Math.min(RP, Math.max(JP, PP))
```

#### 15. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L1161-L1166` → after: `L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/294.js#L66) · [Before (L1161-L1166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/294.js#L1161-L1166)

```diff
-       var px = -1,
-         gx = xx ? xx.length : 0;
-       for (this.clear(); ++px < gx;) {
-         var Zx = xx[px];
-         this.set(Zx[0], Zx[1])
-       }
+       return PP -= 2 * Math.PI * Math.floor((PP + Math.PI) / (2 * Math.PI))
```

#### 16. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L1170-L1175` → after: `L70-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L70-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/294.js#L70-L71) · [Before (L1170-L1175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/294.js#L1170-L1175)

```diff
-       var px = -1,
-         gx = xx ? xx.length : 0;
-       for (this.clear(); ++px < gx;) {
-         var Zx = xx[px];
-         this.set(Zx[0], Zx[1])
-       }
+       const JP = PP.toString(16);
+       return PP <= 15 ? ("0" + JP).toUpperCase() : JP.toUpperCase()
```

#### 17. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L1179-L1195` → after: `L75-L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L75-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/294.js#L75-L83) · [Before (L1179-L1195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/294.js#L1179-L1195)

```diff
-       this.__data__ = new Hp(xx)
-     }
- 
-     function Xp(xx, px) {
-       var gx = mp(xx) || function(xx) {
-           return function(xx) {
-             return function(xx) {
-               return !!xx && "object" == typeof xx
-             }(xx) && Ep(xx)
-           }(xx) && pp.call(xx, "callee") && (!zp.call(xx, "callee") || gp.call(xx) == Ux)
-         }(xx) ? function(xx, px) {
-           for (var gx = -1, Zx = Array(xx); ++gx < xx;) Zx[gx] = px(gx);
-           return Zx
-         }(xx.length, String) : [],
-         Zx = gx.length,
-         Px = !!Zx;
- ... (1 more removed lines; see GitHub link above)
+       if (Math.log2) return Math.floor(Math.log2(PP));
+       if (PP < 0) return NaN;
+       if (0 === PP) return -1 / 0;
+       let JP = 0;
+       if (PP < 1) {
+         for (; PP < 1;) JP++, PP *= 2;
+         JP = -JP
+       } else if (PP > 1)
+         for (; PP > 1;) JP++, PP = Math.floor(PP / 2);
```

#### 18. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L1205-L1207` → after: `L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/294.js#L88) · [Before (L1205-L1207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/294.js#L1205-L1207)

```diff
-       for (var gx = xx.length; gx--;)
-         if (rp(xx[gx][0], px)) return gx;
-       return -1
+       return PP - Math.floor(PP / JP) * JP
```

#### 19. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L1210-L1335` → after: `L91-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L91-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/294.js#L91-L92) · [Before (L1210-L1335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/294.js#L1210-L1335)

```diff
-     function Jp(xx, px, gx, Zx, Px, wx, vx) {
-       var Xx;
-       if (Zx && (Xx = wx ? Zx(xx, Px, wx, vx) : Zx(xx)), void 0 !== Xx) return Xx;
-       if (!Ap(xx)) return xx;
-       var yx = mp(xx);
-       if (yx) {
-         if (Xx = function(xx) {
-             var px = xx.length,
-               gx = xx.constructor(px);
-             px && "string" == typeof xx[0] && pp.call(xx, "index") && (gx.index = xx.index, gx.input = xx.input);
-             return gx
-           }(xx), !px) return function(xx, px) {
-           var gx = -1,
-             Zx = xx.length;
-           px || (px = Array(Zx));
-           for (; ++gx < Zx;) px[gx] = xx[gx];
- ... (110 more removed lines; see GitHub link above)
+     function xP(PP, JP, RP) {
+       return (PP - JP) / (RP - JP)
```

#### 20. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L1338-L1343` → after: `L95-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L95-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/294.js#L95-L96) · [Before (L1338-L1343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/294.js#L1338-L1343)

```diff
-     function tp(xx, px) {
-       var gx = xx.__data__;
-       return function(xx) {
-         var px = typeof xx;
-         return "string" == px || "number" == px || "symbol" == px || "boolean" == px ? "__proto__" !== xx : null === xx
-       }(px) ? gx["string" == typeof px ? "string" : "hash"] : gx.map
+     function LP(PP, JP, RP) {
+       return PP * (RP - JP) + JP
```

#### 21. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L1347-L1350` → after: `L100-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L100-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/294.js#L100-L101) · [Before (L1347-L1350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/294.js#L1347-L1350)

```diff
-       var gx = function(xx, px) {
-         return null == xx ? void 0 : xx[px]
-       }(xx, px);
-       return Qp(gx) ? gx : void 0
+       let RP = pP(JP - PP, 360);
+       return RP > 180 && (RP -= 360), RP
```

#### 22. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L1423-L1428` → after: `L105-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L105-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/294.js#L105-L106) · [Before (L1423-L1428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/294.js#L1423-L1428)

```diff
-       return !!(px = null == px ? Px : px) && ("number" == typeof xx || yx.test(xx)) && xx > -1 && xx % 1 == 0 && xx < px
-     }
- 
-     function Sp(xx) {
-       var px = xx && xx.constructor;
-       return xx === ("function" == typeof px && px.prototype || jx)
+       const RP = pP(PP, 2 * JP);
+       return JP - Math.abs(RP - JP)
```

#### 23. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L1431-L1440` → after: `L109-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L109-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/294.js#L109-L111) · [Before (L1431-L1440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/294.js#L1431-L1440)

```diff
-     function ip(xx) {
-       if (null != xx) {
-         try {
-           return xp.call(xx)
-         } catch (px) {}
-         try {
-           return xx + ""
-         } catch (px) {}
-       }
-       return ""
+     function nP(PP, JP, RP) {
+       let AP = jP(RP);
+       return AP = -2 * AP * AP * AP + 3 * AP * AP, JP * AP + PP * (1 - AP)
```

#### 24. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L1443-L1468` → after: `L114-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L114-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/294.js#L114-L116) · [Before (L1443-L1468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/294.js#L1443-L1468)

```diff
-     function rp(xx, px) {
-       return xx === px || xx !== xx && px !== px
-     }(Np && Mp(new Np(new ArrayBuffer(1))) != Yx || lp && Mp(new lp) != kx || Ip && Mp(Ip.resolve()) != wx || cp && Mp(new cp) != lx || vp && Mp(new vp) != vx) && (Mp = function(xx) {
-       var px = gp.call(xx),
-         gx = px == ax ? xx.constructor : void 0,
-         Zx = gx ? ip(gx) : void 0;
-       if (Zx) switch (Zx) {
-         case Yp:
-           return Yx;
-         case qp:
-           return kx;
-         case hp:
-           return wx;
-         case np:
-           return lx;
-         case op:
- ... (10 more removed lines; see GitHub link above)
+     function DP(PP, JP, RP) {
+       let AP;
+       return AP = Math.abs(JP - PP) <= RP ? JP : PP + Math.sign(JP - PP) * RP, AP
```

#### 25. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L1474-L1476` → after: `L119-L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L119-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/294.js#L119-L122) · [Before (L1474-L1476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/294.js#L1474-L1476)

```diff
-     function Rp(xx) {
-       var px = Ap(xx) ? gp.call(xx) : "";
-       return px == fx || px == zx
+     function TP(PP, JP, RP) {
+       const AP = HP(PP, JP);
+       let fP;
+       return fP = -RP < AP && AP < RP ? JP : DP(PP, JP = PP + AP, RP), fP
```

#### 26. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L1479-L1481` → after: `L125-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L125-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/294.js#L125-L126) · [Before (L1479-L1481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/294.js#L1479-L1481)

```diff
-     function Ap(xx) {
-       var px = typeof xx;
-       return !!xx && ("object" == px || "function" == px)
+     function hP(PP, JP, RP) {
+       return (PP - JP) / (RP - JP)
```

#### 27. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L1498-L1508` → after: `L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/294.js#L130) · [Before (L1498-L1508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/294.js#L1498-L1508)

```diff
-       for (var Zx = xx.length, Px = -1 / 0, Ux = 1 / 0, bx = 0; bx < Zx; bx++) {
-         var Fx = (gx[0][bx] - xx[bx]) / px[bx],
-           fx = (gx[1][bx] - xx[bx]) / px[bx];
-         if (Fx > fx) {
-           var zx = Fx;
-           Fx = fx, fx = zx
-         }
-         if (fx < Px || Fx > Ux) return 1 / 0;
-         Fx > Px && (Px = Fx), fx < Ux && (Ux = fx)
-       }
-       return Px > Ux ? 1 / 0 : Px
+       return (RP - JP) * PP + JP
```

#### 28. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L1523-L1604` → after: `L133-L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L133-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/294.js#L133-L135) · [Before (L1523-L1604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/294.js#L1523-L1604)

```diff
-     function Px(xx) {
-       for (var px, gx, Px = 0, Ux = xx.length, bx = 0; bx < xx.length;) {
-         for (px = xx[bx], gx = 0; bx < Ux && xx[bx] === px;) ++bx, ++gx;
-         Px += Zx.log2(gx) / 7 | 0, Px += Zx.log2(px >>> 0) / 7 | 0, Px += 2
-       }
-       return Px
-     }
-     px.size = Px, px.encode = function(xx, px) {
-       px || (px = new Uint8Array(Px(xx)));
-       for (var gx, Zx, Ux = 0, bx = px.length, Fx = 0; Fx < xx.length;) {
-         for (gx = xx[Fx], Zx = 0; Fx < xx.length && xx[Fx] === gx;) ++Fx, ++Zx;
-         for (; Ux < bx && Zx >= 128;) px[Ux++] = 128 + (127 & Zx), Zx >>>= 7;
-         if (Ux >= bx) throw new Error("RLE buffer overflow");
-         for (px[Ux++] = Zx, gx >>>= 0; Ux < bx && gx >= 128;) px[Ux++] = 128 + (127 & gx), gx >>>= 7;
-         if (Ux >= bx) throw new Error("RLE buffer overflow");
-         px[Ux++] = gx
- ... (66 more removed lines; see GitHub link above)
+     function YP(PP, JP) {
+       const RP = PP % JP;
+       return 0 === RP ? JP : YP(JP, RP)
```

#### 29. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L1607-L1610` → after: `L164-L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L164-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/294.js#L164-L172) · [Before (L1607-L1610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/294.js#L1607-L1610)

```diff
-   40777: (xx, px, gx) => {
-     gx.d(px, {
-       Color3: () => Zx.b,
-       b: () => Zx.c
+   40965: (PP, JP, RP) => {
+     RP.r(JP), RP.d(JP, {
+       Matrix: () => AP.d,
+       Quaternion: () => AP.g,
+       RegisterMathVector: () => AP.j,
+       TmpVectors: () => AP.m,
+       Vector2: () => AP.o,
+       Cy: () => AP.s,
+       Vector4: () => AP.v
```

#### 30. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L1612-L1613` → after: `L174-L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L174-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/294.js#L174-L175) · [Before (L1612-L1613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/294.js#L1612-L1613)

```diff
-     var Zx = gx(40779);
-     (0, Zx.d)()
+     var AP = RP(40968);
+     (0, AP.j)()
```

#### 31. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L1615-L1657` → after: `L177-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L177-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/294.js#L177-L185) · [Before (L1615-L1657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/294.js#L1615-L1657)

```diff
-   41373: (xx, px, gx) => {
-     gx.d(px, {
-       d: () => Px
-     });
-     var Zx = gx(41376);
-     class Px {
-       static GetPlanes(xx) {
-         const px = [];
-         for (let gx = 0; gx < 6; gx++) px.push(new Zx.d(0, 0, 0, 0));
-         return Px.GetPlanesToRef(xx, px), px
-       }
-       static GetNearPlaneToRef(xx, px) {
-         const gx = xx.m;
-         px.normal.x = gx[3] + gx[2], px.normal.y = gx[7] + gx[6], px.normal.z = gx[11] + gx[10], px.d = gx[15] + gx[14], px.normalize()
-       }
-       static GetFarPlaneToRef(xx, px) {
- ... (27 more removed lines; see GitHub link above)
+   40981: (PP, JP, RP) => {
+     function AP(PP, JP) {
+       const RP = [];
+       for (let AP = 0; AP < PP; ++AP) RP.push(JP());
+       return RP
+     }
+ 
+     function fP(PP, JP) {
+       return AP(PP, JP)
```

#### 32. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L1662` → after: `L188-L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L188-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/294.js#L188-L190) · [Before (L1662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/294.js#L1662)

```diff
-       d: () => Px
+       b: () => AP,
+       e: () => fP,
+       g: () => SP
```

#### 33. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L1664-L1740` → after: `L192-L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L192-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/294.js#L192-L211) · [Before (L1664-L1740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/294.js#L1664-L1740)

```diff
-     var Zx = gx(40666);
-     class Px {
-       constructor(xx, px, gx, Px) {
-         this.normal = new Zx.o(xx, px, gx), this.d = Px
-       }
-       dbx() {
-         return [this.normal.x, this.normal.y, this.normal.z, this.d]
-       }
-       clone() {
-         return new Px(this.normal.x, this.normal.y, this.normal.z, this.d)
-       }
-       getClassName() {
-         return "Plane"
-       }
-       getHashCode() {
-         let xx = this.normal.getHashCode();
- ... (61 more removed lines; see GitHub link above)
+     const sP = ["push", "splice", "pop", "shift", "unshift"];
+ 
+     function SP(PP, JP) {
+       const RP = sP.map((RP => function(PP, JP, RP) {
+         const AP = PP[JP];
+         if ("function" !== typeof AP) return null;
+         const fP = function() {
+           const AP = PP.length,
+             sP = fP.previous.apply(PP, arguments);
+           return RP(JP, AP), sP
+         };
+         return AP.next = fP, fP.previous = AP, PP[JP] = fP, () => {
+           const RP = fP.previous;
+           if (!RP) return;
+           const AP = fP.next;
+           AP ? (RP.next = AP, AP.previous = RP) : (RP.next = void 0, PP[JP] = RP), fP.next = void 0, fP.previous = void 0
+ ... (4 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L1745-L1758` → after: `L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/294.js#L215) · [Before (L1745-L1758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/294.js#L1745-L1758)

```diff
-   40660: (xx, px, gx) => {
-     gx.r(px), gx.d(px, {
-       Matrix: () => Zx.b,
-       Quaternion: () => Zx.d,
-       RegisterMathVector: () => Zx.g,
-       TmpVectors: () => Zx.i,
-       Vector2: () => Zx.m,
-       rN: () => Zx.o,
-       Vector4: () => Zx.s
-     });
-     var Zx = gx(40666);
-     (0, Zx.g)()
-   },
-   41721: (xx, px, gx) => {
+   41014: (PP, JP, RP) => {
```

#### 35. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L1760` → after: `L217-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L217-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/294.js#L217-L218) · [Before (L1760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/294.js#L1760)

```diff
-       d: () => Zx
+       c: () => sP,
+       f: () => fP
```

#### 36. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L1762-L1774` → after: `L220-L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L220-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/294.js#L220-L223) · [Before (L1762-L1774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/294.js#L1762-L1774)

```diff
-     class Zx {
-       constructor(xx, px, gx, Zx) {
-         this.x = xx, this.y = px, this.width = gx, this.height = Zx
-       }
-       toGlobal(xx, px) {
-         return new Zx(this.x * xx, this.y * px, this.width * xx, this.height * px)
-       }
-       toGlobalToRef(xx, px, gx) {
-         return gx.x = this.x * xx, gx.y = this.y * px, gx.width = this.width * xx, gx.height = this.height * px, this
-       }
-       clone() {
-         return new Zx(this.x, this.y, this.width, this.height)
-       }
+     const AP = {};
+ 
+     function fP(PP, JP) {
+       AP[PP] = JP
```

#### 37. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L1776-L1782` → after: `L225-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L225-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/294.js#L225-L227) · [Before (L1776-L1782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/294.js#L1776-L1782)

```diff
-   },
-   41539: (xx, px, gx) => {
-     function Zx() {
-       return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (xx => {
-         const px = 16 * Math.random() | 0;
-         return ("x" === xx ? px : 3 & px | 8).toString(16)
-       }))
+ 
+     function sP(PP) {
+       return AP[PP]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/295.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/295.js` (45 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617)

#### 1. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L2` → after: `L3`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R3) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/295.js#L3) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/295.js#L2)

```diff
- export const ids = [295, 301, 305];
+ export const ids = [295, 302];
```

#### 2. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L4-L7` → after: `L5-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L5-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/295.js#L5-L25) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/295.js#L4-L7)

```diff
-   44347: (xx, px, gx) => {
-     gx.d(px, {
-       d: () => bx,
-       g: () => Fx
+   42228: PP => {
+     PP.exports = function(PP) {
+       return null != PP && null != PP.constructor && "function" === typeof PP.constructor.isBuffer && PP.constructor.isBuffer(PP)
+     }
+   },
+   42213: (PP, JP, RP) => {
+     var AP = RP(42216),
+       fP = RP(42224),
+       sP = RP(42228);
+     RP.g.__TYPEDARRAY_POOL || (RP.g.__TYPEDARRAY_POOL = {
+       UINT8: fP([32, 0]),
+       UINT16: fP([32, 0]),
+       UINT32: fP([32, 0]),
+       INT8: fP([32, 0]),
+       INT16: fP([32, 0]),
+       INT32: fP([32, 0]),
+ ... (5 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L9-L19` → after: `L27-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L27-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/295.js#L27-L37) · [Before (L9-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/295.js#L9-L19)

```diff
-     var Zx = gx(42401),
-       Px = gx(44143),
-       Ux = gx(44319),
-       bx = {};
-     class Fx {
-       constructor(xx) {
-         this.attachedToElement = !1, this.attached = {}, this.camera = xx, this.checkInputs = () => {}
-       }
-       add(xx) {
-         const px = xx.getSimpleName();
-         this.attached[px] ? Zx.c.Warn("camera input of type " + px + " already exists on camera") : (this.attached[px] = xx, xx.camera = this.camera, xx.checkInputs && (this.checkInputs = this._addCheckInputs(xx.checkInputs.bind(xx))), this.attachedToElement && xx.attachControl(t … [truncated]
+     var SP = "undefined" !== typeof Uint8ClampedArray,
+       GP = RP.g.__TYPEDARRAY_POOL;
+     GP.UINT8C || (GP.UINT8C = fP([32, 0])), GP.BUFFER || (GP.BUFFER = fP([32, 0]));
+     var lP = GP.DATA,
+       wP = GP.BUFFER;
+ 
+     function IP(PP) {
+       if (PP) {
+         var JP = PP.length || PP.byteLength,
+           RP = AP.log2(JP);
+         lP[RP].push(PP)
```

#### 4. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L21-L24` → after: `L39-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L39-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/295.js#L39-L220) · [Before (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/295.js#L21-L24)

```diff
-       remove(xx) {
-         for (const px in this.attached) {
-           const gx = this.attached[px];
-           if (gx === xx) return gx.detachControl(), gx.camera = null, delete this.attached[px], void this.rebuildInputCheck()
+     }
+ 
+     function gP(PP) {
+       PP = AP.nextPow2(PP);
+       var JP = AP.log2(PP),
+         RP = lP[JP];
+       return RP.length > 0 ? RP.pop() : new ArrayBuffer(PP)
+     }
+ 
+     function jP(PP) {
+       return new Uint8Array(gP(PP), 0, PP)
+     }
+ 
+     function vP(PP) {
+       return new Uint16Array(gP(2 * PP), 0, PP)
+     }
+ ... (166 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L27-L30` → after: `L223-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L223-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/295.js#L223-L243) · [Before (L27-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/295.js#L27-L30)

```diff
-       removeByType(xx) {
-         for (const px in this.attached) {
-           const gx = this.attached[px];
-           gx.getClassName() === xx && (gx.detachControl(), gx.camera = null, delete this.attached[px], this.rebuildInputCheck())
+       return sP
+     }
+ 
+     function wP(PP, JP, RP, AP) {
+       var GP = PP.length,
+         wP = JP.length;
+       if (!(GP <= 0 || wP <= 0)) {
+         var IP = PP[0].length >>> 1;
+         if (!(IP <= 0)) {
+           var gP, jP = fP.mallocDouble(2 * IP * GP),
+             vP = fP.mallocInt32(GP);
+           if ((GP = lP(PP, IP, jP, vP)) > 0) {
+             if (1 === IP && AP) sP.init(GP), gP = sP.sweepComplete(IP, RP, 0, GP, jP, vP, 0, GP, jP, vP);
+             else {
+               var yP = fP.mallocDouble(2 * IP * wP),
+                 zP = fP.mallocInt32(wP);
+ ... (5 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L33-L37` → after: `L246-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L246-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/295.js#L246-L283) · [Before (L33-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/295.js#L33-L37)

```diff
-       _addCheckInputs(xx) {
-         const px = this.checkInputs;
-         return () => {
-           px(), xx()
-         }
+     }
+ 
+     function IP(PP, JP) {
+       AP.push([PP, JP])
+     }
+   },
+   42245: (PP, JP) => {
+     var RP = "d",
+       AP = "ax",
+       fP = "fp",
+       sP = "es",
+       SP = "rs",
+       GP = "re",
+       lP = "rb",
+       wP = "bs",
+       IP = "be",
+ ... (22 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L39-L40` → after: `L285-L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L285-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/295.js#L285-L364) · [Before (L39-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/295.js#L39-L40)

```diff
-       attachInput(xx) {
-         this.attachedToElement && xx.attachControl(this.noPreventDefault)
+       GP.push("if(re-rs>be-bs){"), PP ? (lP(!0, !1), GP.push("}else{"), lP(!1, !1)) : (GP.push("if(fp){"), lP(!0, !0), GP.push("}else{"), lP(!0, !1), GP.push("}}else{if(fp){"), lP(!1, !0), GP.push("}else{"), lP(!1, !1), GP.push("}")), GP.push("}}return " + JP);
+       var wP = AP.join("") + GP.join("");
+       return new Function(wP)()
+     }
+     JP.partial = vP(!1), JP.full = vP(!0)
+   },
+   42242: (PP, JP, RP) => {
+     PP.exports = function(PP, JP, RP, sP, IP, iP, WP, mP, OP) {
+       ! function(PP, JP) {
+         var RP = 8 * fP.log2(JP + 1) * (PP + 1) | 0,
+           sP = fP.nextPow2(ZP * RP);
+         DP.length < sP && (AP.free(DP), DP = AP.mallocInt32(sP));
+         var SP = fP.nextPow2(nP * RP);
+         TP.length < SP && (AP.free(TP), TP = AP.mallocDouble(SP))
+       }(PP, sP + WP);
+       var rP, XP = 0,
+ ... (64 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L42-L46` → after: `L366-L410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L366-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/295.js#L366-L410) · [Before (L42-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/295.js#L42-L46)

```diff
-       attachElement() {
-         let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         if (!this.attachedToElement) {
-           xx = !Ux.b.ForceAttachControlToAlwaysPreventDefault && xx, this.attachedToElement = !0, this.noPreventDefault = xx;
-           for (const px in this.attached) this.attached[px].attachControl(xx)
+     };
+     var AP = RP(42213),
+       fP = RP(42216),
+       sP = RP(42245),
+       SP = sP.partial,
+       GP = sP.full,
+       lP = RP(42230),
+       wP = RP(42253),
+       IP = RP(42260),
+       gP = 128,
+       jP = 1 << 22,
+       vP = 1 << 22,
+       yP = IP("!(lo>=p0)&&!(p1>=hi)", ["p0", "p1"]),
+       zP = IP("lo===p0", ["p0"]),
+       pP = IP("lo<p0", ["p0"]),
+       xP = IP("hi<=p0", ["p0"]),
+ ... (29 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L49-L52` → after: `L413-L434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L413-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/295.js#L413-L434) · [Before (L49-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/295.js#L49-L52)

```diff
-       detachElement() {
-         let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         for (const px in this.attached) this.attached[px].detachControl(), xx && (this.attached[px].camera = null);
-         this.attachedToElement = !1
+     }
+ 
+     function YP(PP, JP, RP, AP, fP, sP, SP, GP, lP, wP) {
+       var IP = 2 * PP,
+         gP = GP * IP,
+         jP = lP[gP + JP];
+       PP: for (var vP = AP, yP = AP * IP; vP < fP; ++vP, yP += IP) {
+         var zP = SP[vP];
+         if (zP !== wP) {
+           var pP = sP[yP + JP],
+             xP = sP[yP + JP + PP];
+           if (!(jP < pP || xP < jP)) {
+             for (var LP = JP + 1; LP < PP; ++LP) {
+               pP = sP[yP + LP], xP = sP[yP + LP + PP];
+               var HP = lP[gP + LP],
+                 ZP = lP[gP + LP + PP];
+ ... (6 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L54-L58` → after: `L436-L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L436-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/295.js#L436-L476) · [Before (L54-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/295.js#L54-L58)

```diff
-       rebuildInputCheck() {
-         this.checkInputs = () => {};
-         for (const xx in this.attached) {
-           const px = this.attached[xx];
-           px.checkInputs && (this.checkInputs = this._addCheckInputs(px.checkInputs.bind(px)))
+     }
+   },
+   42253: (PP, JP, RP) => {
+     PP.exports = function(PP, JP, RP, SP, GP, lP) {
+       if (SP <= RP + 1) return RP;
+       var wP = RP,
+         IP = SP,
+         gP = SP + RP >>> 1,
+         jP = 2 * PP,
+         vP = gP,
+         yP = GP[jP * gP + JP];
+       for (; wP < IP;) {
+         if (IP - wP < fP) {
+           sP(PP, JP, wP, IP, GP, lP), yP = GP[jP * gP + JP];
+           break
+         }
+ ... (25 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L61-L62` → after: `L479-L521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L479-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/295.js#L479-L521) · [Before (L61-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/295.js#L61-L62)

```diff
-       clear() {
-         this.attachedToElement && this.detachElement(!0), this.attached = {}, this.attachedToElement = !1, this.checkInputs = () => {}
+       return AP(PP, JP, RP, gP, GP, lP, GP[jP * gP + JP])
+     };
+     var AP = RP(42260)("lo<p0", ["p0"]),
+       fP = 8;
+ 
+     function sP(PP, JP, RP, AP, fP, sP) {
+       for (var SP = 2 * PP, GP = SP * (RP + 1) + JP, lP = RP + 1; lP < AP; ++lP, GP += SP)
+         for (var wP = fP[GP], IP = lP, gP = SP * (lP - 1); IP > RP && fP[gP + JP] > wP; --IP, gP -= SP) {
+           for (var jP = gP, vP = gP + SP, yP = 0; yP < SP; ++yP, ++jP, ++vP) {
+             var zP = fP[jP];
+             fP[jP] = fP[vP], fP[vP] = zP
+           }
+           var pP = sP[IP];
+           sP[IP] = sP[IP - 1], sP[IP - 1] = pP
+         }
+     }
+ ... (27 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L64-L69` → after: `L523-L590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L523-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/295.js#L523-L590) · [Before (L64-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/295.js#L64-L69)

```diff
-       serialize(xx) {
-         const px = {};
-         for (const gx in this.attached) {
-           const xx = this.attached[gx],
-             Zx = Px.e.Serialize(xx);
-           px[xx.getClassName()] = Zx
+     }
+ 
+     function AP(PP, JP, RP) {
+       JP *= 2;
+       var AP = RP[PP *= 2],
+         fP = RP[PP + 1];
+       RP[PP] = RP[JP], RP[PP + 1] = RP[JP + 1], RP[JP] = AP, RP[JP + 1] = fP
+     }
+ 
+     function fP(PP, JP, RP) {
+       JP *= 2, RP[PP *= 2] = RP[JP], RP[PP + 1] = RP[JP + 1]
+     }
+ 
+     function sP(PP, JP, RP, AP) {
+       JP *= 2, RP *= 2;
+       var fP = AP[PP *= 2],
+ ... (52 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L71-L82` → after: `L592-L637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L592-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/295.js#L592-L637) · [Before (L71-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/295.js#L71-L82)

```diff
-         xx.inputsmgr = px
-       }
-       parse(xx) {
-         const px = xx.inputsmgr;
-         if (px) {
-           this.clear();
-           for (const xx in px) {
-             const gx = bx[xx];
-             if (gx) {
-               const Zx = px[xx],
-                 Ux = Px.e.Parse((() => new gx), Zx, null);
-               this.add(Ux)
+       SP(PP, TP - 1, YP, iP, gP), SP(IP, hP + 1, WP, mP, gP), TP - 2 - PP <= JP ? RP(PP, TP - 2, gP) : wP(PP, TP - 2, gP), IP - (hP + 2) <= JP ? RP(hP + 2, IP, gP) : wP(hP + 2, IP, gP), hP - TP <= JP ? RP(TP, hP, gP) : wP(TP, hP, gP)
+     }
+   },
+   42230: (PP, JP, RP) => {
+     PP.exports = {
+       init: function(PP) {
+         var JP = fP.nextPow2(PP);
+         lP.length < JP && (AP.free(lP), lP = AP.mallocInt32(JP));
+         wP.length < JP && (AP.free(wP), wP = AP.mallocInt32(JP));
+         IP.length < JP && (AP.free(IP), IP = AP.mallocInt32(JP));
+         gP.length < JP && (AP.free(gP), gP = AP.mallocInt32(JP));
+         jP.length < JP && (AP.free(jP), jP = AP.mallocInt32(JP));
+         vP.length < JP && (AP.free(vP), vP = AP.mallocInt32(JP));
+         var RP = 8 * JP;
+         yP.length < RP && (AP.free(yP), yP = AP.mallocDouble(RP))
+       },
+ ... (30 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L85-L90` → after: `L641-L761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L641-L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/295.js#L641-L761) · [Before (L85-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/295.js#L85-L90)

```diff
-         } else
-           for (const gx in this.attached) {
-             const px = bx[this.attached[gx].getClassName()];
-             if (px) {
-               const Zx = Px.e.Parse((() => new px), xx, null);
-               this.remove(this.attached[gx]), this.add(Zx)
+         }
+       },
+       sweepComplete: function(PP, JP, RP, AP, fP, SP, GP, xP, LP, HP) {
+         for (var ZP = 0, nP = 2 * PP, DP = PP - 1, TP = nP - 1, hP = RP; hP < AP; ++hP) {
+           var aP = SP[hP] + 1 << 1,
+             YP = nP * hP;
+           yP[ZP++] = fP[YP + DP], yP[ZP++] = -aP, yP[ZP++] = fP[YP + TP], yP[ZP++] = aP
+         }
+         for (hP = GP; hP < xP; ++hP) {
+           aP = HP[hP] + 1 << 1;
+           var iP = nP * hP;
+           yP[ZP++] = LP[iP + DP], yP[ZP++] = 1 | -aP, yP[ZP++] = LP[iP + TP], yP[ZP++] = 1 | aP
+         }
+         var WP = ZP >>> 1;
+         sP(yP, WP);
+         var mP = 0,
+ ... (105 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L96-L101` → after: `L796-L820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L796-L820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/295.js#L796-L820) · [Before (L96-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/295.js#L96-L101)

```diff
-   44353: (xx, px, gx) => {
-     gx.d(px, {
-       d: () => Zx.c
-     });
-     var Zx = gx(44358);
-     (0, Zx.d)()
+   42224: PP => {
+     function JP(PP, RP, AP) {
+       var fP = 0 | PP[AP];
+       if (fP <= 0) return [];
+       var sP, SP = new Array(fP);
+       if (AP === PP.length - 1)
+         for (sP = 0; sP < fP; ++sP) SP[sP] = RP;
+       else
+         for (sP = 0; sP < fP; ++sP) SP[sP] = JP(PP, RP, AP + 1);
+       return SP
+     }
+     PP.exports = function(PP, RP) {
+       switch ("undefined" === typeof RP && (RP = 0), typeof PP) {
+         case "number":
+           if (PP > 0) return function(PP, JP) {
+             var RP, AP;
+ ... (9 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L103-L147` → after: `L822-L864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L822-L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/295.js#L822-L864) · [Before (L103-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/295.js#L103-L147)

```diff
-   44358: (xx, px, gx) => {
-     gx.d(px, {
-       c: () => kx,
-       d: () => ax
-     });
-     var Zx = gx(44117),
-       Px = gx(44122),
-       Ux = gx(40666),
-       bx = gx(40779),
-       Fx = gx(44362),
-       fx = gx(44328),
-       zx = gx(40711);
-     let kx = (() => {
-         var xx;
-         let px, gx, fx = Fx.c,
-           zx = [],
- ... (29 more removed lines; see GitHub link above)
+   42175: (PP, JP, RP) => {
+     PP.exports = function() {
+       var PP = this;
+       this.components = {}, this.comps = this.components;
+       var JP = this.components,
+         RP = 1,
+         fP = {},
+         sP = [],
+         SP = [],
+         GP = {
+           timeout: !1,
+           removals: [],
+           multiComps: []
+         };
+ 
+       function lP(PP, RP) {
+ ... (27 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L149-L150` → after: `L866-L869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L866-L869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/295.js#L866-L869) · [Before (L149-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/295.js#L149-L150)

```diff
-           getTypeID() {
-             return Fx.c.LIGHTTYPEID_HEMISPHERICLIGHT
+           PP.length = 0
+         }(GP.multiComps), GP.removals.length && function(PP) {
+           for (var JP = 0; JP < PP.length; JP++) {
+             PP[JP].flush()
```

#### 18. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L152-L153` → after: `L871-L986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L871-L986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/295.js#L871-L986) · [Before (L152-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/295.js#L152-L153)

```diff
-           prepareLightSpecificDefines(xx, px) {
-             xx["HEMILIGHT" + px] = !0
+           PP.length = 0
+         }(GP.removals)
+       }
+       this.Oz = fP, this._systems = sP, this._renderSystems = SP, this.cPP = function(JP) {
+         var AP = RP++;
+         return Array.isArray(JP) && JP.forEach((JP => PP.oV(AP, JP))), AP
+       }, this.deleteEntity = function(JP) {
+         return Object.keys(fP).forEach((PP => {
+           fP[PP].hash[JP] && lP(JP, PP)
+         })), PP
+       }, this.nsP = function(PP) {
+         if (!PP) throw new Error("Missing component definition");
+         var RP = PP.name;
+         if (!RP) throw new Error("Component definition must have a name property.");
+         if ("string" !== typeof RP) throw new Error("Component name must be a string.");
+         if ("" === RP) throw new Error("Component name must be a non-empty string.");
+ ... (100 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L155-L191` → after: `L988-L1069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L988-L1069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/295.js#L988-L1069) · [Before (L155-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/295.js#L155-L191)

```diff
-         }, (() => {
-           const Ux = "function" === typeof Symbol && Symbol.metadata ? Object.create(fx[Symbol.metadata] ?? null) : void 0;
-           px = [(0, Px.p)()], gx = [(0, Px.H)()], (0, Zx.h)(null, null, px, {
-             kind: "field",
-             name: "groundColor",
-             static: !1,
-             private: !1,
-             access: {
-               has: xx => "groundColor" in xx,
-               get: xx => xx.groundColor,
-               set: (xx, px) => {
-                 xx.groundColor = px
-               }
-             },
-             metadata: Ux
-           }, zx, kx), (0, Zx.h)(null, null, gx, {
- ... (21 more removed lines; see GitHub link above)
+         }(RP, SP, lP, sP), PP
+       }
+     };
+     var AP = RP(42183)
+   },
+   42183: PP => {
+     function JP(PP, JP) {
+       var RP = PP._map[JP];
+       if (delete PP.hash[JP], delete PP._map[JP], RP === PP.list.length - 1) PP.list.pop(), PP._idList.pop();
+       else {
+         var AP = PP.list.pop();
+         PP.list[RP] = AP;
+         var fP = PP._idList.pop();
+         PP._idList[RP] = fP, PP._map[fP] = RP
+       }
+     }
+ ... (66 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L193-L194` → after: `L1071-L1076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R1071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L1071-L1076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/295.js#L1071-L1076) · [Before (L193-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/295.js#L193-L194)

```diff
-     function ax() {
-       sx || (sx = !0, fx.b.AddNodeConstructor("Light_Type_3", ((xx, px) => () => new kx(xx, Ux.o.Zero(), px))), (0, zx.f)("BABYLON.HemisphericLight", kx))
+     function dP(PP, JP) {
+       return PP.set(JP[0], JP[1]), PP
+     }
+ 
+     function KP(PP, JP) {
+       return PP.add(JP), PP
```

#### 21. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L197` → after: `L1520-L1607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R1520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L1520-L1607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/295.js#L1520-L1607) · [Before (L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/295.js#L197)

```diff
-   40777: (xx, px, gx) => {
+   41657: (PP, JP, RP) => {
+     var AP = RP(41661);
+ 
+     function fP(PP) {
+       for (var JP, RP, fP = 0, sP = PP.length, SP = 0; SP < PP.length;) {
+         for (JP = PP[SP], RP = 0; SP < sP && PP[SP] === JP;) ++SP, ++RP;
+         fP += AP.log2(RP) / 7 | 0, fP += AP.log2(JP >>> 0) / 7 | 0, fP += 2
+       }
+       return fP
+     }
+     JP.size = fP, JP.encode = function(PP, JP) {
+       JP || (JP = new Uint8Array(fP(PP)));
+       for (var RP, AP, sP = 0, SP = JP.length, GP = 0; GP < PP.length;) {
+         for (RP = PP[GP], AP = 0; GP < PP.length && PP[GP] === RP;) ++GP, ++AP;
+         for (; sP < SP && AP >= 128;) JP[sP++] = 128 + (127 & AP), AP >>>= 7;
+         if (sP >= SP) throw new Error("RLE buffer overflow");
+ ... (72 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L199-L200` → after: `L1609-L1610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R1609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L1609-L1610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/295.js#L1609-L1610) · [Before (L199-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/295.js#L199-L200)

```diff
-       Color3: () => Zx.b,
-       b: () => Zx.c
+       Color3: () => AP.c,
+       c: () => AP.g
```

#### 23. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L202-L203` → after: `L1612-L1613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R1612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L1612-L1613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/295.js#L1612-L1613) · [Before (L202-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/295.js#L202-L203)

```diff
-     var Zx = gx(40779);
-     (0, Zx.d)()
+     var AP = RP(41088);
+     (0, AP.h)()
```

#### 24. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L205` → after: `L1615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R1615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L1615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/295.js#L1615) · [Before (L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/295.js#L205)

```diff
-   41373: (xx, px, gx) => {
+   41681: (PP, JP, RP) => {
```

#### 25. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L209` → after: `L1619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R1619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L1619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/295.js#L1619) · [Before (L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/295.js#L209)

```diff
-     var Zx = gx(41376);
+     var AP = RP(41688);
```

#### 26. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L213` → after: `L1623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R1623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L1623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/295.js#L1623) · [Before (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/295.js#L213)

```diff
-         for (let gx = 0; gx < 6; gx++) px.push(new Zx.d(0, 0, 0, 0));
+         for (let RP = 0; RP < 6; RP++) JP.push(new AP.b(0, 0, 0, 0));
```

#### 27. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L250` → after: `L1660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R1660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L1660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/295.js#L1660) · [Before (L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/295.js#L250)

```diff
-   41376: (xx, px, gx) => {
+   41688: (PP, JP, RP) => {
```

#### 28. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L252` → after: `L1662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R1662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L1662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/295.js#L1662) · [Before (L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/295.js#L252)

```diff
-       d: () => Px
+       b: () => fP
```

#### 29. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L254` → after: `L1664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R1664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L1664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/295.js#L1664) · [Before (L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/295.js#L254)

```diff
-     var Zx = gx(40666);
+     var AP = RP(40968);
```

#### 30. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L257` → after: `L1667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R1667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L1667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/295.js#L1667) · [Before (L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/295.js#L257)

```diff
-         this.normal = new Zx.o(xx, px, gx), this.d = Px
+         this.normal = new AP.s(PP, JP, RP), this.d = fP
```

#### 31. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L259` → after: `L1669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R1669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L1669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/295.js#L1669) · [Before (L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/295.js#L259)

```diff
-       dbx() {
+       sGP() {
```

#### 32. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L306` → after: `L1716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R1716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L1716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/295.js#L1716) · [Before (L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/295.js#L306)

```diff
-         return wx = 0 !== ax ? 1 / ax : 0, this.normal.x = zx * wx, this.normal.y = kx * wx, this.normal.z = sx * wx, this.d = -(this.normal.x * xx.x + this.normal.y * xx.y + this.normal.z * xx.z), this
+         return vP = 0 !== jP ? 1 / jP : 0, this.normal.x = wP * vP, this.normal.y = IP * vP, this.normal.z = gP * vP, this.d = -(this.normal.x * PP.x + this.normal.y * PP.y + this.normal.z * PP.z), this
```

#### 33. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L309` → after: `L1719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R1719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L1719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/295.js#L1719) · [Before (L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/295.js#L309)

```diff
-         return Zx.o.Dot(this.normal, xx) <= px
+         return AP.s.Dot(this.normal, PP) <= JP
```

#### 34. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L312` → after: `L1722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R1722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L1722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/295.js#L1722) · [Before (L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/295.js#L312)

```diff
-         return Zx.o.Dot(xx, this.normal) + this.d
+         return AP.s.Dot(PP, this.normal) + this.d
```

#### 35. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L326` → after: `L1736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R1736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L1736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/295.js#L1736) · [Before (L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/295.js#L326)

```diff
-         return gx.normal.iJ(px), gx.normal.normalize(), gx.d = -xx.dot(gx.normal), gx
+         return RP.normal.Wk(JP), RP.normal.normalize(), RP.d = -PP.dot(RP.normal), RP
```

#### 36. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L330` → after: `L1740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R1740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L1740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/295.js#L1740) · [Before (L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/295.js#L330)

```diff
-         return Zx.o.Dot(gx, px) + Px
+         return AP.s.Dot(RP, JP) + fP
```

#### 37. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L333` → after: `L1743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R1743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L1743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/295.js#L1743) · [Before (L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/295.js#L333)

```diff
-     Px._TmpMatrix = Zx.b.Identity()
+     fP._TmpMatrix = AP.d.Identity()
```

#### 38. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L335` → after: `L1745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R1745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L1745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/295.js#L1745) · [Before (L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/295.js#L335)

```diff
-   40660: (xx, px, gx) => {
+   40965: (PP, JP, RP) => {
```

#### 39. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L337-L343` → after: `L1747-L1753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R1747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L1747-L1753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/295.js#L1747-L1753) · [Before (L337-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/295.js#L337-L343)

```diff
-       Matrix: () => Zx.b,
-       Quaternion: () => Zx.d,
-       RegisterMathVector: () => Zx.g,
-       TmpVectors: () => Zx.i,
-       Vector2: () => Zx.m,
-       rN: () => Zx.o,
-       Vector4: () => Zx.s
+       Matrix: () => AP.d,
+       Quaternion: () => AP.g,
+       RegisterMathVector: () => AP.j,
+       TmpVectors: () => AP.m,
+       Vector2: () => AP.o,
+       Cy: () => AP.s,
+       Vector4: () => AP.v
```

#### 40. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L345-L346` → after: `L1755-L1756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R1755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L1755-L1756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/295.js#L1755-L1756) · [Before (L345-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/295.js#L345-L346)

```diff
-     var Zx = gx(40666);
-     (0, Zx.g)()
+     var AP = RP(40968);
+     (0, AP.j)()
```

#### 41. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L348` → after: `L1758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R1758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L1758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/295.js#L1758) · [Before (L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/295.js#L348)

```diff
-   41721: (xx, px, gx) => {
+   42036: (PP, JP, RP) => {
```

#### 42. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L350` → after: `L1760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R1760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L1760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/295.js#L1760) · [Before (L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/295.js#L350)

```diff
-       d: () => Zx
+       b: () => AP
```

#### 43. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L367-L751` → after: `L1777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R1777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L1777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/295.js#L1777) · [Before (L367-L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/295.js#L367-L751)

```diff
-   44506: (xx, px, gx) => {
-     gx.d(px, {
-       c: () => zx
-     });
-     var Zx = gx(40666),
-       Px = gx(40779),
-       Ux = gx(44508),
-       bx = gx(44517),
-       Fx = gx(44533);
- 
-     function fx(xx) {
-       let px = [0, 1, 2, 0, 2, 3, 4, 5, 6, 4, 6, 7, 8, 9, 10, 8, 10, 11, 12, 13, 14, 12, 14, 15, 16, 17, 18, 16, 18, 19, 20, 21, 22, 20, 22, 23];
-       const gx = [0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0],
-         Ux = [],
-         fx = xx.width || xx.size || 1,
-         zx = xx.height || xx.size || 1,
- ... (369 more removed lines; see GitHub link above)
+   41835: (PP, JP, RP) => {
```

#### 44. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L755` → after: `L1781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R1781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L1781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/295.js#L1781) · [Before (L755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/295.js#L755)

```diff
-         return ("x" === xx ? px : 3 & px | 8).toString(16)
+         return ("x" === PP ? JP : 3 & JP | 8).toString(16)
```

#### 45. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L759` → after: `L1785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R1785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L1785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/295.js#L1785) · [Before (L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/295.js#L759)

```diff
-       d: () => Zx
+       e: () => AP
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/296.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/296.js` (55 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486)

#### 1. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/296.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/296.js#L2)

```diff
- export const ids = [296, 301];
+ export const ids = [296, 302, 306];
```

#### 2. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/296.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/296.js#L4)

```diff
-   57266: (xx, px, gx) => {
+   44792: (PP, JP, RP) => {
```

#### 3. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/296.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/296.js#L6)

```diff
-       d: () => bx
+       c: () => SP,
+       e: () => GP
```

#### 4. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L8-L10` → after: `L9-L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L9-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/296.js#L9-L191) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/296.js#L8-L10)

```diff
-     var Zx = gx(57191),
-       Px = gx(44114);
-     let Ux = !1;
+     var AP = RP(42702),
+       fP = RP(44574),
+       sP = RP(44764),
+       SP = {};
+     class GP {
+       constructor(PP) {
+         this.attachedToElement = !1, this.attached = {}, this.camera = PP, this.checkInputs = () => {}
+       }
+       add(PP) {
+         const JP = PP.getSimpleName();
+         this.attached[JP] ? AP.e.Warn("camera input of type " + JP + " already exists on camera") : (this.attached[JP] = PP, PP.camera = this.camera, PP.checkInputs && (this.checkInputs = this._addCheckInputs(PP.checkInputs.bind(PP))), this.attachedToElement && PP.attachControl(t … [truncated]
+       }
+       remove(PP) {
+         for (const JP in this.attached) {
+           const RP = this.attached[JP];
+           if (RP === PP) return RP.detachControl(), RP.camera = null, delete this.attached[JP], void this.rebuildInputCheck()
+ ... (167 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L13-L30` → after: `L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/296.js#L194) · [Before (L13-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/296.js#L13-L30)

```diff
-       Ux || (Ux = !0, Px.d.prototype._sphericalPolynomialTargetSize = 0, Px.d.prototype.forceSphericalPolynomialsRecompute = function() {
-         this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
-       }, Object.defineProperty(Px.d.prototype, "sphericalPolynomial", {
-         get: function() {
-           if (this._texture) {
-             if (this._texture._sphericalPolynomial || this._texture._sphericalPolynomialComputed) return this._texture._sphericalPolynomial;
-             if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = Zx.e.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolynomialCo … [truncated]
-               this._texture._sphericalPolynomial = xx, this._texture._sphericalPolynomialComputed = !0
-             }))), null
-           }
-           return null
-         },
-         set: function(xx) {
-           this._texture && (this._texture._sphericalPolynomial = xx)
-         },
-         enumerable: !0,
- ... (2 more removed lines; see GitHub link above)
+       gP || (gP = !0, lP.e.AddNodeConstructor("Light_Type_3", ((PP, JP) => () => new IP(PP, sP.s.Zero(), JP))), (0, wP.f)("BABYLON.HemisphericLight", IP))
```

#### 6. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L33` → after: `L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/296.js#L197) · [Before (L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/296.js#L33)

```diff
-   40777: (xx, px, gx) => {
+   41084: (PP, JP, RP) => {
```

#### 7. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L35-L36` → after: `L199-L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L199-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/296.js#L199-L200) · [Before (L35-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/296.js#L35-L36)

```diff
-       Color3: () => Zx.b,
-       b: () => Zx.c
+       Color3: () => AP.c,
+       c: () => AP.g
```

#### 8. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L38-L39` → after: `L202-L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L202-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/296.js#L202-L203) · [Before (L38-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/296.js#L38-L39)

```diff
-     var Zx = gx(40779);
-     (0, Zx.d)()
+     var AP = RP(41088);
+     (0, AP.h)()
```

#### 9. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L41` → after: `L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/296.js#L205) · [Before (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/296.js#L41)

```diff
-   41373: (xx, px, gx) => {
+   41681: (PP, JP, RP) => {
```

#### 10. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L45` → after: `L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/296.js#L209) · [Before (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/296.js#L45)

```diff
-     var Zx = gx(41376);
+     var AP = RP(41688);
```

#### 11. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L49` → after: `L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/296.js#L213) · [Before (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/296.js#L49)

```diff
-         for (let gx = 0; gx < 6; gx++) px.push(new Zx.d(0, 0, 0, 0));
+         for (let RP = 0; RP < 6; RP++) JP.push(new AP.b(0, 0, 0, 0));
```

#### 12. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L86` → after: `L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/296.js#L250) · [Before (L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/296.js#L86)

```diff
-   41376: (xx, px, gx) => {
+   41688: (PP, JP, RP) => {
```

#### 13. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L88` → after: `L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/296.js#L252) · [Before (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/296.js#L88)

```diff
-       d: () => Px
+       b: () => fP
```

#### 14. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L90` → after: `L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/296.js#L254) · [Before (L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/296.js#L90)

```diff
-     var Zx = gx(40666);
+     var AP = RP(40968);
```

#### 15. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L93` → after: `L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/296.js#L257) · [Before (L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/296.js#L93)

```diff
-         this.normal = new Zx.o(xx, px, gx), this.d = Px
+         this.normal = new AP.s(PP, JP, RP), this.d = fP
```

#### 16. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L95` → after: `L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/296.js#L259) · [Before (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/296.js#L95)

```diff
-       dbx() {
+       sGP() {
```

#### 17. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L142` → after: `L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/296.js#L306) · [Before (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/296.js#L142)

```diff
-         return wx = 0 !== ax ? 1 / ax : 0, this.normal.x = zx * wx, this.normal.y = kx * wx, this.normal.z = sx * wx, this.d = -(this.normal.x * xx.x + this.normal.y * xx.y + this.normal.z * xx.z), this
+         return vP = 0 !== jP ? 1 / jP : 0, this.normal.x = wP * vP, this.normal.y = IP * vP, this.normal.z = gP * vP, this.d = -(this.normal.x * PP.x + this.normal.y * PP.y + this.normal.z * PP.z), this
```

#### 18. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L145` → after: `L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/296.js#L309) · [Before (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/296.js#L145)

```diff
-         return Zx.o.Dot(this.normal, xx) <= px
+         return AP.s.Dot(this.normal, PP) <= JP
```

#### 19. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L148` → after: `L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/296.js#L312) · [Before (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/296.js#L148)

```diff
-         return Zx.o.Dot(xx, this.normal) + this.d
+         return AP.s.Dot(PP, this.normal) + this.d
```

#### 20. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L162` → after: `L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/296.js#L326) · [Before (L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/296.js#L162)

```diff
-         return gx.normal.iJ(px), gx.normal.normalize(), gx.d = -xx.dot(gx.normal), gx
+         return RP.normal.Wk(JP), RP.normal.normalize(), RP.d = -PP.dot(RP.normal), RP
```

#### 21. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L166` → after: `L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/296.js#L330) · [Before (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/296.js#L166)

```diff
-         return Zx.o.Dot(gx, px) + Px
+         return AP.s.Dot(RP, JP) + fP
```

#### 22. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L169` → after: `L333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/296.js#L333) · [Before (L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/296.js#L169)

```diff
-     Px._TmpMatrix = Zx.b.Identity()
+     fP._TmpMatrix = AP.d.Identity()
```

#### 23. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L171` → after: `L335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/296.js#L335) · [Before (L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/296.js#L171)

```diff
-   40660: (xx, px, gx) => {
+   40965: (PP, JP, RP) => {
```

#### 24. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L173-L179` → after: `L337-L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L337-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/296.js#L337-L343) · [Before (L173-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/296.js#L173-L179)

```diff
-       Matrix: () => Zx.b,
-       Quaternion: () => Zx.d,
-       RegisterMathVector: () => Zx.g,
-       TmpVectors: () => Zx.i,
-       Vector2: () => Zx.m,
-       rN: () => Zx.o,
-       Vector4: () => Zx.s
+       Matrix: () => AP.d,
+       Quaternion: () => AP.g,
+       RegisterMathVector: () => AP.j,
+       TmpVectors: () => AP.m,
+       Vector2: () => AP.o,
+       Cy: () => AP.s,
+       Vector4: () => AP.v
```

#### 25. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L181-L182` → after: `L345-L346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L345-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/296.js#L345-L346) · [Before (L181-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/296.js#L181-L182)

```diff
-     var Zx = gx(40666);
-     (0, Zx.g)()
+     var AP = RP(40968);
+     (0, AP.j)()
```

#### 26. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L184` → after: `L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/296.js#L348) · [Before (L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/296.js#L184)

```diff
-   41721: (xx, px, gx) => {
+   42036: (PP, JP, RP) => {
```

#### 27. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L186` → after: `L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/296.js#L350) · [Before (L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/296.js#L186)

```diff
-       d: () => Zx
+       b: () => AP
```

#### 28. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L203` → after: `L367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/296.js#L367) · [Before (L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/296.js#L203)

```diff
-   57191: (xx, px, gx) => {
+   44952: (PP, JP, RP) => {
```

#### 29. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L205` → after: `L369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/296.js#L369) · [Before (L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/296.js#L205)

```diff
-       e: () => zx
+       d: () => wP
```

#### 30. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L207-L214` → after: `L371-L425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L371-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/296.js#L371-L425) · [Before (L207-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/296.js#L207-L214)

```diff
-     var Zx = gx(40666),
-       Px = gx(40700),
-       Ux = gx(44107),
-       bx = gx(40670),
-       Fx = gx(40779);
-     class fx {
-       constructor(xx, px, gx, Zx) {
-         this.name = xx, this.worldAxisForNormal = px, this.worldAxisForFileX = gx, this.worldAxisForFileY = Zx
+     var AP = RP(40968),
+       fP = RP(41088),
+       sP = RP(44955),
+       SP = RP(44969),
+       GP = RP(44984);
+ 
+     function lP(PP) {
+       let JP = [0, 1, 2, 0, 2, 3, 4, 5, 6, 4, 6, 7, 8, 9, 10, 8, 10, 11, 12, 13, 14, 12, 14, 15, 16, 17, 18, 16, 18, 19, 20, 21, 22, 20, 22, 23];
+       const RP = [0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0],
+         sP = [],
+         lP = PP.width || PP.size || 1,
+         wP = PP.height || PP.size || 1,
+         IP = PP.depth || PP.size || 1,
+         gP = PP.wrap || !1;
+       let jP = void 0 === PP.topBaseAt ? 1 : PP.topBaseAt,
+         vP = void 0 === PP.bottomBaseAt ? 0 : PP.bottomBaseAt;
+ ... (39 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L217-L283` → after: `L429-L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L429-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/296.js#L429-L480) · [Before (L217-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/296.js#L217-L283)

```diff
-     class zx {
-       static _NearestPow2Floor(xx) {
-         return xx <= 1 ? 1 : 1 << Math.floor(Math.log2(xx))
-       }
-       static ConvertCubeMapTextureToSphericalPolynomial(xx) {
-         if (!xx.isCube) return null;
-         xx.pG()?.uN().flushFramebuffer();
-         const px = xx.getSize().width,
-           gx = xx._sphericalPolynomialTargetSize,
-           Zx = gx > 0 ? this._NearestPow2Floor(gx) : 0,
-           Px = !xx.noMipmap && !0 === xx._texture?.generateMipMaps,
-           Ux = Zx > 0 && Zx < px && Px,
-           bx = Ux ? Math.max(0, Math.round(Math.log2(px / Zx))) : 0,
-           Fx = Ux ? Math.max(1, Math.floor(px / Math.pow(2, bx))) : px,
-           fx = xx.readPixels(0, bx, void 0, !1),
-           zx = xx.readPixels(1, bx, void 0, !1);
- ... (51 more removed lines; see GitHub link above)
+ 
+     function wP(PP) {
+       let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
+         RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+       const AP = new sP.c(PP, RP);
+       JP.sideOrientation = sP.c._GetDefaultSideOrientation(JP.sideOrientation), AP._originalBuilderSideOrientation = JP.sideOrientation;
+       return lP(JP).applyToMesh(AP, JP.updatable), AP
+     }
+     let IP = !1;
+     IP || (IP = !0, SP.b.CreateBox = lP, sP.c.CreateBox = function(PP, JP) {
+       return wP(PP, {
+         size: JP,
+         sideOrientation: arguments.length > 4 ? arguments[4] : void 0,
+         updatable: arguments.length > 3 ? arguments[3] : void 0
+       }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
+     })
+ ... (36 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L291-L338` → after: `L485-L523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L485-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/296.js#L485-L523) · [Before (L291-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/296.js#L291-L338)

```diff
-       static ConvertCubeMapToSphericalPolynomial(xx) {
-         let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         const gx = px > 0 ? this._NearestPow2Floor(px) : 0;
-         if (gx > 0 && xx.size > gx) {
-           const px = 5 === xx.format ? 4 : 3,
-             Zx = ["right", "left", "up", "down", "front", "back"],
-             Px = {};
-           for (const Ux of Zx) Px[Ux] = this._DownsampleFace(xx[Ux], xx.size, gx, px);
-           xx = {
-             ...xx,
-             ...Px,
-             size: gx
-           }
-         }
-         const Zx = new Ux.b;
-         let fx = 0;
- ... (32 more removed lines; see GitHub link above)
+       const lP = new sP.b;
+       return lP.indices = JP, lP.positions = RP, fP && (lP.colors = SP), lP
+     }
+ 
+     function IP(PP) {
+       const JP = PP.dashSize || 3,
+         RP = PP.gapSize || 1,
+         fP = PP.dashNb || 200,
+         SP = PP.points,
+         GP = [],
+         lP = [],
+         wP = AP.s.Zero();
+       let IP, gP, jP, vP = 0,
+         yP = 0;
+       for (jP = 0; jP < SP.length - 1; jP++) SP[jP + 1].subtractToRef(SP[jP], wP), vP += wP.length();
+       const zP = vP / fP,
+ ... (23 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L340-L341` → after: `L525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/296.js#L525) · [Before (L340-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/296.js#L340-L341)

```diff
-         const wx = 6 * (4 * Math.PI) / 6 / fx;
-         return Zx.scaleInPlace(wx), Zx.convertIncidentRadianceToIrradiance(), Zx.convertIrradianceToLambertianRadiance(), Ux.c.FromHarmonics(Zx)
+         return AP.updateVerticesData(GP.k.PositionKind, PP, !1, !1), sP && JP && AP.updateVerticesData(GP.k.ColorKind, JP, !1, !1), AP.refreshBoundingInfo(), AP
```

#### 34. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L344-L359` → after: `L531-L542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L531-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/296.js#L531-L542) · [Before (L344-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/296.js#L344-L359)

```diff
-     zx._FileFaces = [new fx("right", new Zx.o(1, 0, 0), new Zx.o(0, 0, -1), new Zx.o(0, -1, 0)), new fx("left", new Zx.o(-1, 0, 0), new Zx.o(0, 0, 1), new Zx.o(0, -1, 0)), new fx("up", new Zx.o(0, 1, 0), new Zx.o(1, 0, 0), new Zx.o(0, 0, 1)), new fx("down", new Zx.o(0, -1, 0), ne … [truncated]
-   },
-   57068: (xx, px, gx) => {
-     gx.d(px, {
-       d: () => Zx.i,
-       g: () => Zx.q
-     });
-     var Zx = gx(44160);
-     (0, Zx.u)()
-   },
-   41539: (xx, px, gx) => {
-     function Zx() {
-       return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (xx => {
-         const px = 16 * Math.random() | 0;
-         return ("x" === xx ? px : 3 & px | 8).toString(16)
-       }))
+ 
+     function jP(PP, JP) {
+       let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+       const AP = JP.colors ? [JP.colors] : null;
+       return gP(PP, {
+         lines: [JP.points],
+         updatable: JP.updatable,
+         instance: JP.instance,
+         colors: AP,
+         useVertexAlpha: JP.useVertexAlpha,
+         material: JP.material
+       }, RP)
```

#### 35. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L361-L400` → after: `L544-L563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L544-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/296.js#L544-L563) · [Before (L361-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/296.js#L361-L400)

```diff
-     gx.d(px, {
-       d: () => Zx
-     })
-   },
-   57239: (xx, px, gx) => {
-     gx.d(px, {
-       d: () => Ux
-     });
-     var Zx = gx(57221),
-       Px = gx(57245);
-     class Ux {
-       static ExpandRGBDTexture(xx) {
-         const px = xx._texture;
-         if (!px || !xx.isRGBD) return;
-         const Px = px.uN(),
-           Ux = Px.getCaps(),
- ... (24 more removed lines; see GitHub link above)
+ 
+     function vP(PP, JP) {
+       let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+       const sP = JP.points,
+         GP = JP.instance,
+         wP = JP.gapSize || 1,
+         gP = JP.dashSize || 3;
+       if (GP) {
+         const PP = PP => {
+           const JP = AP.s.Zero(),
+             RP = PP.length / 6;
+           let fP, SP, lP, wP, IP = 0,
+             gP = 0;
+           for (lP = 0; lP < sP.length - 1; lP++) sP[lP + 1].subtractToRef(sP[lP], JP), IP += JP.length();
+           const jP = IP / RP,
+             vP = GP._creationDataStorage.dashSize,
+ ... (4 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L402-L406` → after: `L565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/296.js#L565) · [Before (L402-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/296.js#L402-L406)

```diff
-         Fx && (bx ? fx() : xx.onLoadObservable.addOnce(fx))
-       }
-       static async EncodeTextureToRGBD(xx, px) {
-         let Zx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-         return px.uN().isWebGPU ? await gx.e(703).then((() => gx(67767))) : await gx.e(685).then((() => gx(67761))), await (0, Px.e)("rgbdEncode", xx, px, Zx, 1, 5)
+         return (JP.dashNb || JP.dashSize || JP.gapSize || JP.useVertexAlpha || JP.material) && lP.e.Warn("You have used an option other than points with the instance option. Please be aware that these other options will be ignored."), GP.updateMeshPositions(PP, !1), GP
```

#### 37. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L410-L420` → after: `L588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/296.js#L588) · [Before (L410-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/296.js#L410-L420)

```diff
-   67602: (xx, px, gx) => {
-     gx.r(px), gx.d(px, {
-       AsyncLoop: () => Zx.c,
-       RegisterTools: () => Zx.d,
-       Tools: () => Zx.e,
-       className: () => Zx.h
-     });
-     var Zx = gx(44214);
-     (0, Zx.d)()
-   },
-   57285: (xx, px, gx) => {
+   45010: (PP, JP, RP) => {
```

#### 38. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L422` → after: `L590-L591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L590-L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/296.js#L590-L591) · [Before (L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/296.js#L422)

```diff
-       b: () => Px
+       b: () => jP,
+       c: () => zP
```

#### 39. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L424` → after: `L593-L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L593-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/296.js#L593-L603) · [Before (L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/296.js#L424)

```diff
-     class Zx {
+     var AP, fP, sP = RP(41088),
+       SP = RP(44680),
+       GP = RP(44955),
+       lP = RP(45013),
+       wP = RP(44842),
+       IP = RP(45017),
+       gP = RP(44430);
+     class jP extends GP.c {
+       _isShaderMaterial(PP) {
+         return !!PP && "ShaderMaterial" === PP.getClassName()
+       }
```

#### 40. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L426-L429` → after: `L605-L631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L605-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/296.js#L605-L631) · [Before (L426-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/296.js#L426-L429)

```diff
-         this._pendingActions = new Array, this._workerInfos = xx.map((xx => ({
-           workerPromise: Promise.resolve(xx),
-           idle: !0
-         })))
+         let JP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
+           AP = arguments.length > 5 ? arguments[5] : void 0,
+           fP = arguments.length > 6 ? arguments[6] : void 0,
+           GP = arguments.length > 7 ? arguments[7] : void 0;
+         super(PP, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null, JP, arguments.length > 4 ? arguments[4] : void 0), this.useVertexColor = AP, this.useVertexAlpha = fP, this.color = new  … [truncated]
+         const lP = {
+           attributes: [SP.k.PositionKind],
+           uniforms: ["world", "viewProjection"],
+           needAlphaBlending: !0,
+           defines: [],
+           useClipPlane: null,
+           shaderLanguage: 0
+         };
+         if (this.useVertexAlpha ? lP.defines.push("#define VERTEXALPHA") : lP.needAlphaBlending = !1, this.useVertexColor ? (lP.defines.push("#define VERTEXCOLOR"), lP.attributes.push(SP.k.ColorKind)) : (lP.uniforms.push("color"), this._color4 = new sP.g), GP) this.material = GP;
+         else {
+           this.YM().Ky().isWebGPU && !jP.ForceGLSL && (this._shaderLanguage = 1), lP.shaderLanguage = this._shaderLanguage, lP.extraInitializationsAsync = async () => {
+ ... (11 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L431-L435` → after: `L633-L637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L633-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/296.js#L633-L637) · [Before (L431-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/296.js#L431-L435)

```diff
-       dispose() {
-         for (const xx of this._workerInfos) xx.workerPromise.then((xx => {
-           xx.terminate()
-         }));
-         this._workerInfos.length = 0, this._pendingActions.length = 0
+       set material(PP) {
+         const JP = this.material;
+         if (JP === PP) return;
+         const RP = JP && this._ownsMaterial;
+         this._ownsMaterial = !1, this._setInternalMaterial(PP), RP && JP?.dispose()
```

#### 42. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L437-L438` → after: `L639-L640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L639-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/296.js#L639-L640) · [Before (L437-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/296.js#L437-L438)

```diff
-       push(xx) {
-         this._executeOnIdleWorker(xx) || this._pendingActions.push(xx)
+       _setInternalMaterial(PP) {
+         this._setMaterial(PP), this.material && (this.material.fillMode = wP.c.LineListDrawMode, this.material.disableLighting = !0)
```

#### 43. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L440-L442` → after: `L642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/296.js#L642) · [Before (L440-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/296.js#L440-L442)

```diff
-       _executeOnIdleWorker(xx) {
-         for (const px of this._workerInfos)
-           if (px.idle) return this._execute(px, xx), !0;
+       get checkCollisions() {
```

#### 44. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L445-L451` → after: `L645-L662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L645-L662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/296.js#L645-L662) · [Before (L445-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/296.js#L445-L451)

```diff
-       _execute(xx, px) {
-         xx.idle = !1, xx.workerPromise.then((gx => {
-           px(gx, (() => {
-             const px = this._pendingActions.shift();
-             px ? this._execute(xx, px) : xx.idle = !0
-           }))
-         }))
+       set checkCollisions(PP) {}
+       _bind(PP, JP) {
+         if (!this._geometry) return this;
+         const RP = this.isUnIndexed ? null : this._geometry.getIndexBuffer();
+         if (!this._userInstancedBuffersStorage || this.hasThinInstances ? this._geometry._bind(JP, RP) : this._geometry._bind(JP, RP, this._userInstancedBuffersStorage.vertexBuffers, this._userInstancedBuffersStorage.vertexArrayObjects), !this.useVertexColor && this._isShaderMate … [truncated]
+           const {
+             r: PP,
+             g: JP,
+             b: RP
+           } = this.color;
+           this._color4.set(PP, JP, RP, this.alpha), this.material.setColor4("color", this._color4)
+         }
+         return this
+       }
+       _draw(PP, JP, RP) {
+         if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return this;
+ ... (2 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L453-L457` → after: `L664-L683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L664-L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/296.js#L664-L683) · [Before (L453-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/296.js#L453-L457)

```diff
-     }
-     class Px extends Zx {
-       constructor(xx, px) {
-         let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Px.DefaultOptions;
-         super([]), this._maxWorkers = xx, this._createWorkerAsync = px, this._options = gx
+       dispose(PP) {
+         let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         (arguments.length > 2 ? arguments[2] : void 0) || (this._ownsMaterial || JP) && this.material?.dispose(!1, !1, !0), super.dispose(PP)
+       }
+       clone(PP) {
+         let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+           RP = arguments.length > 2 ? arguments[2] : void 0;
+         if (JP && void 0 === JP._addToSceneRootNodes) {
+           const RP = JP;
+           return RP.source = this, new jP(PP, this.YM(), RP.parent, RP.source, RP.doNotCloneChildren)
+         }
+         return new jP(PP, this.YM(), JP, this, RP)
+       }
+       createInstance(PP) {
+         const JP = new vP(PP, this);
+         if (this.sE) {
+ ... (4 more added lines; see GitHub link above)
```

#### 46. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L459-L467` → after: `L685-L686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L685-L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/296.js#L685-L686) · [Before (L459-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/296.js#L459-L467)

```diff
-       push(xx) {
-         if (!this._executeOnIdleWorker(xx))
-           if (this._workerInfos.length < this._maxWorkers) {
-             const px = {
-               workerPromise: this._createWorkerAsync(),
-               idle: !1
-             };
-             this._workerInfos.push(px), this._execute(px, xx)
-           } else this._pendingActions.push(xx)
+       serialize(PP) {
+         super.serialize(PP), PP.color = this.color.sGP(), PP.alpha = this.alpha
```

#### 47. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L469-L479` → after: `L688-L690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L688-L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/296.js#L688-L690) · [Before (L469-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/296.js#L469-L479)

```diff
-       _execute(xx, px) {
-         xx.timeoutId && (clearTimeout(xx.timeoutId), delete xx.timeoutId), super._execute(xx, ((gx, Zx) => {
-           px(gx, (() => {
-             Zx(), xx.idle && (xx.timeoutId = setTimeout((() => {
-               xx.workerPromise.then((xx => {
-                 xx.terminate()
-               }));
-               const px = this._workerInfos.indexOf(xx); - 1 !== px && this._workerInfos.splice(px, 1)
-             }), this._options.idleTimeElapsedBeforeRelease))
-           }))
-         }))
+       static Parse(PP, JP) {
+         const RP = new jP(PP.name, JP);
+         return RP.color = sP.c.FromArray(PP.color), RP.alpha = PP.alpha, RP
```

#### 48. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L482-L483` → after: `L693-L700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L693-L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/296.js#L693-L700) · [Before (L482-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/296.js#L482-L483)

```diff
-     Px.DefaultOptions = {
-       idleTimeElapsedBeforeRelease: 1e3
+     jP.ForceGLSL = !1;
+     class vP extends lP.e {
+       constructor(PP, JP) {
+         super(PP, JP), this.intersectionThreshold = JP.intersectionThreshold
+       }
+       getClassName() {
+         return "InstancedLinesMesh"
+       }
```

#### 49. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L486-L613` → after: `L708-L710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L708-L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/296.js#L708-L710) · [Before (L486-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/296.js#L486-L613)

```diff
-   67630: (xx, px, gx) => {
-     gx.r(px), gx.d(px, {
-       AbstractThreeMfSerializer: () => iF,
-       BVHExporter: () => Tb,
-       ContentTypeFileName: () => NF,
-       DefaultXmlSerializerFormatOptions: () => Mb,
-       DefaultXmlSerializerNumberOptions: () => Vb,
-       EXT_lights_area: () => cP,
-       EXT_mesh_gpu_instancing: () => tZ,
-       EXT_texture_avif: () => Ub,
-       EXT_texture_webp: () => pb,
-       GLTF2Export: () => QZ,
-       GLTFData: () => zx,
-       GetXmlFieldMeta: () => Qb,
-       GetXmlName: () => Kb,
-       IsQualifiedName: () => Cb,
- ... (112 more removed lines; see GitHub link above)
+   42694: (PP, JP, RP) => {
+     RP.d(JP, {
+       b: () => sP
```

#### 50. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L615-L617` → after: `L712-L715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L712-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/296.js#L712-L715) · [Before (L615-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/296.js#L615-L617)

```diff
-     var Zx = gx(40660),
-       Px = gx(67602),
-       Ux = gx(44391);
+     var AP = RP(42702);
+     const fP = (PP, JP, RP) => PP ? PP.getClassName && "Mesh" === PP.getClassName() ? null : !PP.getClassName || "SubMesh" !== PP.getClassName() && "PhysicsBody" !== PP.getClassName() ? PP.clone ? PP.clone() : Array.isArray(PP) ? PP.slice() : RP && "object" === typeof PP ? {
+       ...PP
+     } : null : PP.clone(JP) : null;
```

#### 51. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L619-L624` → after: `L717-L730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L717-L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/296.js#L717-L730) · [Before (L619-L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/296.js#L619-L624)

```diff
-       static OBJ(xx, px, gx, bx) {
-         const Fx = [];
-         let fx = 1,
-           zx = 1;
-         px && (gx || (gx = "mat"), Fx.push("mtllib " + gx + ".mtl"));
-         for (let kx = 0; kx < xx.length; kx++) {
+       static DeepCopy(PP, JP, RP, sP) {
+         let SP = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+         const GP = function(PP) {
+           const JP = [];
+           do {
+             const RP = Object.getOwnPropertyNames(PP);
+             for (const PP of RP) - 1 === JP.indexOf(PP) && JP.push(PP)
+           } while (PP = Object.getPrototypeOf(PP));
+           return JP
+         }(PP);
+         for (const wP of GP) {
+           if ("_" === wP[0] && (!sP || -1 === sP.indexOf(wP))) continue;
+           if (wP.endsWith("Observable")) continue;
+           if (RP && -1 !== RP.indexOf(wP)) continue;
```

#### 52. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L626-L667` → after: `L732-L745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L732-L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/296.js#L732-L745) · [Before (L626-L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/296.js#L626-L667)

```diff
-             sx = gx.name || `mesh${kx}}`;
-           Fx.push(`o ${sx}`);
-           let ax = null;
-           if (bx) {
-             const xx = gx.computeWorldMatrix(!0);
-             ax = new Zx.Matrix, xx.invertToRef(ax), gx.bakeTransformIntoVertices(xx)
-           }
-           if (px) {
-             const xx = gx.material;
-             xx && Fx.push("usemtl " + xx.id)
-           }
-           const wx = gx.geometry;
-           if (!wx) {
-             Px.Tools.Warn("No geometry is present on the mesh");
-             continue
-           }
- ... (26 more removed lines; see GitHub link above)
+             IP = typeof GP;
+           if ("function" !== IP) try {
+             if ("object" === IP)
+               if (GP instanceof Uint8Array) JP[wP] = Uint8Array.from(GP);
+               else if (GP instanceof Array) {
+               if (JP[wP] = [], GP.length > 0)
+                 if ("object" == typeof GP[0])
+                   for (let PP = 0; PP < GP.length; PP++) {
+                     const RP = fP(GP[PP], JP, SP); - 1 === JP[wP].indexOf(RP) && JP[wP].push(RP)
+                   } else JP[wP] = GP.slice(0)
+             } else JP[wP] = fP(GP, JP, SP);
+             else JP[wP] = GP
+           } catch (lP) {
+             AP.e.Warn(lP.message)
```

#### 53. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L701-L763` → after: `L750-L756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L750-L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/296.js#L750-L756) · [Before (L701-L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/296.js#L701-L763)

```diff
-     var kx = gx(45242),
-       sx = gx(45179),
-       ax = gx(57060),
-       wx = gx(45191),
-       Nx = gx(43953),
-       lx = gx(40687),
-       Ix = gx(40777),
-       cx = gx(40700);
-     const vx = cx.HighestCommonFactor,
-       dx = {
-         ...cx,
-         TwoPi: 2 * Math.PI,
-         Sign: Math.sign,
-         Log2: Math.log2,
-         HCF: vx
-       };
- ... (47 more removed lines; see GitHub link above)
+   },
+   41835: (PP, JP, RP) => {
+     function AP() {
+       return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (PP => {
+         const JP = 16 * Math.random() | 0;
+         return ("x" === PP ? JP : 3 & JP | 8).toString(16)
+       }))
```

#### 54. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L765-L16076` → after: `L758-L765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L758-L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/296.js#L758-L765) · [Before (L765-L16076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/296.js#L765-L16076)

```diff
-     let Gx = (() => {
-       var xx, px, gx, Zx, Px, Ux, bx, Fx, fx, zx;
-       let kx, sx, ax, wx, Nx, lx, Ix, cx, vx, dx = Vx.d,
-         Yx = [],
-         qx = [],
-         hx = [],
-         nx = [],
-         ox = [],
-         Cx = [],
-         Hx = [],
-         Bx = [],
-         ex = [],
-         Xx = [],
-         yx = [],
-         Dx = [],
-         Jx = [],
- ... (15296 more removed lines; see GitHub link above)
+     RP.d(JP, {
+       e: () => AP
+     })
+   },
+   42702: (PP, JP, RP) => {
+     RP.d(JP, {
+       e: () => AP
+     });
```

#### 55. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L16078-L16197` → after: `L767-L838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L767-L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/296.js#L767-L838) · [Before (L16078-L16197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/296.js#L16078-L16197)

```diff
-       constructor() {
-         let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Number.MIN_SAFE_INTEGER,
-           gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
-         this._from = xx, this._to = px, this._step = gx, this._i = xx
-       }
-       next() {
-         if (this._i < this._to) throw new Error("ST_ResourceID out of bound");
-         const xx = this._i;
-         return this._i += this._step, xx
-       }
-       reset() {
-         return this._i = this._from, this
-       }
-     }
-     class jF extends iF {
- ... (104 more removed lines; see GitHub link above)
+       static _CheckLimit(PP, JP) {
+         let RP = AP._LogLimitOutputs[PP];
+         return RP ? RP.current++ : (RP = {
+           limit: JP,
+           current: 1
+         }, AP._LogLimitOutputs[PP] = RP), RP.current <= RP.limit
+       }
+       static _GenerateLimitMessage(PP) {
+         let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+         const RP = AP._LogLimitOutputs[PP];
+         if (!RP || !AP.MessageLimitReached) return;
+         const fP = this._Levels[JP];
+         RP.current === RP.limit && AP[fP.name](AP.MessageLimitReached.replace(/%LIMIT%/g, "" + RP.limit).replace(/%TYPE%/g, fP.name ?? ""))
+       }
+       static _AddLogEntry(PP) {
+         AP._LogCache = PP + AP._LogCache, AP.OnNewCacheEntry && AP.OnNewCacheEntry(PP)
+ ... (56 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/297.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/297.js` (433 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3)

#### 1. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L2)

```diff
- export const ids = [297];
+ export const ids = [297, 302];
```

#### 2. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L4)

```diff
-   40687: (xx, px, gx) => {
+   57891: (PP, JP, RP) => {
```

#### 3. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L6-L21` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L6) · [Before (L6-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L6-L21)

```diff
-       b: () => Px
-     });
-     var Zx = gx(40693);
-     class Px {
-       static get LastCreatedEngine() {
-         return 0 === this.Instances.length ? null : this.Instances[this.Instances.length - 1]
-       }
-       static get LastCreatedScene() {
-         return this._LastCreatedScene
-       }
-     }
-     Px.Instances = [], Px.OnEnginesDisposedObservable = new Zx.d, Px._LastCreatedScene = null, Px.UseFallbackTexture = !0, Px.FallbackTexture = ""
-   },
-   40681: (xx, px, gx) => {
-     gx.d(px, {
-       e: () => Zx
+       d: () => SP
```

#### 4. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L23-L30` → after: `L8-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L8-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L8-L21) · [Before (L23-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L23-L30)

```diff
-     class Zx {
-       static SetMatrixPrecision(xx) {
-         if (Zx.MatrixTrackPrecisionChange = !1, xx && !Zx.MatrixUse64Bits && Zx.MatrixTrackedMatrices)
-           for (let px = 0; px < Zx.MatrixTrackedMatrices.length; ++px) {
-             const xx = Zx.MatrixTrackedMatrices[px],
-               gx = xx._m;
-             xx._m = new Array(16);
-             for (let px = 0; px < 16; ++px) xx._m[px] = gx[px]
+     var AP = RP(57818),
+       fP = RP(44543);
+     let sP = !1;
+ 
+     function SP() {
+       sP || (sP = !0, fP.e.prototype._sphericalPolynomialTargetSize = 0, fP.e.prototype.forceSphericalPolynomialsRecompute = function() {
+         this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
+       }, Object.defineProperty(fP.e.prototype, "sphericalPolynomial", {
+         get: function() {
+           if (this._texture) {
+             if (this._texture._sphericalPolynomial || this._texture._sphericalPolynomialComputed) return this._texture._sphericalPolynomial;
+             if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = AP.d.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolynomialCo … [truncated]
+               this._texture._sphericalPolynomial = PP, this._texture._sphericalPolynomialComputed = !0
+             }))), null
```

#### 5. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L32-L33` → after: `L23-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L23-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L23-L30) · [Before (L32-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L32-L33)

```diff
-         Zx.MatrixUse64Bits = xx, Zx.MatrixCurrentType = Zx.MatrixUse64Bits ? Array : Float32Array, Zx.MatrixTrackedMatrices = null
-       }
+           return null
+         },
+         set: function(PP) {
+           this._texture && (this._texture._sphericalPolynomial = PP)
+         },
+         enumerable: !0,
+         configurable: !0
+       }))
```

#### 6. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L37` → after: `L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L33) · [Before (L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L37)

```diff
-   40703: (xx, px, gx) => {
+   41084: (PP, JP, RP) => {
```

#### 7. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L39-L44` → after: `L35-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L35-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L35-L36) · [Before (L39-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L39-L44)

```diff
-       e: () => Fx,
-       h: () => zx,
-       k: () => fx,
-       l: () => Zx,
-       n: () => Ux,
-       q: () => bx
+       Color3: () => AP.c,
+       c: () => AP.g
```

#### 8. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L46-L164` → after: `L38-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L38-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L38-L39) · [Before (L46-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L46-L164)

```diff
-     class Zx {}
- 
-     function Px(xx) {
-       xx.updateFlag = Zx._UpdateFlagSeed++
-     }
- 
-     function Ux(xx, px, gx) {
-       let Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
-       const Px = xx.dbx(),
-         Ux = px.dbx(),
-         bx = Px[0],
-         Fx = Px[1],
-         fx = Px[2],
-         zx = Px[3],
-         kx = Px[4],
-         sx = Px[5],
- ... (103 more removed lines; see GitHub link above)
+     var AP = RP(41088);
+     (0, AP.h)()
```

#### 9. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L166` → after: `L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L41) · [Before (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L166)

```diff
-   40666: (xx, px, gx) => {
+   41681: (PP, JP, RP) => {
```

#### 10. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L168-L174` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L43) · [Before (L168-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L168-L174)

```diff
-       b: () => lx,
-       d: () => Nx,
-       g: () => Yx,
-       i: () => cx,
-       m: () => sx,
-       o: () => ax,
-       s: () => wx
+       d: () => fP
```

#### 11. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L176-L183` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L45) · [Before (L176-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L176-L183)

```diff
-     var Zx = gx(40670),
-       Px = gx(40677),
-       Ux = gx(40681),
-       bx = gx(40687),
-       Fx = gx(40700),
-       fx = gx(40703),
-       zx = gx(40711);
-     const kx = xx => parseInt(xx.toString().replace(/\W/g, ""));
+     var AP = RP(41688);
```

#### 12. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L185-L435` → after: `L47-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L47-L50) · [Before (L185-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L185-L435)

```diff
-       constructor() {
-         let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         this.x = xx, this.y = px
-       }
-       toString() {
-         return `{X: ${this.x} Y: ${this.y}}`
-       }
-       getClassName() {
-         return "Vector2"
-       }
-       getHashCode() {
-         let xx = kx(this.x);
-         return xx = 397 * xx ^ kx(this.y), xx
-       }
-       toArray(xx) {
- ... (235 more removed lines; see GitHub link above)
+       static GetPlanes(PP) {
+         const JP = [];
+         for (let RP = 0; RP < 6; RP++) JP.push(new AP.b(0, 0, 0, 0));
+         return fP.GetPlanesToRef(PP, JP), JP
```

#### 13. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L437-L451` → after: `L52-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L52-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L52-L54) · [Before (L437-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L437-L451)

```diff
-       static NormalizeToRef(xx, px) {
-         return xx.normalizeToRef(px), px
-       }
-       static Minimize(xx, px) {
-         const gx = xx.x < px.x ? xx.x : px.x,
-           Zx = xx.y < px.y ? xx.y : px.y;
-         return new sx(gx, Zx)
-       }
-       static Maximize(xx, px) {
-         const gx = xx.x > px.x ? xx.x : px.x,
-           Zx = xx.y > px.y ? xx.y : px.y;
-         return new sx(gx, Zx)
-       }
-       static Transform(xx, px) {
-         return sx.TransformToRef(xx, px, new sx)
+       static GetNearPlaneToRef(PP, JP) {
+         const RP = PP.m;
+         JP.normal.x = RP[3] + RP[2], JP.normal.y = RP[7] + RP[6], JP.normal.z = RP[11] + RP[10], JP.d = RP[15] + RP[14], JP.normalize()
```

#### 14. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L453-L457` → after: `L56-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L56-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L56-L58) · [Before (L453-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L453-L457)

```diff
-       static TransformToRef(xx, px, gx) {
-         const Zx = px.m,
-           Px = xx.x * Zx[0] + xx.y * Zx[4] + Zx[12],
-           Ux = xx.x * Zx[1] + xx.y * Zx[5] + Zx[13];
-         return gx.x = Px, gx.y = Ux, gx
+       static GetFarPlaneToRef(PP, JP) {
+         const RP = PP.m;
+         JP.normal.x = RP[3] - RP[2], JP.normal.y = RP[7] - RP[6], JP.normal.z = RP[11] - RP[10], JP.d = RP[15] - RP[14], JP.normalize()
```

#### 15. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L459-L464` → after: `L60-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L60-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L60-L62) · [Before (L459-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L459-L464)

```diff
-       static PointInTriangle(xx, px, gx, Zx) {
-         const Px = .5 * (-gx.y * Zx.x + px.y * (-gx.x + Zx.x) + px.x * (gx.y - Zx.y) + gx.x * Zx.y),
-           Ux = Px < 0 ? -1 : 1,
-           bx = (px.y * Zx.x - px.x * Zx.y + (Zx.y - px.y) * xx.x + (px.x - Zx.x) * xx.y) * Ux,
-           Fx = (px.x * gx.y - px.y * gx.x + (px.y - gx.y) * xx.x + (gx.x - px.x) * xx.y) * Ux;
-         return bx > 0 && Fx > 0 && bx + Fx < 2 * Px * Ux
+       static GetLeftPlaneToRef(PP, JP) {
+         const RP = PP.m;
+         JP.normal.x = RP[3] + RP[0], JP.normal.y = RP[7] + RP[4], JP.normal.z = RP[11] + RP[8], JP.d = RP[15] + RP[12], JP.normalize()
```

#### 16. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L466-L467` → after: `L64-L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L64-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L64-L66) · [Before (L466-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L466-L467)

```diff
-       static Distance(xx, px) {
-         return Math.sqrt(sx.DistanceSquared(xx, px))
+       static GetRightPlaneToRef(PP, JP) {
+         const RP = PP.m;
+         JP.normal.x = RP[3] - RP[0], JP.normal.y = RP[7] - RP[4], JP.normal.z = RP[11] - RP[8], JP.d = RP[15] - RP[12], JP.normalize()
```

#### 17. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L469-L472` → after: `L68-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L68-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L68-L70) · [Before (L469-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L469-L472)

```diff
-       static DistanceSquared(xx, px) {
-         const gx = xx.x - px.x,
-           Zx = xx.y - px.y;
-         return gx * gx + Zx * Zx
+       static GetTopPlaneToRef(PP, JP) {
+         const RP = PP.m;
+         JP.normal.x = RP[3] - RP[1], JP.normal.y = RP[7] - RP[5], JP.normal.z = RP[11] - RP[9], JP.d = RP[15] - RP[13], JP.normalize()
```

#### 18. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L474-L475` → after: `L72-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L72-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L72-L74) · [Before (L474-L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L474-L475)

```diff
-       static Center(xx, px) {
-         return sx.CenterToRef(xx, px, new sx)
+       static GetBottomPlaneToRef(PP, JP) {
+         const RP = PP.m;
+         JP.normal.x = RP[3] + RP[1], JP.normal.y = RP[7] + RP[5], JP.normal.z = RP[11] + RP[9], JP.d = RP[15] + RP[13], JP.normalize()
```

#### 19. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L477-L478` → after: `L76-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L76-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L76-L77) · [Before (L477-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L477-L478)

```diff
-       static CenterToRef(xx, px, gx) {
-         return gx.Egx((xx.x + px.x) / 2, (xx.y + px.y) / 2)
+       static GetPlanesToRef(PP, JP) {
+         fP.GetNearPlaneToRef(PP, JP[0]), fP.GetFarPlaneToRef(PP, JP[1]), fP.GetLeftPlaneToRef(PP, JP[2]), fP.GetRightPlaneToRef(PP, JP[3]), fP.GetTopPlaneToRef(PP, JP[4]), fP.GetBottomPlaneToRef(PP, JP[5])
```

#### 20. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L480-L486` → after: `L79-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L79-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L79-L82) · [Before (L480-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L480-L486)

```diff
-       static DistanceOfPointFromSegment(xx, px, gx) {
-         const Zx = sx.DistanceSquared(px, gx);
-         if (0 === Zx) return sx.Distance(xx, px);
-         const Px = gx.subtract(px),
-           Ux = Math.max(0, Math.min(1, sx.Dot(xx.subtract(px), Px) / Zx)),
-           bx = px.add(Px.multiplyByFloats(Ux, Ux));
-         return sx.Distance(xx, bx)
+       static IsPointInFrustum(PP, JP) {
+         for (let RP = 0; RP < 6; RP++)
+           if (JP[RP].dotCoordinate(PP) < 0) return !1;
+         return !0
```

#### 21. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L489` → after: `L85-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L85-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L85-L90) · [Before (L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L489)

```diff
-     sx._V8PerformanceHack = new sx(.5, .5), sx._ZeroReadOnly = sx.Zero();
+   },
+   41688: (PP, JP, RP) => {
+     RP.d(JP, {
+       b: () => fP
+     });
+     var AP = RP(40968);
```

#### 22. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L491-L498` → after: `L92-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L92-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L92-L93) · [Before (L491-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L491-L498)

```diff
-       get x() {
-         return this._x
-       }
-       set x(xx) {
-         this._x = xx, this._isDirty = !0
-       }
-       get y() {
-         return this._y
+       constructor(PP, JP, RP, fP) {
+         this.normal = new AP.s(PP, JP, RP), this.d = fP
```

#### 23. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L500-L513` → after: `L95-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L95-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L95-L96) · [Before (L500-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L500-L513)

```diff
-       set y(xx) {
-         this._y = xx, this._isDirty = !0
-       }
-       get z() {
-         return this._z
-       }
-       set z(xx) {
-         this._z = xx, this._isDirty = !0
-       }
-       constructor() {
-         let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-           gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-         this._isDirty = !0, this._x = xx, this._y = px, this._z = gx
+       sGP() {
+         return [this.normal.x, this.normal.y, this.normal.z, this.d]
```

#### 24. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L515-L516` → after: `L98-L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L98-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L98-L99) · [Before (L515-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L515-L516)

```diff
-       toString() {
-         return `{X: ${this._x} Y: ${this._y} Z: ${this._z}}`
+       clone() {
+         return new fP(this.normal.x, this.normal.y, this.normal.z, this.d)
```

#### 25. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L519` → after: `L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L102) · [Before (L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L519)

```diff
-         return "rN"
+         return "Plane"
```

#### 26. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L522-L543` → after: `L105-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L105-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L105-L106) · [Before (L522-L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L522-L543)

```diff
-         let xx = kx(this._x);
-         return xx = 397 * xx ^ kx(this._y), xx = 397 * xx ^ kx(this._z), xx
-       }
-       dbx() {
-         return [this._x, this._y, this._z]
-       }
-       toArray(xx) {
-         let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         return xx[px] = this._x, xx[px + 1] = this._y, xx[px + 2] = this._z, this
-       }
-       ps(xx) {
-         let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         return ax.FromArrayToRef(xx, px, this), this
-       }
-       toQuaternion() {
-         return Nx.RotationYawPitchRoll(this._y, this._x, this._z)
- ... (6 more removed lines; see GitHub link above)
+         let PP = this.normal.getHashCode();
+         return PP = 397 * PP ^ this.d, PP
```

#### 27. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L545-L555` → after: `L108-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L108-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L108-L111) · [Before (L545-L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L545-L555)

```diff
-       add(xx) {
-         return new ax(this._x + xx._x, this._y + xx._y, this._z + xx._z)
-       }
-       addToRef(xx, px) {
-         return px._x = this._x + xx._x, px._y = this._y + xx._y, px._z = this._z + xx._z, px._isDirty = !0, px
-       }
-       wzx(xx) {
-         return this._x -= xx._x, this._y -= xx._y, this._z -= xx._z, this._isDirty = !0, this
-       }
-       subtract(xx) {
-         return new ax(this._x - xx._x, this._y - xx._y, this._z - xx._z)
+       normalize() {
+         const PP = Math.sqrt(this.normal.x * this.normal.x + this.normal.y * this.normal.y + this.normal.z * this.normal.z);
+         let JP = 0;
+         return 0 !== PP && (JP = 1 / PP), this.normal.x *= JP, this.normal.y *= JP, this.normal.z *= JP, this.d *= JP, this
```

#### 28. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L557-L558` → after: `L113-L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L113-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L113-L125) · [Before (L557-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L557-L558)

```diff
-       subtractToRef(xx, px) {
-         return this.subtractFromFloatsToRef(xx._x, xx._y, xx._z, px)
+       transform(PP) {
+         const JP = fP._TmpMatrix;
+         PP.invertToRef(JP);
+         const RP = JP.m,
+           AP = this.normal.x,
+           sP = this.normal.y,
+           SP = this.normal.z,
+           GP = this.d,
+           lP = AP * RP[0] + sP * RP[1] + SP * RP[2] + GP * RP[3],
+           wP = AP * RP[4] + sP * RP[5] + SP * RP[6] + GP * RP[7],
+           IP = AP * RP[8] + sP * RP[9] + SP * RP[10] + GP * RP[11],
+           gP = AP * RP[12] + sP * RP[13] + SP * RP[14] + GP * RP[15];
+         return new fP(lP, wP, IP, gP)
```

#### 29. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L560-L561` → after: `L127-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L127-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L127-L128) · [Before (L560-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L560-L561)

```diff
-       subtractFromFloats(xx, px, gx) {
-         return new ax(this._x - xx, this._y - px, this._z - gx)
+       dotCoordinate(PP) {
+         return this.normal.x * PP.x + this.normal.y * PP.y + this.normal.z * PP.z + this.d
```

#### 30. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L563-L564` → after: `L130-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L130-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L130-L142) · [Before (L563-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L563-L564)

```diff
-       subtractFromFloatsToRef(xx, px, gx, Zx) {
-         return Zx._x = this._x - xx, Zx._y = this._y - px, Zx._z = this._z - gx, Zx._isDirty = !0, Zx
+       copyFromPoints(PP, JP, RP) {
+         const AP = JP.x - PP.x,
+           fP = JP.y - PP.y,
+           sP = JP.z - PP.z,
+           SP = RP.x - PP.x,
+           GP = RP.y - PP.y,
+           lP = RP.z - PP.z,
+           wP = fP * lP - sP * GP,
+           IP = sP * SP - AP * lP,
+           gP = AP * GP - fP * SP,
+           jP = Math.sqrt(wP * wP + IP * IP + gP * gP);
+         let vP;
+         return vP = 0 !== jP ? 1 / jP : 0, this.normal.x = wP * vP, this.normal.y = IP * vP, this.normal.z = gP * vP, this.d = -(this.normal.x * PP.x + this.normal.y * PP.y + this.normal.z * PP.z), this
```

#### 31. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L566-L567` → after: `L144-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L144-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L144-L145) · [Before (L566-L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L566-L567)

```diff
-       kI() {
-         return new ax(-this._x, -this._y, -this._z)
+       isFrontFacingTo(PP, JP) {
+         return AP.s.Dot(this.normal, PP) <= JP
```

#### 32. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L569-L570` → after: `L147-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L147-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L147-L148) · [Before (L569-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L569-L570)

```diff
-       negateInPlace() {
-         return this._x *= -1, this._y *= -1, this._z *= -1, this._isDirty = !0, this
+       signedDistanceTo(PP) {
+         return AP.s.Dot(PP, this.normal) + this.d
```

#### 33. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L572-L573` → after: `L150-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L150-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L150-L151) · [Before (L572-L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L572-L573)

```diff
-       negateToRef(xx) {
-         return xx._x = -1 * this._x, xx._y = -1 * this._y, xx._z = -1 * this._z, xx._isDirty = !0, xx
+       static FromArray(PP) {
+         return new fP(PP[0], PP[1], PP[2], PP[3])
```

#### 34. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L575-L576` → after: `L153-L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L153-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L153-L155) · [Before (L575-L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L575-L576)

```diff
-       scaleInPlace(xx) {
-         return this._x *= xx, this._y *= xx, this._z *= xx, this._isDirty = !0, this
+       static FromPoints(PP, JP, RP) {
+         const AP = new fP(0, 0, 0, 0);
+         return AP.copyFromPoints(PP, JP, RP), AP
```

#### 35. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L578-L579` → after: `L157-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L157-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L157-L159) · [Before (L578-L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L578-L579)

```diff
-       scale(xx) {
-         return new ax(this._x * xx, this._y * xx, this._z * xx)
+       static FromPositionAndNormal(PP, JP) {
+         const RP = new fP(0, 0, 0, 0);
+         return this.FromPositionAndNormalToRef(PP, JP, RP)
```

#### 36. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L581-L582` → after: `L161-L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L161-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L161-L162) · [Before (L581-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L581-L582)

```diff
-       scaleToRef(xx, px) {
-         return px._x = this._x * xx, px._y = this._y * xx, px._z = this._z * xx, px._isDirty = !0, px
+       static FromPositionAndNormalToRef(PP, JP, RP) {
+         return RP.normal.Wk(JP), RP.normal.normalize(), RP.d = -PP.dot(RP.normal), RP
```

#### 37. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L584-L592` → after: `L164-L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L164-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L164-L166) · [Before (L584-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L584-L592)

```diff
-       getNormalToRef(xx) {
-         const px = this.length();
-         let gx = Math.acos(this._y / px);
-         const Zx = Math.atan2(this._z, this._x);
-         gx > Math.PI / 2 ? gx -= Math.PI / 2 : gx += Math.PI / 2;
-         const Px = px * Math.sin(gx) * Math.cos(Zx),
-           Ux = px * Math.cos(gx),
-           bx = px * Math.sin(gx) * Math.sin(Zx);
-         return xx.set(Px, Ux, bx), xx
+       static SignedDistanceToPlaneFromPositionAndNormal(PP, JP, RP) {
+         const fP = -(JP.x * PP.x + JP.y * PP.y + JP.z * PP.z);
+         return AP.s.Dot(RP, JP) + fP
```

#### 38. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L594-L605` → after: `L168-L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L168-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L168-L190) · [Before (L594-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L594-L605)

```diff
-       applyRotationQuaternionToRef(xx, px) {
-         const gx = this._x,
-           Zx = this._y,
-           Px = this._z,
-           Ux = xx._x,
-           bx = xx._y,
-           Fx = xx._z,
-           fx = xx._w,
-           zx = 2 * (bx * Px - Fx * Zx),
-           kx = 2 * (Fx * gx - Ux * Px),
-           sx = 2 * (Ux * Zx - bx * gx);
-         return px._x = gx + fx * zx + bx * sx - Fx * kx, px._y = Zx + fx * kx + Fx * zx - Ux * sx, px._z = Px + fx * sx + Ux * kx - bx * zx, px._isDirty = !0, px
+     }
+     fP._TmpMatrix = AP.d.Identity()
+   },
+   40965: (PP, JP, RP) => {
+     RP.r(JP), RP.d(JP, {
+       Matrix: () => AP.d,
+       Quaternion: () => AP.g,
+       RegisterMathVector: () => AP.j,
+       TmpVectors: () => AP.m,
+       Vector2: () => AP.o,
+       Cy: () => AP.s,
+       Vector4: () => AP.v
+     });
+     var AP = RP(40968);
+     (0, AP.j)()
+   },
+ ... (7 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L607-L608` → after: `L192-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L192-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L192-L193) · [Before (L607-L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L607-L608)

```diff
-       applyRotationQuaternionInPlace(xx) {
-         return this.applyRotationQuaternionToRef(xx, this)
+       toGlobal(PP, JP) {
+         return new AP(this.x * PP, this.y * JP, this.width * PP, this.height * JP)
```

#### 40. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L610-L611` → after: `L195-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L195-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L195-L196) · [Before (L610-L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L610-L611)

```diff
-       applyRotationQuaternion(xx) {
-         return this.applyRotationQuaternionToRef(xx, new ax)
+       toGlobalToRef(PP, JP, RP) {
+         return RP.x = this.x * PP, RP.y = this.y * JP, RP.width = this.width * PP, RP.height = this.height * JP, this
```

#### 41. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L613-L614` → after: `L198-L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L198-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L198-L199) · [Before (L613-L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L613-L614)

```diff
-       scaleAndAddToRef(xx, px) {
-         return px._x += this._x * xx, px._y += this._y * xx, px._z += this._z * xx, px._isDirty = !0, px
+       clone() {
+         return new AP(this.x, this.y, this.width, this.height)
```

#### 42. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L616-L617` → after: `L201-L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L201-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L201-L214) · [Before (L616-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L616-L617)

```diff
-       projectOnPlane(xx, px) {
-         return this.projectOnPlaneToRef(xx, px, new ax)
+     }
+   },
+   57818: (PP, JP, RP) => {
+     RP.d(JP, {
+       d: () => wP
+     });
+     var AP = RP(40968),
+       fP = RP(41003),
+       sP = RP(44538),
+       SP = RP(40976),
+       GP = RP(41088);
+     class lP {
+       constructor(PP, JP, RP, AP) {
+         this.name = PP, this.worldAxisForNormal = JP, this.worldAxisForFileX = RP, this.worldAxisForFileY = AP
```

#### 43. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L619-L629` → after: `L216-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L216-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L216-L284) · [Before (L619-L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L619-L629)

```diff
-       projectOnPlaneToRef(xx, px, gx) {
-         const Zx = xx.normal,
-           Px = xx.d,
-           Ux = Ix.rN[0];
-         this.subtractToRef(px, Ux), Ux.normalize();
-         const bx = ax.Dot(Ux, Zx);
-         if (Math.abs(bx) < 1e-10) gx.dgx(1 / 0);
-         else {
-           const xx = -(ax.Dot(px, Zx) + Px) / bx,
-             Fx = Ux.scaleInPlace(xx);
-           px.addToRef(Fx, gx)
+     }
+     class wP {
+       static _NearestPow2Floor(PP) {
+         return PP <= 1 ? 1 : 1 << Math.floor(Math.log2(PP))
+       }
+       static ConvertCubeMapTextureToSphericalPolynomial(PP) {
+         if (!PP.isCube) return null;
+         PP.YM()?.Ky().flushFramebuffer();
+         const JP = PP.getSize().width,
+           RP = PP._sphericalPolynomialTargetSize,
+           AP = RP > 0 ? this._NearestPow2Floor(RP) : 0,
+           fP = !PP.noMipmap && !0 === PP._texture?.generateMipMaps,
+           sP = AP > 0 && AP < JP && fP,
+           SP = sP ? Math.max(0, Math.round(Math.log2(JP / AP))) : 0,
+           GP = sP ? Math.max(1, Math.floor(JP / Math.pow(2, SP))) : JP,
+           lP = PP.readPixels(0, SP, void 0, !1),
+ ... (53 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L633-L641` → after: `L291-L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L291-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L291-L341) · [Before (L633-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L633-L641)

```diff
-       equals(xx) {
-         return xx && this._x === xx._x && this._y === xx._y && this._z === xx._z
-       }
-       equalsWithEpsilon(xx) {
-         let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Zx.e;
-         return xx && (0, Fx.WithinEpsilon)(this._x, xx._x, px) && (0, Fx.WithinEpsilon)(this._y, xx._y, px) && (0, Fx.WithinEpsilon)(this._z, xx._z, px)
-       }
-       rzx(xx, px, gx) {
-         return this._x === xx && this._y === px && this._z === gx
+       static ConvertCubeMapToSphericalPolynomial(PP) {
+         let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         const RP = JP > 0 ? this._NearestPow2Floor(JP) : 0;
+         if (RP > 0 && PP.size > RP) {
+           const JP = 5 === PP.format ? 4 : 3,
+             AP = ["right", "left", "up", "down", "front", "back"],
+             fP = {};
+           for (const sP of AP) fP[sP] = this._DownsampleFace(PP[sP], PP.size, RP, JP);
+           PP = {
+             ...PP,
+             ...fP,
+             size: RP
+           }
+         }
+         const AP = new sP.b;
+         let lP = 0;
+ ... (35 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L643-L644` → after: `L343-L402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L343-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L343-L402) · [Before (L643-L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L643-L644)

```diff
-       multiplyInPlace(xx) {
-         return this._x *= xx._x, this._y *= xx._y, this._z *= xx._z, this._isDirty = !0, this
+     }
+     wP._FileFaces = [new lP("right", new AP.s(1, 0, 0), new AP.s(0, 0, -1), new AP.s(0, -1, 0)), new lP("left", new AP.s(-1, 0, 0), new AP.s(0, 0, 1), new AP.s(0, -1, 0)), new lP("up", new AP.s(0, 1, 0), new AP.s(1, 0, 0), new AP.s(0, 0, 1)), new lP("down", new AP.s(0, -1, 0), ne … [truncated]
+   },
+   57690: (PP, JP, RP) => {
+     RP.d(JP, {
+       b: () => AP.h,
+       d: () => AP.q
+     });
+     var AP = RP(44591);
+     (0, AP.v)()
+   },
+   41835: (PP, JP, RP) => {
+     function AP() {
+       return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (PP => {
+         const JP = 16 * Math.random() | 0;
+         return ("x" === PP ? JP : 3 & JP | 8).toString(16)
+ ... (44 more added lines; see GitHub link above)
```

#### 46. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L646-L647` → after: `L404-L406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L404-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L404-L406) · [Before (L646-L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L646-L647)

```diff
-       multiply(xx) {
-         return this.multiplyByFloats(xx._x, xx._y, xx._z)
+       static async EncodeTextureToRGBD(PP, JP) {
+         let AP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+         return JP.Ky().isWebGPU ? await RP.e(705).then((() => RP(68389))) : await RP.e(687).then((() => RP(68383))), await (0, fP.d)("rgbdEncode", PP, JP, AP, 1, 5)
```

#### 47. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L649-L650` → after: `L408-L443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L408-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L408-L443) · [Before (L649-L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L649-L650)

```diff
-       multiplyToRef(xx, px) {
-         return px._x = this._x * xx._x, px._y = this._y * xx._y, px._z = this._z * xx._z, px._isDirty = !0, px
+     }
+   },
+   68222: (PP, JP, RP) => {
+     RP.r(JP), RP.d(JP, {
+       AsyncLoop: () => AP.c,
+       RegisterTools: () => AP.d,
+       Tools: () => AP.e,
+       className: () => AP.g
+     });
+     var AP = RP(44651);
+     (0, AP.d)()
+   },
+   57909: (PP, JP, RP) => {
+     RP.d(JP, {
+       d: () => fP
+     });
+ ... (20 more added lines; see GitHub link above)
```

#### 48. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L652-L653` → after: `L445-L451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L445-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L445-L451) · [Before (L652-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L652-L653)

```diff
-       multiplyByFloats(xx, px, gx) {
-         return new ax(this._x * xx, this._y * px, this._z * gx)
+       _execute(PP, JP) {
+         PP.idle = !1, PP.workerPromise.then((RP => {
+           JP(RP, (() => {
+             const JP = this._pendingActions.shift();
+             JP ? this._execute(PP, JP) : PP.idle = !0
+           }))
+         }))
```

#### 49. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L655-L656` → after: `L453-L479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L453-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L453-L479) · [Before (L655-L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L655-L656)

```diff
-       divide(xx) {
-         return new ax(this._x / xx._x, this._y / xx._y, this._z / xx._z)
+     }
+     class fP extends AP {
+       constructor(PP, JP) {
+         let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : fP.DefaultOptions;
+         super([]), this._maxWorkers = PP, this._createWorkerAsync = JP, this._options = RP
+       }
+       push(PP) {
+         if (!this._executeOnIdleWorker(PP))
+           if (this._workerInfos.length < this._maxWorkers) {
+             const JP = {
+               workerPromise: this._createWorkerAsync(),
+               idle: !1
+             };
+             this._workerInfos.push(JP), this._execute(JP, PP)
+           } else this._pendingActions.push(PP)
+       }
+ ... (11 more added lines; see GitHub link above)
```

#### 50. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L658-L659` → after: `L481-L671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L481-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L481-L671) · [Before (L658-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L658-L659)

```diff
-       divideToRef(xx, px) {
-         return px._x = this._x / xx._x, px._y = this._y / xx._y, px._z = this._z / xx._z, px._isDirty = !0, px
+     }
+     fP.DefaultOptions = {
+       idleTimeElapsedBeforeRelease: 1e3
+     }
+   },
+   68253: (PP, JP, RP) => {
+     RP.r(JP), RP.d(JP, {
+       AbstractThreeMfSerializer: () => bG,
+       BVHExporter: () => mS,
+       ContentTypeFileName: () => xG,
+       DefaultXmlSerializerFormatOptions: () => CS,
+       DefaultXmlSerializerNumberOptions: () => QS,
+       EXT_lights_area: () => pf,
+       EXT_mesh_gpu_instancing: () => kA,
+       EXT_texture_avif: () => lS,
+       EXT_texture_webp: () => fS,
+ ... (175 more added lines; see GitHub link above)
```

#### 51. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L661-L662` → after: `L673-L679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L673-L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L673-L679) · [Before (L661-L662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L661-L662)

```diff
-       divideInPlace(xx) {
-         return this._x = this._x / xx._x, this._y = this._y / xx._y, this._z = this._z / xx._z, this._isDirty = !0, this
+       static MTL(PP) {
+         let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "mat1";
+         const RP = [],
+           AP = PP.material;
+         RP.push("newmtl " + JP), RP.push("  Ns " + AP.specularPower.toFixed(4)), RP.push("  Ni 1.5000"), RP.push("  d " + AP.alpha.toFixed(4)), RP.push("  Tr 0.0000"), RP.push("  Tf 1.0000 1.0000 1.0000"), RP.push("  illum 2"), RP.push("  Ka " + AP.ambientColor.r.toFixed(4) + " " … [truncated]
+         AP.ambientTexture && RP.push("  map_Ka " + AP.ambientTexture.name), AP.diffuseTexture && RP.push("  map_Kd " + AP.diffuseTexture.name), AP.specularTexture && RP.push("  map_Ks " + AP.specularTexture.name), AP.bumpTexture && RP.push("  map_bump -imfchan z " + AP.bumpTextur … [truncated]
+         return RP.join("\n")
```
