# Changed — Bundle Modifications Report (Part 009 / 077)

- **Updated at**: `2026-12-22T00:54 JST`
- **Part**: `9 / 77` (**290** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 008](part-008.md) · [Part 010 →](part-010.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/183.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/183.js` (43 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95)

#### 11. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L882-L887` → after: `L109-L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L109-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/183.js#L109-L114) · [Before (L882-L887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/183.js#L882-L887)

```diff
-         labelKey: Pe,
-         values: Ne,
-         valueLabelKeys: Me,
-         value: qe,
-         onChange: ye,
-         className: Ye
+         results: mE,
+         loading: XE,
+         failed: uE,
+         onRetry: OE,
+         view: pE,
+         previewView: UE
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L891` → after: `L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/183.js#L118) · [Before (L891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/183.js#L891)

```diff
-       } = (0, Xe.D)();
+       } = (0, bE.F)(), qE = (0, sE.m)(), CE = Date.now(), IE = null === mE ? 0 : "owned" === mE.kind ? mE.packs.length : mE.page.results.length;
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L893-L925` → after: `L120-L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L120-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/183.js#L120-L130) · [Before (L893-L925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/183.js#L893-L925)

```diff
-         className: void 0 === Ye ? "PlayerProfilePrivacySection" : `PlayerProfilePrivacySection ${Ye}`,
-         children: [(0, pe.jsx)("div", {
-           className: "PlayerProfilePrivacySectionLabel SmallTextBold",
-           children: te(Pe)
-         }), (0, pe.jsx)(uP.d, {
-           options: Ne.map((ee => ({
-             value: ee,
-             label: te(Me[ee])
-           }))),
-           value: qe,
-           onChange: ye,
-           ariaLabel: te(Pe)
-         })]
-       })
-     }
- 
- ... (17 more removed lines; see GitHub link above)
+         className: lE()("ShaderPackBrowseResults", {
+           Loading: XE && null !== mE
+         }),
+         children: [XE && null === mE && (0, SE.jsx)("div", {
+           className: "ShaderPackBrowseMessage",
+           children: (0, SE.jsx)(HE.b, {})
+         }), uE && (0, SE.jsxs)("div", {
+           className: "ShaderPackBrowseMessage",
+           children: [DE("shaderPackListing:loadFailed"), (0, SE.jsx)(cE.f, {
+             onClick: OE,
+             children: DE("general:tryAgain")
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L927-L964` → after: `L132-L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L132-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/183.js#L132-L150) · [Before (L927-L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/183.js#L927-L964)

```diff
-         }), (0, pe.jsx)(FP, {
-           labelKey: "friendsFeed:privacyPlays",
-           className: "PlayerProfilePrivacySectionLongOptions",
-           values: RP.h,
-           valueLabelKeys: dP,
-           value: Pe.ffPlays,
-           onChange: ee => {
-             Ne("ffPlays", ee)
-           }
-         }), (0, pe.jsx)(FP, {
-           labelKey: "friendsFeed:privacyStreaks",
-           values: RP.l,
-           valueLabelKeys: VP,
-           value: Pe.ffStreaks,
-           onChange: ee => {
-             Ne("ffStreaks", ee)
- ... (22 more removed lines; see GitHub link above)
+         }), "listing" === (null === mE || void 0 === mE ? void 0 : mE.kind) && IE > 0 && (0, SE.jsx)("div", {
+           className: "ShaderPackBrowseGrid",
+           children: mE.page.results.map((EE => (0, SE.jsx)(iE, {
+             pack: {
+               packId: EE.packId,
+               name: EE.name,
+               live: EE
+             },
+             view: UE,
+             favourite: {
+               isFavourite: qE.isFavourite(EE.packId),
+               onToggle: () => {
+                 qE.toggle(EE.packId)
+               }
+             }
+           }, EE.packId)))
+ ... (3 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L967-L978` → after: `L153-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L153-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/183.js#L153-L160) · [Before (L967-L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/183.js#L967-L978)

```diff
-               labelKey: XP[ee],
-               values: mP,
-               valueLabelKeys: Oe,
-               value: null !== (Pe = null === te || void 0 === te ? void 0 : te[ee]) && void 0 !== Pe ? Pe : null,
-               onChange: Pe => {
-                 Me(ee, Pe)
-               }
-             }, ee)
-           })), le && (0, pe.jsx)(SP, {
-             privacy: le,
-             setPrivacy: qe
-           })]
+               pack: EE,
+               view: UE,
+               notice: EE.owner ? (0, jE.$)(EE.owner, !(null === (mE = EE.live) || void 0 === mE || !mE.renderId), CE, DE)[0] : void 0
+             }, EE.packId)
+           }))
+         }), null !== mE && 0 === IE && (0, SE.jsx)("div", {
+           className: "ShaderPackBrowseMessage",
+           children: DE(BE(pE))
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L984-L1045` → after: `L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/183.js#L166) · [Before (L984-L1045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/183.js#L984-L1045)

```diff
-       let {
-         privacy: Pe,
-         setVisibility: Ne,
-         feedPrivacy: qe,
-         setFeedPrivacy: ye
-       } = ee;
-       const {
-         t: Ye
-       } = (0, Xe.D)(), te = (0, Me.useMemo)((() => new hP.e), []);
-       (0, Me.useEffect)((() => {
-         te.set({
-           profile: Pe,
-           feed: qe
-         })
-       }), [te, Pe, qe]);
-       const le = (0, Me.useRef)(Ne);
- ... (46 more removed lines; see GitHub link above)
+       return "mine" === EE.section ? "shaderPackListing:noOwnPacks" : (0, jE.x)(EE) ? "general:noResults" : "favourites" === EE.section ? "shaderPackListing:noFavourites" : "general:noResults"
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L1047-L1053` → after: `L168-L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L168-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/183.js#L168-L173) · [Before (L1047-L1053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/183.js#L1047-L1053)

```diff
-     Ne(9994);
-     var KP = Ne(6709),
-       zP = Ne(10018),
-       WP = Ne(10026),
-       kP = Ne(7617),
-       DP = Ne(5334);
-     const JP = 6;
+     var fE = XE(10072);
+     const KE = 24,
+       gE = {
+         favourites: "general:favourites",
+         mine: "shaderPackListing:mine"
+       };
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L1058-L1118` → after: `L179-L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L179-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/183.js#L179-L183) · [Before (L1058-L1118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/183.js#L1058-L1118)

```diff
-       } = (0, Xe.D)(), {
-         userContext: Pe
-       } = (0, ue.d)(), Ne = (0, DP.A)(Pe);
-       if (null === Ne || 0 === Ne.items.length) return null;
-       const Me = (0, WP.d)(Ne.items),
-         qe = function(ee) {
-           return ee.items.filter((ee => ee.isNew)).length
-         }(Ne) > 0;
-       return (0, pe.jsxs)("section", {
-         className: "MetaInventoryProfileRow",
-         children: [(0, pe.jsxs)("h2", {
-           className: "MetaInventoryProfileRowTitle SmallTextBold",
-           children: [(0, pe.jsx)(KP.c, {}), ee("metaInventory:title")]
-         }), (0, pe.jsxs)(Ze.LinkPreserveSearch, {
-           className: "MetaInventoryProfileRowLink",
-           to: kP.c,
- ... (45 more removed lines; see GitHub link above)
+       } = (0, bE.F)(), hE = (0, CE.useNavigatePreserveSearch)(), zE = (0, OE.w)(), {
+         userContext: QE,
+         isUserContextUpdating: iE
+       } = (0, PE.d)(), [BE, WE] = (0, sE.j)(), [xE, NE] = (0, sE.h)(), FE = (0, uE.useRef)(!1), [wE, GE] = (0, IE.l)(), vE = (0, jE.K)(wE), [nE, VE] = (0, uE.useState)(null !== (EE = vE.searchQuery) && void 0 !== EE ? EE : ""), YE = (0, uE.useRef)(null), {
+         searchQuery: kE
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L1120-L1149` → after: `L185-L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L185-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/183.js#L185-L188) · [Before (L1120-L1149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/183.js#L1120-L1149)

```diff
-       const {
-         t: Ye
-       } = (0, Xe.D)();
-       return Ne ? (0, pe.jsxs)("div", {
-         className: "PlayerProfileNameEditor",
-         children: [(0, pe.jsx)(gP.b, {
-           onRenamed: ye,
-           passEscape: !0,
-           autoFocus: !0
-         }), (0, pe.jsx)(ve.Z, {
-           className: "PlayerProfileNameEditorCancel",
-           onClick: qe,
-           children: Ye("general:cancel")
-         })]
-       }) : (0, pe.jsxs)("button", {
-         type: "button",
- ... (14 more removed lines; see GitHub link above)
+       (0, uE.useEffect)((() => {
+         VE(null !== kE && void 0 !== kE ? kE : ""), YE.current && (YE.current.value = null !== kE && void 0 !== kE ? kE : "")
+       }), [kE]);
+       const [rE, ZE] = (0, uE.useState)(null), [dE, aE] = (0, uE.useState)(!1), [tE, Em] = (0, uE.useState)(!1), [mm, Xm] = (0, uE.useState)(0), um = (0, uE.useRef)(0), Om = JSON.stringify(vE), pm = (0, jE.r)();
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L1151-L1178` → after: `L190-L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L190-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/183.js#L190-L194) · [Before (L1151-L1178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/183.js#L1151-L1178)

```diff
-     function fP(ee) {
-       let {
-         previewRef: Pe,
-         onClosed: Ne
-       } = ee;
-       const {
-         t: qe
-       } = (0, Xe.D)(), {
-         userContext: ye
-       } = (0, ue.d)(), Ye = (0, rP.k)(), te = (0, Me.useRef)(!1);
-       return (0, Me.useEffect)((() => {
-         var ee;
-         !Ye && te.current && (te.current = !1, null !== (ee = Pe.current) && void 0 !== ee && ee.isReady() && Pe.current.setAllCosmetics(ye.getPlayerCosmetics()), (0, CP.f)().then((ee => {
-           ee && Ne()
-         })))
-       }), [Ye]), (0, pe.jsxs)(ve.e, {
- ... (12 more removed lines; see GitHub link above)
+       function lm() {
+         null !== pm ? (hE(pm.path), pm.onPauseMenu && oE.f.openEscMenu(), oE.f.openPage(UE.o.SETTINGS, {
+           openSettingsCategory: "rc"
+         })) : hE("/")
+       }
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L1180-L1249` → after: `L196-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L196-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/183.js#L196-L204) · [Before (L1180-L1249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/183.js#L1180-L1249)

```diff
-     function cP(ee) {
-       let {
-         mode: Pe
-       } = ee;
-       const {
-         t: Ne
-       } = (0, Xe.D)(), [qe, ye] = (0, Me.useState)(!1);
-       return "prominent" === Pe ? (0, pe.jsxs)(ne.e, {
-         level: 3,
-         size: "medium",
-         surface: "panel",
-         className: "PlayerProfileLogin PlayerProfileLoginProminent",
-         children: [(0, pe.jsxs)("div", {
-           className: "PlayerProfileLoginHeadline",
-           children: [(0, pe.jsx)(Je.b, {
-             name: "triangle-exclamation",
- ... (54 more removed lines; see GitHub link above)
+       function Um(EE) {
+         GE((mE => {
+           (0, jE.gb)(mE, {
+             ...vE,
+             pageNumber: 1,
+             ...EE
+           })
+         }))
+       }
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L1251-L1278` → after: `L206-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L206-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/183.js#L206-L215) · [Before (L1251-L1278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/183.js#L1251-L1278)

```diff
-     function NN() {
-       var ee, Pe, Ne, Ve, ze;
-       const {
-         t: ke
-       } = (0, Xe.D)(), Je = (0, Le.q)(), {
-         playerName: ve,
-         playerUrlName: ne
-       } = (0, qe.C)(), Ue = (0, qe.s)(), we = (0, ye.i)(Ue.pathname), Te = we && ("urlId" in we ? `urlId:${we.urlId}` : `name:${we.lowerCaseName}`), Ge = (0, Me.useRef)(Te);
-       Ge.current = Te;
-       const {
-         userContext: re,
-         isUserContextUpdating: Be
-       } = (0, ue.d)(), Ce = (0, Me.useRef)(null), fe = (0, Me.useRef)(null), ie = (0, Me.useRef)(null), Oe = (0, Me.useRef)(!1), ce = (0, Me.useRef)(null), be = (0, Me.useRef)((0, Ye.ac)(bP)), [eP, PP] = (0, Me.useState)((() => {
-         const ee = we && Ke.e.peek(re, we);
-         return ee ? {
-           status: "loaded",
- ... (12 more removed lines; see GitHub link above)
+       function Dm() {
+         const EE = nE.trim() || null;
+         Um({
+           searchQuery: EE,
+           ...null !== EE && !FE.current && (0, jE.s)(vE) && {
+             withFeatures: [],
+             withoutFeatures: []
+           }
+         })
+       }(0, AE.d)(lm), (0, sE.e)(), (0, uE.useEffect)((() => {
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L1280-L1297` → after: `L217-L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L217-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/183.js#L217-L222) · [Before (L1280-L1297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/183.js#L1280-L1297)

```diff
-         if (!we) return void PP({
-           status: "notFound",
-           playerKey: Te
-         });
-         const Pe = "urlId" in we && (null === (ee = fe.current) || void 0 === ee ? void 0 : ee.urlId) === we.urlId && ie.current === re;
-         if (Pe && Oe.current) return;
-         const Ne = Pe ? null : Ke.e.peek(re, we);
-         let Me = !1;
-         const qe = ee => "loaded" === ee.status && (ee.playerKey === Te || "urlId" in we && ee.profile.urlId === we.urlId);
-         return Ne ? (ie.current = re, Oe.current = !1, PP({
-           status: "loaded",
-           profile: Ne,
-           playerKey: Te
-         }), Ke.e.invalidate(we)) : PP((ee => qe(ee) ? ee : {
-           status: "loading"
-         })), async function(ee, Pe) {
- ... (2 more removed lines; see GitHub link above)
+         const EE = ++um.current,
+           mE = JSON.parse(Om);
+         aE(!0), Em(!1), async function(EE) {
+           if ("mine" === EE.section) return {
+             kind: "owned",
+             packs: await JE.b.getOwnedShaderPacks(QE)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L1299-L1380` → after: `L224-L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L224-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/183.js#L224-L235) · [Before (L1299-L1380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/183.js#L1299-L1380)

```diff
-           try {
-             return {
-               status: "loaded",
-               profile: await Qe.c.getPlayerProfile(ee, Pe, Re)
-             }
-           } catch (Ne) {
-             return (0, xe.d)(Ne) ? {
-               status: "notFound"
-             } : (console.error("Failed to load user profile", Ne), {
-               status: "failed"
-             })
-           }
-         }(re, we).then((ee => {
-           Me || ("loaded" === ee.status && (ie.current = re, Oe.current = !0), PP((Pe => "failed" === ee.status && qe(Pe) ? Pe : {
-             ...ee,
-             playerKey: Te
- ... (66 more removed lines; see GitHub link above)
+           const mE = "favourites" === EE.section,
+             XE = mE && (0, jE.s)(EE),
+             uE = await JE.b.getShaderPacks(QE, {
+               sort: mE ? jE.j : EE.sort,
+               features: XE ? [] : EE.withFeatures,
+               withoutFeatures: XE ? [] : EE.withoutFeatures,
+               searchQuery: EE.searchQuery,
+               pageNumber: EE.pageNumber,
+               pageSize: KE,
+               onlyFavourites: mE,
+               banned: (0, jE.v)(QE) ? (0, jE.g)(EE.banned) : void 0
+             });
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L1382-L1441` → after: `L237-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L237-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/183.js#L237-L238) · [Before (L1382-L1441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/183.js#L1382-L1441)

```diff
-             privacy: (0, Me.useMemo)((() => null === Ne ? null : {
-               ...Ne,
-               ...ye
-             }), [Ne, ye]),
-             setVisibility: Ye
-           }
-         }(re, null !== (Pe = null === YP || void 0 === YP ? void 0 : YP.player.name) && void 0 !== Pe ? Pe : null, hP, XP),
-         FP = (0, Me.useCallback)((ee => {
-           VP("playDays", ee)
-         }), [VP]),
-         SP = function(ee) {
-           const {
-             userContext: Pe,
-             isUserContextUpdating: Ne
-           } = (0, ue.d)(), Me = (0, IP.i)({
-             enabled: ee && !Ne
- ... (44 more removed lines; see GitHub link above)
+             kind: "listing",
+             page: uE
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L1443-L1481` → after: `L240-L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L240-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/183.js#L240-L258) · [Before (L1443-L1481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/183.js#L1443-L1481)

```diff
-         }(Te, fe, PP, mP);
-       ! function(ee, Pe, Ne, qe, Ye) {
-         const te = (0, Ze.useNavigatePreserveSearch)(),
-           le = (0, Me.useRef)(null);
-         (0, Me.useEffect)((() => {
-           if (Ye || !ee) return;
-           if (Pe) return void(le.current = {
-             playerKey: Ne,
-             userContext: qe
-           });
-           const Me = le.current;
-           if (le.current = null, (null === Me || void 0 === Me ? void 0 : Me.playerKey) !== Ne || Me.userContext === qe) return;
-           const se = qe.getPlayerName();
-           se ? te((0, ye.j)({
-             name: se
-           }), {
- ... (23 more removed lines; see GitHub link above)
+         }(mE).then((mE => {
+           um.current === EE && ZE(mE)
+         })).catch((mE => {
+           um.current === EE && (console.error("Failed to get shader packs", mE), ZE(null), Em(!0))
+         })).finally((() => {
+           um.current === EE && aE(!1)
+         }))
+       }), [Om, QE, iE, mm]);
+       const [qm, Cm] = (0, uE.useState)(null), Im = null !== (XE = null === (pE = ("listing" === (null === rE || void 0 === rE ? void 0 : rE.kind) ? rE.page.results : (null !== (mE = null === rE || void 0 === rE ? void 0 : rE.packs) && void 0 !== mE ? mE : []).flatMap((EE => EE.l … [truncated]
+       (0, uE.useEffect)((() => {
+         null !== Im && Cm(Im)
+       }), [Im]);
+       const cm = "mine" === vE.section,
+         Lm = (0, jE.v)(QE),
+         Mm = EE => {
+           "explore" !== vE.section && (EE.stopPropagation(), EE.preventDefault(), Um({
+ ... (3 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L1483-L1495` → after: `L260-L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L260-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/183.js#L260-L263) · [Before (L1483-L1495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/183.js#L1483-L1495)

```diff
-         className: De()("PlayerProfile", {
-           PlayerProfilePortrait: Je
-         }),
-         children: [tP && (0, pe.jsx)(te.b, {
-           meta: tP
-         }), (0, pe.jsxs)("div", {
-           className: "PlayerProfileBackgroundContainer",
-           children: [QP && (0, pe.jsx)(QP, {}), !QP && (0, pe.jsx)("div", {
-             className: "PlayerProfileBackground",
-             style: {
-               backgroundImage: `url(${be.current})`
-             }
-           })]
+         className: "ShaderPackBrowse AnimFadeIn",
+         children: [(0, SE.jsx)(cE.d, {
+           onClick: lm,
+           children: HE(null === pm ? "homePage:backToGames" : "shaderPackListing:backToSettings")
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L1497-L1520` → after: `L265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/183.js#L265) · [Before (L1497-L1520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/183.js#L1497-L1520)

```diff
-           className: "PlayerProfileHeader",
-           children: [(0, pe.jsx)(Se.b, {
-             onClick: qP,
-             children: ke("general:back")
-           }), YP && !Be && !xP && TP.featureFlags.useSocialFeatures && (0, pe.jsx)("div", {
-             className: "PlayerProfileExclusionActions",
-             children: (0, pe.jsx)(EP.d, {
-               playerName: YP.player.name,
-               className: "SmallTextLight"
-             })
-           })]
-         }), "loading" === yP.status && (0, pe.jsx)("div", {
-           className: "PlayerProfileCentredMessage",
-           children: (0, pe.jsx)(Fe.b, {})
-         }), ("notFound" === yP.status || "failed" === yP.status) && (0, pe.jsx)(Ae, {
-           status: yP.status,
- ... (8 more removed lines; see GitHub link above)
+           className: "ShaderPackBrowseHeader",
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L1522-L1530` → after: `L267-L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L267-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/183.js#L267-L300) · [Before (L1522-L1530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/183.js#L1522-L1530)

```diff
-             className: "PlayerProfileLeft",
-             children: [xP && (0, pe.jsx)(GP, {
-               profile: YP,
-               isEditing: ZP,
-               onEdit: () => {
-                 KP(YP)
-               },
-               onClose: zP,
-               onRenamed: WP
+             className: "ShaderPackBrowseHeaderRow",
+             children: [(0, SE.jsx)("h1", {
+               className: "VisuallyHidden",
+               children: HE("shaderPackListing:title")
+             }), (0, SE.jsxs)("div", {
+               className: "ShaderPackBrowseTabs",
+               children: [(0, SE.jsx)("div", {
+                 className: lE()("ShaderPackBrowseSort", {
+                   Active: "explore" === vE.section
+                 }),
+                 onMouseDownCapture: Mm,
+                 onTouchEndCapture: Mm,
+                 children: (0, SE.jsx)(LE.e, {
+                   options: DE.w.map((EE => ({
+                     value: EE,
+                     label: HE(jE.db[EE])
+ ... (18 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L1532-L1539` → after: `L302-L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L302-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/183.js#L302-L324) · [Before (L1532-L1539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/183.js#L1532-L1539)

```diff
-               className: "PlayerProfileName FullyFancyText",
-               children: (0, pe.jsx)(He.b, {
-                 text: (0, de.l)(YP.player.ranks, YP.player.name, YP.player.nameColour),
-                 friendBadgeFor: RP ? YP.player.name : void 0
-               })
-             }), (0, pe.jsx)("div", {
-               className: De()("PlayerProfileModel", {
-                 PlayerProfileModelWide: "back_none" !== (null !== (Ne = YP.player.cosmetics.back) && void 0 !== Ne ? Ne : "back_none")
+               className: "ShaderPackBrowseDivider"
+             }), !cm && (0, SE.jsxs)("div", {
+               className: "ShaderPackBrowseSearch",
+               children: [(0, SE.jsx)("div", {
+                 className: "ShaderPackBrowseSearchIcon",
+                 children: (0, SE.jsx)(qE.d, {
+                   name: "magnifying-glass"
+                 })
+               }), (0, SE.jsx)(eE.e, {
+                 className: "ShaderPackBrowseSearchInput",
+                 placeholderText: HE("shaderPackListing:searchPlaceholder"),
+                 maxLength: DE.J,
+                 defaultValue: nE,
+                 domRef: YE,
+                 onValueChange: VE,
+                 onEnter: Dm
+ ... (7 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L1541-L1552` → after: `L326-L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L326-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/183.js#L326-L341) · [Before (L1541-L1552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/183.js#L1541-L1552)

```diff
-               children: (0, pe.jsx)(je.d, {
-                 ref: Ce,
-                 loadingOutfit: YP.player.cosmetics,
-                 onReady: () => {
-                   kP()
-                 }
-               })
-             }), xP && (0, pe.jsx)(fP, {
-               previewRef: Ce,
-               onClosed: () => {
-                 mP()
-               }
+               pressed: xE,
+               onClick: () => {
+                 NE(!xE)
+               },
+               children: [HE("shaderPackListing:filter"), " ", (0, SE.jsx)(qE.d, {
+                 name: xE ? "angle-up" : "angle-down"
+               })]
+             }), (0, SE.jsx)("div", {
+               className: "ShaderPackBrowseSpace"
+             }), yE.featureFlags.settings.canUseShaderPacks && (0, SE.jsxs)(cE.o, {
+               onClick: () => {
+                 hE(jE.cb)
+               },
+               children: [(0, SE.jsx)(qE.d, {
+                 name: "upload"
+               }), " ", HE("shaderPackListing:publish")]
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L1554-L1589` → after: `L343-L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L343-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/183.js#L343-L398) · [Before (L1554-L1589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/183.js#L1554-L1589)

```diff
-           }), (0, pe.jsxs)("div", {
-             className: "PlayerProfileRight",
-             children: ["prominent" === SP && (0, pe.jsx)(cP, {
-               mode: "prominent"
-             }), (0, pe.jsx)(Ee, {
-               profile: YP
-             }), (0, pe.jsx)(sP, {
-               profileTags: YP.profileTags
-             }), xP && (0, pe.jsx)(vP, {}), void 0 !== YP.playDays && (0, pe.jsx)(ae, {
-               playDays: YP.playDays,
-               hidden: !0 === YP.playDaysHidden,
-               extraPlayedDay: xP && void 0 !== YP.playDaysVisibility ? (0, UP.e)(YP.player.name) : null,
-               visibility: null !== (Ve = null === dP || void 0 === dP ? void 0 : dP.playDays) && void 0 !== Ve ? Ve : null,
-               onVisibilityChange: FP,
-               userContext: re,
-               ownStreak: xP ? YP : null,
- ... (20 more removed lines; see GitHub link above)
+           }), !cm && xE && (0, SE.jsxs)("div", {
+             className: "ShaderPackBrowseFeatures",
+             children: [jE.F.map((EE => {
+               const mE = (0, jE.l)(vE, EE),
+                 XE = HE(jE.T[EE]);
+               return (0, SE.jsx)(cE.V, {
+                 className: lE()("ShaderPackBrowseFeature", {
+                   Without: "without" === mE
+                 }),
+                 active: "with" === mE,
+                 pressed: null !== mE,
+                 onClick: () => {
+                   FE.current = !0, Um((0, jE.fb)(vE, EE))
+                 },
+                 children: (0, SE.jsxs)("span", {
+                   className: "ShaderPackBrowseFeatureLabel",
+ ... (40 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L1604` → after: `L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/183.js#L437) · [Before (L1604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/183.js#L1604)

```diff
-   38744: (ee, Pe, Ne) => {
+   10052: (EE, mE, XE) => {
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L1606` → after: `L439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/183.js#L439) · [Before (L1606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/183.js#L1606)

```diff
-       b: () => He
+       c: () => UE
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L1608` → after: `L441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/183.js#L441) · [Before (L1608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/183.js#L1608)

```diff
-     var Me = Ne(1373),
+     var uE = XE(1392),
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L1610-L1645` → after: `L443-L444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L443-L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/183.js#L443-L444) · [Before (L1610-L1645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/183.js#L1610-L1645)

```diff
-       ye = Ne(7151),
-       Ye = Ne(1535),
-       te = Ne(1874),
-       le = Ne(1974),
-       se = Ne(2006),
-       Qe = Ne(1834),
-       xe = Ne(4421),
-       Re = Ne(1623),
-       Le = Ne(1411);
-     const me = {
-       youtube: {
-         icon: "youtube",
-         color: "#FF0033",
-         name: "YouTube"
-       },
-       tiktok: {
- ... (20 more removed lines; see GitHub link above)
+       pE = XE(1530),
+       lE = XE(1412);
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L1649` → after: `L448-L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L448-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/183.js#L448-L449) · [Before (L1649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/183.js#L1649)

```diff
-         platform: Pe
+         item: mE,
+         className: XE
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L1651-L1662` → after: `L451-L459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L451-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/183.js#L451-L459) · [Before (L1651-L1662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/183.js#L1651-L1662)

```diff
-       const Ne = "youtube" === Pe;
-       return (0, Le.jsxs)("span", {
-         className: qe()("PlayerProfileSocialLinkIcon", {
-           PlayerProfileSocialLinkIconYoutube: Ne
-         }),
-         children: [Ne && (0, Le.jsx)(xe.c, {
-           variant: "white"
-         }), !Ne && (0, Le.jsx)(te.b, {
-           name: me[Pe].icon,
-           kit: "brands"
-         })]
-       })
+       const {
+         t: uE
+       } = (0, pE.F)();
+       return null === mE.renderId || mE.previewsOutdated ? (0, lE.jsx)("div", {
+         className: OE()("ShaderPackPreviewsNotice", XE),
+         children: (0, lE.jsx)("span", {
+           children: uE(null === mE.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
+         })
+       }) : null
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L1667-L1671` → after: `L475-L477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L475-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/183.js#L475-L477) · [Before (L1667-L1671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/183.js#L1667-L1671)

```diff
-         platform: Pe,
-         link: Ne,
-         editable: Me,
-         userContext: qe,
-         onLinksUpdated: xe
+         selected: mE,
+         onSelect: XE,
+         imageUrl: uE
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L1675-L1731` → after: `L481-L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L481-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/183.js#L481-L486) · [Before (L1675-L1731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/183.js#L1675-L1731)

```diff
-       } = (0, Ye.D)(), He = me[Pe];
-       if (!Ne && !Me) return null;
- 
-       function Xe() {
-         var ee;
-         if (!qe || !xe) return;
-         Qe.NotificationProvider.showInputPopup({
-           title: "homePage:profileSocialLinkEditTitle",
-           textOpts: {
-             title: {
-               platform: He.name
-             }
-           },
-           prefixText: ye.w[Pe],
-           placeholderText: "playBloxd",
-           initialValue: null !== (ee = null === Ne || void 0 === Ne ? void 0 : Ne.handle) && void 0 !== ee ? ee : "",
- ... (41 more removed lines; see GitHub link above)
+       } = (0, lE.F)();
+       return (0, DE.jsx)("div", {
+         className: "ShaderPackViewPicker",
+         children: pE.E.map((EE => {
+           const pE = uE(EE);
+           return (0, DE.jsxs)("button", {
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L1733-L1735` → after: `L488-L490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L488-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/183.js#L488-L490) · [Before (L1733-L1735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/183.js#L1733-L1735)

```diff
-             className: "PlayerProfileSocialLinkEditButton",
-             ...(0, le.jb)({
-               stopPropagation: !0
+             "aria-pressed": EE === mE,
+             className: OE()("ShaderPackViewOption", {
+               Selected: EE === mE
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L1737-L1738` → after: `L492-L493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L492-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/183.js#L492-L493) · [Before (L1737-L1738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/183.js#L1737-L1738)

```diff
-             onClick: ee => {
-               ee.stopPropagation(), ee.preventDefault(), Xe()
+             onClick: () => {
+               XE(EE)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L1740-L2037` → after: `L495-L504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L495-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/183.js#L495-L504) · [Before (L1740-L2037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/183.js#L1740-L2037)

```diff
-             children: (0, Le.jsx)(te.b, {
-               name: "pen-to-square"
-             })
-           }), !Me && (0, Le.jsx)("span", {
-             className: "PlayerProfileSocialLinkArrow",
-             children: (0, Le.jsx)(te.b, {
-               name: "arrow-up-right-from-square"
-             })
-           })]
-         })
-       }
-       return (0, Le.jsxs)(Re.e, {
-         as: "button",
-         level: 3,
-         interactive: !0,
-         type: "button",
- ... (282 more removed lines; see GitHub link above)
+             children: [null !== pE && (0, DE.jsx)("img", {
+               src: pE,
+               alt: "",
+               loading: "lazy",
+               draggable: !1
+             }), (0, DE.jsx)("span", {
+               className: "SmallTextBold",
+               children: qE(UE.eb[EE])
+             })]
+           }, EE)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/184.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/184.js` (50 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533)

#### 1. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L4-L6` → after: `L4-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/184.js#L4-L9) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/184.js#L4-L6)

```diff
-   38629: (ee, Pe, Ne) => {
-     Ne.r(Pe), Ne.d(Pe, {
-       MetaInventoryTutorial: () => pe
+   10156: (EE, mE, XE) => {
+     XE.d(mE, {
+       d: () => PE,
+       f: () => HE,
+       j: () => oE,
+       m: () => bE
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L8-L56` → after: `L11-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L11-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/184.js#L11-L24) · [Before (L8-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/184.js#L8-L56)

```diff
-     Ne(9994);
-     var Me = Ne(64),
-       qe = Ne(80),
-       ye = Ne(2034),
-       Ye = Ne(23),
-       te = Ne(12704),
-       le = Ne(1535),
-       se = Ne(1974),
-       Qe = Ne(1847),
-       xe = Ne(38633),
-       Re = Ne(1458),
-       Le = Ne(6709),
-       me = Ne(449),
-       he = Ne(1381),
-       ue = Ne(1389),
-       He = Ne(1834),
- ... (33 more removed lines; see GitHub link above)
+     var uE = XE(86),
+       OE = XE(10162),
+       pE = XE(6828),
+       lE = XE(1865),
+       UE = XE(5044),
+       DE = XE(1392),
+       qE = XE.n(DE),
+       CE = XE(25),
+       IE = XE(2200),
+       cE = XE(1850),
+       LE = XE(2391),
+       ME = XE(10151),
+       eE = XE(10185),
+       AE = XE(1412);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L59-L69` → after: `L27-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L27-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/184.js#L27-L70) · [Before (L59-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/184.js#L59-L69)

```diff
-       let Pe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-       for (const Ne of document.querySelectorAll(ee)) {
-         const ee = Ne.getBoundingClientRect(),
-           Me = ee.width > 0 && ee.height > 0 && (Pe || ee.bottom > 0 && ee.right > 0 && ee.top < window.innerHeight && ee.left < window.innerWidth),
-           qe = "function" !== typeof Ne.checkVisibility || Ne.checkVisibility({
-             opacityProperty: !0,
-             visibilityProperty: !0
-           });
-         if (Me && qe) return Ne
-       }
-       return null
+       let {
+         label: mE,
+         onClick: XE,
+         checked: uE,
+         circleInfoText: OE,
+         className: UE,
+         disabled: DE,
+         note: CE
+       } = EE;
+       return (0, AE.jsxs)("div", {
+         "aria-disabled": DE || void 0,
+         "data-pad-focusable": !0,
+         className: qE()("SettingBox CheckboxContainer", {
+           [UE]: UE,
+           SettingBoxDisabled: DE
+         }),
+ ... (28 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L72-L82` → after: `L73-L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L73-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/184.js#L73-L94) · [Before (L72-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/184.js#L72-L82)

```diff
-     function pe() {
-       var ee;
-       const {
-         t: Pe
-       } = (0, le.D)(), {
-         userContext: Ne
-       } = (0, Re.d)(), me = (0, Xe.A)(Ne), {
-         pathname: he
-       } = (0, ye.s)(), {
-         gameState: ue
-       } = (0, Ye.m)(["gameState"]), He = de(), [pe, Ae] = (0, Me.useState)(null), [ne, Ue] = (0, Me.useState)(!1), we = (0, Me.useRef)(null), [Ee, Te] = (0, Me.useState)(Je), oe = null !== (ee = null === me || void 0 === me ? void 0 : me.items[me.items.length - 1]) && void 0 !==  … [truncated]
+     function oE(EE) {
+       let {
+         name: mE,
+         onChange: XE,
+         min: OE,
+         max: pE,
+         step: UE,
+         initValue: DE,
+         circleInfoText: CE,
+         format: IE,
+         formatLabel: cE = IE,
+         className: LE,
+         padStep: ME,
+         disabled: eE = !1,
+         selectableMax: PE,
+         cappedNote: oE,
+ ... (6 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L84-L149` → after: `L96-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L96-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/184.js#L96-L109) · [Before (L84-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/184.js#L84-L149)

```diff
-         if (Ae(null), Ue(!1), !ge) return;
-         let ee = 0;
-         const Pe = () => {
-           const Pe = function(ee) {
-             if ("blockPass" === ee) {
-               const ee = ve(Ke, !0);
-               return ee && {
-                 element: ee,
-                 step: "blockPassExit"
-               }
-             }
-             if ("hub" === ee) {
-               const ee = ve(je, !0);
-               return ee && {
-                 element: ee,
-                 step: "hubSettings"
- ... (50 more removed lines; see GitHub link above)
+         DE !== zE.current && SE(!1), zE.current = DE, jE(DE)
+       }), [DE]), (0, uE.useEffect)((() => {
+         SE(!1)
+       }), [PE]);
+       const iE = void 0 !== PE && PE < pE,
+         sE = iE ? {
+           "--slider-selectable": (PE - OE) / (pE - OE)
+         } : void 0,
+         RE = iE && oE && (!JE || QE) ? oE : TE,
+         BE = (0, AE.jsxs)("div", {
+           className: "SliderText",
+           children: [`${mE}: ${cE?cE(hE):hE}`, CE && (0, AE.jsx)(lE.e, {
+             className: "SettingsTextInputCircleInfo",
+             hoverInfo: CE
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L152-L157` → after: `L123-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L123-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/184.js#L123-L139) · [Before (L152-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/184.js#L152-L157)

```diff
-           className: "TutorialStepButtons",
-           children: (0, Fe.jsx)(se.i, {
-             className: "TutorialStepButton",
-             padDefaultFocus: !0,
-             onClick: Be,
-             children: Pe(re ? "tutorial:done" : "metaInventory:later")
+           className: "SliderDiv",
+           children: (0, AE.jsx)(yE, {
+             value: hE,
+             min: OE,
+             max: pE,
+             step: UE,
+             onChange: EE => {
+               if (iE && EE > PE && SE(!0), iE && EE >= PE && hE === PE) return;
+               const mE = iE ? Math.min(EE, PE) : EE;
+               iE && mE < PE && SE(!1), zE.current = mE, jE(mE), XE(mE)
+             },
+             onChangeComplete: bE && (() => {
+               bE(zE.current)
+             }),
+             format: IE,
+             padStep: ME,
+ ... (1 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L178-L196` → after: `L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/184.js#L147) · [Before (L178-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/184.js#L178-L196)

```diff
-   },
-   38633: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       b: () => je,
-       d: () => Se,
-       e: () => Ze,
-       i: () => me
-     });
-     var Me = Ne(1373),
-       qe = Ne.n(Me),
-       ye = Ne(64),
-       Ye = Ne(80),
-       te = Ne(1856),
-       le = Ne(1974),
-       se = Ne(1847),
-       Qe = Ne(1639),
- ... (3 more removed lines; see GitHub link above)
+     const JE = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L199-L206` → after: `L150-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L150-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/184.js#L150-L151) · [Before (L199-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/184.js#L199-L206)

```diff
-       const [Pe, Ne] = (0, ye.useState)((() => (0, Re.k)(ee)));
-       return (0, ye.useEffect)((() => (Ne((0, Re.k)(ee)), (0, Re.I)((() => {
-         Ne((0, Re.k)(ee))
-       })))), [ee]), Pe
-     }
- 
-     function he(ee, Pe) {
-       "function" === typeof ee ? ee(Pe) : ee && (ee.current = Pe)
+       var mE;
+       return (null !== (mE = String(EE).split(".")[1]) && void 0 !== mE ? mE : "").length
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L211` → after: `L156-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L156-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/184.js#L156-L158) · [Before (L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/184.js#L211)

```diff
-         tutorial: Pe,
+         value: mE,
+         min: XE,
+         max: pE,
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L213` → after: `L160-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L160-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/184.js#L160-L171) · [Before (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/184.js#L213)

```diff
-         enabled: Me = !0
+         onChange: UE,
+         orientation: DE,
+         reverse: qE,
+         setIsChanging: CE,
+         tooltip: IE,
+         labels: cE,
+         handleLabel: LE,
+         format: PE,
+         onChangeStart: oE,
+         onChangeComplete: yE,
+         padStep: bE,
+         disabled: HE = !1
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L215-L216` → after: `L173-L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L173-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/184.js#L173-L274) · [Before (L215-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/184.js#L215-L216)

```diff
-       const qe = me(Pe);
-       return Me && qe === Ne
+       const hE = (0, uE.useRef)(null),
+         jE = (0, uE.useRef)(null);
+       (0, uE.useLayoutEffect)((() => {
+         var EE, mE, XE;
+         const uE = null !== (EE = null === (mE = hE.current) || void 0 === mE ? void 0 : mE.querySelector(".rangeslider")) && void 0 !== EE ? EE : null;
+         null === uE || void 0 === uE || uE.setAttribute("data-pad-slider", ""), null === uE || void 0 === uE || uE.setAttribute("data-pad-focusable", ""), null === uE || void 0 === uE || null === (XE = uE.querySelector(".rangeslider__handle")) || void 0 === XE || XE.setAttribute( … [truncated]
+       }), []), (0, uE.useLayoutEffect)((() => {
+         var EE, mE;
+         HE ? null === (EE = jE.current) || void 0 === EE || EE.setAttribute("aria-disabled", "true") : null === (mE = jE.current) || void 0 === mE || mE.removeAttribute("aria-disabled")
+       }), [HE]);
+       const zE = Math.max(TE(lE), TE(XE)),
+         QE = EE => {
+           if (EE >= pE) return pE;
+           if (EE <= XE) return XE;
+           const mE = Number((Math.round((EE - XE) / lE) * lE + XE).toFixed(zE));
+           return Math.min(pE, Math.max(XE, mE))
+ ... (86 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L218-L222` → after: `L276-L287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L276-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/184.js#L276-L287) · [Before (L218-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/184.js#L218-L222)

```diff
- 
-     function He(ee, Pe) {
-       const Ne = (0, Re.n)(ee),
-         Me = Ne.indexOf(Pe);
-       return !Ne.slice(Me + 1).some((Pe => (0, Re.x)(ee, Pe)))
+     async function bE() {
+       const EE = cE.NotificationProvider.showPromptPopup({
+         title: "settingsMenu:reloadPagePopupTitle",
+         subtitle: "settingsMenu:reloadPagePopupSubtitle",
+         confirmText: "settingsMenu:reloadPagePopupConfirm",
+         confirmTooltip: "",
+         cancelText: "general:cancel",
+         cancelTooltip: "",
+         unlockPointerKey: "reloadToApplyPopup",
+         padStartsOn: "inGame" !== CE.e.get("gameState") || (0, IE.v)() ? "confirm" : "cancel"
+       });
+       !0 === await EE.getResult() && (0, LE.reloadBloxd)()
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L225` → after: `L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/184.js#L290) · [Before (L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/184.js#L225)

```diff
-     function Xe(ee, Pe, Ne, Me) {
+     function HE(EE) {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L227-L230` → after: `L292-L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L292-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/184.js#L292-L297) · [Before (L227-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/184.js#L227-L230)

```diff
-         tutorial: qe,
-         step: ye,
-         waitForClick: Ye = !1,
-         onPrevious: te
+         label: mE,
+         options: XE,
+         value: uE,
+         onChange: OE,
+         circleInfoText: pE,
+         note: DE
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L232-L240` → after: `L299-L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L299-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/184.js#L299-L316) · [Before (L232-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/184.js#L232-L240)

```diff
-       const le = Pe && (0, Re.v)(qe, ye),
-         se = Pe && !He(qe, ye),
-         xe = Ye ? Me : Ne;
-       let Le = null;
-       le ? Le = () => {
-         null === te || void 0 === te || te(), (0, Re.r)(qe, ye)
-       } : se && (Le = () => {
-         (0, Re.j)(qe)
-       }), (0, Qe.m)("popup", null !== xe && void 0 !== xe ? xe : Ne, Le, Pe && null !== xe, null, le ? void 0 : "controller:menusSkipTutorial")
+       return (0, AE.jsxs)("div", {
+         className: "SettingBox SegmentedSettingRow",
+         children: [(0, AE.jsxs)("div", {
+           className: "SliderText",
+           children: [mE, pE && (0, AE.jsx)(lE.e, {
+             className: "SettingsTextInputCircleInfo",
+             hoverInfo: pE
+           })]
+         }), (0, AE.jsx)(UE.c, {
+           ariaLabel: mE,
+           options: XE,
+           value: uE,
+           onChange: OE
+         }), DE && (0, AE.jsx)("div", {
+           className: "SettingNote",
+           children: DE
+ ... (2 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L245-L249` → after: `L354-L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L354-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/184.js#L354-L356) · [Before (L245-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/184.js#L245-L249)

```diff
-         tutorial: Pe,
-         step: Ne,
-         text: Me,
-         waitForClick: qe = !1,
-         onPrevious: ye
+         details: mE,
+         owner: XE,
+         onChanged: OE
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L253-L256` → after: `L360-L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L360-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/184.js#L360-L405) · [Before (L253-L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/184.js#L253-L256)

```diff
-       } = (0, xe.D)(), te = He(Pe, Ne);
-       return (0, Le.jsxs)(Le.Fragment, {
-         children: [(0, Le.jsx)("div", {
-           className: "TutorialStepText",
+       } = (0, TE.F)(), UE = (0, CE.useNavigatePreserveSearch)(), {
+         userContext: DE
+       } = (0, PE.d)(), [cE, LE] = (0, uE.useState)(!1), [ME, eE] = (0, uE.useState)(null), [AE, JE] = (0, uE.useState)(!1), {
+         packId: yE,
+         name: bE,
+         description: iE,
+         live: sE
+       } = mE;
+       async function RE(EE) {
+         let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : OE;
+         LE(!0), eE(null);
+         try {
+           await EE(), mE()
+         } catch (XE) {
+           console.error("Failed to change a shader pack", XE), eE((0, zE.B)(XE, lE, "shaderPackListing:ownerActionFailed"))
+         } finally {
+ ... (30 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L259-L261` → after: `L408-L410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L408-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/184.js#L408-L410) · [Before (L259-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/184.js#L259-L261)

```diff
-           className: "TutorialStepButtons",
-           children: [(0, Re.v)(Pe, Ne) && (0, Le.jsx)(le.i, {
-             className: "TutorialStepButton",
+           className: "ShaderPackOwnerActions",
+           children: [(0, QE.jsxs)(IE.V, {
+             disabled: cE,
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L263` → after: `L412-L426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L412-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/184.js#L412-L426) · [Before (L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/184.js#L263)

```diff
-               null === ye || void 0 === ye || ye(), (0, Re.r)(Pe, Ne)
+               !async function() {
+                 const EE = await jE.NotificationProvider.showInputPopup({
+                   title: "shaderPackListing:renameTitle",
+                   initialValue: bE,
+                   maxLength: pE.z,
+                   submitText: "general:save",
+                   validate: EE => EE.trim().length < pE.B ? lE("shaderPackListing:nameTooShort", {
+                     min: String(pE.B)
+                   }) : null
+                 }).getResult();
+                 "notificationTornDown" !== EE && "submit" === (null === EE || void 0 === EE ? void 0 : EE.type) && EE.value.trim() !== bE && await RE((() => oE.b.updateShaderPack(DE, {
+                   packId: yE,
+                   name: EE.value.trim()
+                 })))
+               }()
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L265-L267` → after: `L428-L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L428-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/184.js#L428-L432) · [Before (L265-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/184.js#L265-L267)

```diff
-             children: Ye("tutorial:back")
-           }), !qe && (0, Le.jsx)(le.e, {
-             className: "TutorialStepButton",
+             children: [(0, QE.jsx)(hE.d, {
+               name: "pen"
+             }), " ", lE("shaderPackListing:rename")]
+           }), (0, QE.jsxs)(IE.V, {
+             disabled: cE,
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L269` → after: `L434-L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L434-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/184.js#L434-L447) · [Before (L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/184.js#L269)

```diff
-               (0, Re.e)(Ne)
+               !async function() {
+                 const EE = await jE.NotificationProvider.showInputPopup({
+                   title: "shaderPackListing:editDescription",
+                   initialValue: iE,
+                   maxLength: pE.n,
+                   multiline: !0,
+                   allowEmptySubmit: !0,
+                   submitText: "general:save"
+                 }).getResult();
+                 "notificationTornDown" !== EE && "submit" === (null === EE || void 0 === EE ? void 0 : EE.type) && EE.value.trim() !== iE && await RE((() => oE.b.updateShaderPack(DE, {
+                   packId: yE,
+                   description: EE.value.trim()
+                 })))
+               }()
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L271-L274` → after: `L449-L453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L449-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/184.js#L449-L453) · [Before (L271-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/184.js#L271-L274)

```diff
-             padDefaultFocus: !0,
-             children: Ye(te ? "tutorial:done" : "tutorial:next")
-           }), !te && (0, Le.jsx)(le.i, {
-             className: "TutorialStepButton",
+             children: [(0, QE.jsx)(hE.d, {
+               name: "file-lines"
+             }), " ", lE("shaderPackListing:editDescription")]
+           }), (0, QE.jsxs)(IE.V, {
+             disabled: cE || XE.isBanned && !XE.listed,
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L276` → after: `L455-L458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L455-L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/184.js#L455-L458) · [Before (L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/184.js#L276)

```diff
-               (0, Re.j)(Pe)
+               RE((() => oE.b.updateShaderPack(DE, {
+                 packId: yE,
+                 listed: !XE.listed
+               })))
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L278` → after: `L460-L498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L460-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/184.js#L460-L498) · [Before (L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/184.js#L278)

```diff
-             children: Ye("tutorial:skip")
+             children: [(0, QE.jsx)(hE.d, {
+               name: XE.listed ? "eye-slash" : "eye"
+             }), " ", lE(XE.listed ? "shaderPackListing:unlist" : "shaderPackListing:relist")]
+           }), !XE.isBanned && (0, QE.jsxs)(IE.f, {
+             disabled: cE,
+             onClick: () => {
+               JE(!AE)
+             },
+             children: [(0, QE.jsx)(hE.d, {
+               name: "upload"
+             }), " ", lE("shaderPackListing:uploadVersion")]
+           }), (0, QE.jsxs)(IE.Q, {
+             disabled: cE || XE.isBanned,
+             onClick: () => {
+               !async function() {
+                 !0 === await jE.NotificationProvider.showPromptPopup({
+ ... (23 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L283` → after: `L515-L523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L515-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/184.js#L515-L523) · [Before (L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/184.js#L283)

```diff
-     const Ve = 6;
+     var sE = XE(105),
+       RE = XE(2595),
+       BE = XE(1623),
+       fE = XE(10151),
+       KE = XE(1547),
+       gE = XE(10056),
+       WE = XE(10052),
+       xE = XE(10072),
+       NE = XE(1607);
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L287-L288` → after: `L527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/184.js#L527) · [Before (L287-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/184.js#L287-L288)

```diff
-         rect: Pe,
-         margin: Ne
+         item: mE
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L290-L325` → after: `L529-L599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L529-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/184.js#L529-L599) · [Before (L290-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/184.js#L290-L325)

```diff
-       const Me = Math.max(0, Pe.top - Ne),
-         qe = Pe.bottom + Ne,
-         ye = Math.max(0, Pe.left - Ne),
-         Ye = Pe.right + Ne;
-       return (0, Le.jsxs)(Le.Fragment, {
-         children: [(0, Le.jsx)("div", {
-           className: "TutorialSpotlightBackdrop",
-           style: {
-             top: 0,
-             left: 0,
-             right: 0,
-             height: Me
-           }
-         }), (0, Le.jsx)("div", {
-           className: "TutorialSpotlightBackdrop",
-           style: {
- ... (20 more removed lines; see GitHub link above)
+       const {
+         t: XE
+       } = (0, TE.F)(), [OE] = (0, gE.j)(), [lE, UE] = (0, uE.useState)(OE), [DE, qE] = (0, uE.useState)(!1), [CE, IE] = (0, uE.useState)(!1), {
+         s3Url: cE
+       } = KE.clientSideServerUrls, {
+         width: LE,
+         height: ME
+       } = pE.r.large, eE = (0, pE.u)(cE, mE, lE, "large"), {
+         renderVersion: AE
+       } = mE;
+       return (0, QE.jsxs)("div", {
+         className: "ShaderPackPreviews",
+         children: [(0, QE.jsx)(xE.e, {
+           selected: lE,
+           onSelect: EE => {
+             UE(EE), qE(!1)
+ ... (55 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L333-L339` → after: `L607-L610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L607-L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/184.js#L607-L610) · [Before (L333-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/184.js#L333-L339)

```diff
-         target: Pe,
-         placement: Ne,
-         boxRef: Me,
-         className: le,
-         spotlight: Qe = !0,
-         spotlightMargin: xe = Ve,
-         children: Re
+         fullUrl: mE,
+         largeUrl: XE,
+         alt: OE,
+         onClose: pE
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L341-L381` → after: `L612-L615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L612-L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/184.js#L612-L615) · [Before (L341-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/184.js#L341-L381)

```diff
-       const {
-         getArrowProps: me,
-         getTooltipProps: he,
-         setTooltipRef: ue,
-         setTriggerRef: He,
-         update: Xe
-       } = (0, te.d)({
-         placement: Ne,
-         trigger: null,
-         visible: !0,
-         interactive: !0,
-         closeOnOutsideClick: !1,
-         offset: [0, xe]
-       });
-       (0, ye.useLayoutEffect)((() => {
-         He(Pe)
- ... (25 more removed lines; see GitHub link above)
+       const lE = (0, uE.useRef)(null);
+       return (0, BE.q)("popup", lE, pE), (0, uE.useEffect)((() => {
+         function EE(EE) {
+           "Escape" === EE.key && (EE.stopPropagation(), pE())
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L383-L405` → after: `L617-L634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L617-L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/184.js#L617-L634) · [Before (L383-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/184.js#L383-L405)

```diff
-       }), [Pe, Qe, Xe]), (0, ye.useEffect)((() => {
-         Qe && (null === Pe || void 0 === Pe || Pe.scrollIntoView({
-           block: "nearest",
-           inline: "nearest"
-         }))
-       }), [Pe, Qe]);
-       const Se = (0, ye.useCallback)((ee => {
-         ue(ee), Me && (Me.current = ee)
-       }), [ue, Me]);
-       return (0, Ye.createPortal)((0, Le.jsxs)(Le.Fragment, {
-         children: [de && (0, Le.jsx)(Fe, {
-           rect: de,
-           margin: xe
-         }), (0, Le.jsxs)("div", {
-           ref: Se,
-           ...he({
- ... (7 more removed lines; see GitHub link above)
+         return window.addEventListener("keydown", EE, !0), () => {
+           window.removeEventListener("keydown", EE, !0)
+         }
+       }), [pE]), (0, sE.createPortal)((0, QE.jsxs)("div", {
+         ref: lE,
+         className: "ShaderPackFullSize",
+         onClick: pE,
+         children: [(0, QE.jsx)("img", {
+           className: "ShaderPackFullSizeImage",
+           src: mE,
+           alt: OE,
+           draggable: !1,
+           style: {
+             backgroundImage: `url(${XE})`
+           }
+         }), (0, QE.jsx)(IE.l, {
+ ... (2 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L407` → after: `L636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/184.js#L636) · [Before (L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/184.js#L407)

```diff
-       }), (0, se.n)())
+       }), document.body)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L409` → after: `L638-L640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L638-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/184.js#L638-L640) · [Before (L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/184.js#L409)

```diff
-     const Ze = (0, ye.forwardRef)((function(ee, Pe) {
+     const GE = 5;
+ 
+     function vE(EE) {
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L411-L413` → after: `L642-L644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L642-L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/184.js#L642-L644) · [Before (L411-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/184.js#L411-L413)

```diff
-         placement: Ne = "right",
-         children: Me,
-         ...qe
+         item: mE,
+         packUrl: XE,
+         baselineUrl: OE
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L415-L434` → after: `L646-L651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L646-L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/184.js#L646-L651) · [Before (L415-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/184.js#L415-L434)

```diff
-       const Ye = ue(qe),
-         te = (0, ye.useRef)(null),
-         le = (0, ye.useRef)(null);
-       Xe(qe, Ye, te, le);
-       const [se, Qe] = (0, ye.useState)(null), xe = Me.ref, Re = (0, ye.useCallback)((ee => {
-         le.current = ee, Qe(ee), he(Pe, ee), he(xe, ee)
-       }), [Pe, xe]);
-       return (0, Le.jsxs)(Le.Fragment, {
-         children: [(0, ye.cloneElement)(Me, {
-           ref: Re
-         }), Ye && (0, Le.jsx)(Se, {
-           target: se,
-           placement: Ne,
-           boxRef: te,
-           children: (0, Le.jsx)(de, {
-             ...qe
- ... (4 more removed lines; see GitHub link above)
+       const {
+         t: lE
+       } = (0, TE.F)(), [UE, DE] = (0, uE.useState)(50), qE = (0, uE.useRef)(!1), CE = (0, uE.useRef)(null), {
+         width: IE,
+         height: cE
+       } = pE.r.large;
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L436-L520` → after: `L653-L654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L653-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/184.js#L653-L654) · [Before (L436-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/184.js#L436-L520)

```diff
-     function je(ee) {
-       const Pe = ue(ee),
-         Ne = (0, ye.useRef)(null);
-       return Xe(ee, Pe, Ne, null), Pe ? (0, Ye.createPortal)((0, Le.jsx)("div", {
-         className: "TutorialCentreBackdrop",
-         children: (0, Le.jsx)("div", {
-           ref: Ne,
-           className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
-           children: (0, Le.jsx)(de, {
-             ...ee
-           })
-         })
-       }), (0, se.n)()) : null
-     }
-   },
-   12704: (ee, Pe, Ne) => {
- ... (69 more removed lines; see GitHub link above)
+       function LE(EE) {
+         DE((mE => (0, RE.e)(mE + EE, 0, 100)))
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L573-L583` → after: `L657-L659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L657-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/184.js#L657-L659) · [Before (L573-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/184.js#L573-L583)

```diff
-     function Ve() {
-       if (!Re) {
-         const ee = Me.k.getItem(se);
-         Re = {
-           codeBlockIntroShown: !1,
-           worldCodeIntroShown: !1,
-           welcomeComplete: !1,
-           docsOverviewComplete: !1,
-           aiHelperOverviewComplete: !1,
-           ..."object" === typeof ee && null !== ee ? ee : {}
-         }
+       function ME(EE) {
+         const mE = EE.currentTarget.getBoundingClientRect();
+         DE((0, RE.e)((EE.clientX - mE.left) / mE.width * 100, 0, 100))
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L585` → after: `L661-L724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L661-L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/184.js#L661-L724) · [Before (L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/184.js#L585)

```diff
-       return Re
+       return (0, fE.g)(CE, {
+         adjust: EE => {
+           LE(EE * GE)
+         },
+         setFraction: EE => {
+           DE(100 * EE)
+         },
+         endDrag: () => {}
+       }), (0, QE.jsxs)(NE.e, {
+         level: 3,
+         surface: "raised",
+         ref: CE,
+         className: "ShaderPackCompare",
+         "data-pad-slider": "",
+         "data-pad-focusable": "",
+         role: "slider",
+ ... (48 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L589-L593` → after: `L728-L741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L728-L741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/184.js#L728-L741) · [Before (L589-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/184.js#L589-L593)

```diff
-       const Pe = Ve();
-       Pe[ee] || (Re = {
-         ...Pe,
-         [ee]: !0
-       }, Me.k.setItem(se, Re))
+       let {
+         side: mE,
+         onClick: XE,
+         children: uE
+       } = EE;
+       return (0, QE.jsx)("button", {
+         type: "button",
+         className: `ShaderPackStageButton ${mE}`,
+         onClick: XE,
+         children: (0, QE.jsx)("span", {
+           className: "ShaderPackStageButtonFace SmallTextBold",
+           children: uE
+         })
+       })
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L597` → after: `L757-L801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L757-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/184.js#L757-L801) · [Before (L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/184.js#L597)

```diff
-       return "docsOverview" === ee ? ye : "aiHelperOverview" === ee ? Ye : Le ? qe[Le] : []
+       const {
+         userContext: mE
+       } = (0, PE.d)(), [OE, pE] = (0, uE.useState)(null), [lE, UE] = (0, uE.useState)(!1), [DE, qE] = (0, uE.useState)(!1), [CE, IE] = (0, uE.useState)(null), cE = null === EE || void 0 === EE ? void 0 : EE.packId, LE = null === EE || void 0 === EE ? void 0 : EE.sourceHash;
+       return (0, uE.useEffect)((() => {
+         if (UE(!1), IE(null), void 0 === cE) return;
+         let EE = !1;
+         return Promise.all([(0, JE.hasUsableWebGpuAdapter)(), (0, rE.e)()]).then((mE => {
+           let [XE, uE] = mE;
+           var OE;
+           EE || (pE(XE), UE((null === uE || void 0 === uE || null === (OE = uE.listing) || void 0 === OE ? void 0 : OE.packId) === cE && uE.listing.sourceHash === LE))
+         })).catch((mE => {
+           console.error("Failed to check whether this shader pack can be used", mE), EE || pE(!1)
+         })), () => {
+           EE = !0
+         }
+       }), [cE, LE]), {
+ ... (29 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L601` → after: `L805-L836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L805-L836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/184.js#L805-L836) · [Before (L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/184.js#L601)

```diff
-       return ("worldCodeButton" !== ee || !Ve().worldCodeIntroShown) && !He.has(ee)
+       let {
+         packUse: mE
+       } = EE;
+       const {
+         t: XE
+       } = (0, TE.F)(), {
+         webGpuUsable: uE,
+         inUse: OE,
+         busy: pE,
+         errorKey: lE,
+         use: UE
+       } = mE, DE = (0, kE.d)(), qE = OE && !DE;
+       return (0, QE.jsxs)("div", {
+         className: "ShaderPackUse",
+         children: [(0, QE.jsxs)(IE.o, {
+           disabled: !0 !== uE || OE || DE,
+ ... (16 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L604` → after: `L839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/184.js#L839) · [Before (L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/184.js#L604)

```diff
-     function je(ee) {
+     function tE() {
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L606-L607` → after: `L841-L848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L841-L848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/184.js#L841-L848) · [Before (L606-L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/184.js#L606-L607)

```diff
-       return (null === (Pe = ue) || void 0 === Pe ? void 0 : Pe.name) === ee ? ue.stepsDone : me
-     }
+       const {
+         t: mE
+       } = (0, TE.F)(), XE = (0, CE.useNavigatePreserveSearch)(), {
+         packId: pE
+       } = (0, OE.E)(), {
+         userContext: lE,
+         isUserContextUpdating: UE
+       } = (0, PE.d)(), [cE, ME] = (0, uE.useState)(null), [eE, JE] = (0, uE.useState)(null), [yE, bE] = (0, uE.useState)(0), HE = (0, uE.useRef)(0);
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L609-L615` → after: `L850-L912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L850-L912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/184.js#L850-L912) · [Before (L609-L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/184.js#L609-L615)

```diff
-     function Ke(ee, Pe) {
-       if (! function(ee) {
-           return ue ? ue.name === ee : "welcome" === ee
-         }(ee) || !Ze(Pe) || je(ee).has(Pe)) return !1;
-       if (ue) return !0;
-       const Ne = Qe[Pe];
-       return Ne ? !Ve()[Ne] || he.has(Pe) : !Ve()[xe[ee]]
+       function hE() {
+         var EE;
+         null !== (EE = (0, CE.getPreviousLocation)()) && void 0 !== EE && EE.startsWith(zE.X) ? XE(-1) : XE(zE.X)
+       }(0, AE.d)(hE), (0, gE.e)(), (0, uE.useEffect)((() => {
+         if (UE || void 0 === pE) return;
+         const EE = ++HE.current;
+         JE(null), oE.b.getShaderPack(lE, pE).then((mE => {
+           HE.current === EE && ME(mE)
+         })).catch((mE => {
+           HE.current === EE && (console.error("Failed to get the shader pack", mE), ME(null), JE({
+             error: mE
+           }))
+         }))
+       }), [pE, lE, UE, yE]);
+       const jE = () => {
+           bE((EE => EE + 1))
+ ... (47 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L619-L620` → after: `L916-L934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L916-L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/184.js#L916-L934) · [Before (L619-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/184.js#L619-L620)

```diff
-       var Pe;
-       return null !== (Pe = Se(ee).find((Pe => Ke(ee, Pe)))) && void 0 !== Pe ? Pe : null
+       let {
+         item: mE,
+         favourites: XE,
+         packUse: uE
+       } = EE;
+       const OE = XE.isFavourite(mE.packId);
+       return (0, QE.jsxs)("div", {
+         className: "ShaderPackInformationActions",
+         children: [JE.featureFlags.settings.canUseShaderPacks && (0, QE.jsx)(aE, {
+           packUse: uE
+         }), (0, QE.jsx)(IE.A, {
+           className: "ShaderPackInformationLike",
+           onClick: () => {
+             XE.toggle(mE.packId)
+           },
+           isLiked: !0 === OE,
+ ... (3 more added lines; see GitHub link above)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L624-L625` → after: `L938-L1026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L938-L1026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/184.js#L938-L1026) · [Before (L624-L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/184.js#L624-L625)

```diff
-       var Pe;
-       Fe(xe[ee]), (null === (Pe = ue) || void 0 === Pe ? void 0 : Pe.name) === ee && (ue = null)
+       let {
+         item: mE,
+         ownerPreview: XE,
+         bloxdhubSlug: uE,
+         actions: OE
+       } = EE;
+       const {
+         t: UE
+       } = (0, TE.F)(), DE = (0, eE.p)(), qE = null === uE ? null : (0, pE.e)(uE);
+       return (0, QE.jsxs)("div", {
+         className: "ShaderPackFacts",
+         children: [mE.description && (0, QE.jsx)("p", {
+           className: "ShaderPackDescription",
+           children: mE.description
+         }), (0, QE.jsxs)("div", {
+           className: "ShaderPackFeatureList",
+ ... (73 more added lines; see GitHub link above)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L629-L650` → after: `L1030-L1055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R1030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L1030-L1055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/184.js#L1030-L1055) · [Before (L629-L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/184.js#L629-L650)

```diff
-       const Pe = (ue ? [ue.name] : ["welcome", "docsOverview"]).find((Pe => ze(Pe) === ee));
-       if (!Pe) return;
-       je(Pe).add(ee);
-       const Ne = Qe[ee];
-       Ne && (Fe(Ne), ue || he.add(ee)), null === ze(Pe) && We(Pe), de()
-     }
- 
-     function De(ee, Pe) {
-       const Ne = Se(ee),
-         Me = je(ee);
-       for (let qe = Ne.indexOf(Pe) - 1; qe >= 0; qe--)
-         if (Me.has(Ne[qe]) && Ze(Ne[qe])) return Ne[qe];
-       return null
-     }
- 
-     function Je(ee, Pe) {
- ... (6 more removed lines; see GitHub link above)
+       let {
+         label: mE,
+         time: XE,
+         now: uE
+       } = EE;
+       const {
+         t: OE,
+         selectedLanguage: pE
+       } = (0, TE.F)(), lE = new Date(XE);
+       let DE = lE.toLocaleDateString();
+       if (uE - XE <= 30 * UE.f) {
+         const EE = (0, TE.q)(pE.code, "shaderPackListing:timeAgo");
+         DE = OE("shaderPackListing:timeAgo", {
+           time: (0, UE.O)(EE, XE, uE)
+         })
+       }
+ ... (10 more added lines; see GitHub link above)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L654-L657` → after: `L1068-L1080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R1068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L1068-L1080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/184.js#L1068-L1080) · [Before (L654-L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/184.js#L654-L657)

```diff
-       We(ee), "welcome" === ee && Se("welcome").forEach((ee => {
-         const Pe = Qe[ee];
-         Pe && Fe(Pe)
-       })), de()
+       let {
+         item: mE,
+         className: XE
+       } = EE;
+       const {
+         t: uE
+       } = (0, pE.F)();
+       return null === mE.renderId || mE.previewsOutdated ? (0, lE.jsx)("div", {
+         className: OE()("ShaderPackPreviewsNotice", XE),
+         children: (0, lE.jsx)("span", {
+           children: uE(null === mE.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
+         })
+       }) : null
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L661-L677` → after: `L1095-L1127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R1095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L1095-L1127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/184.js#L1095-L1127) · [Before (L661-L677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/184.js#L661-L677)

```diff
-       ue = {
-         name: ee,
-         stepsDone: new Set
-       }, de()
-     }
- 
-     function ne() {
-       (ue || 0 !== me.size || 0 !== he.size) && (ue = null, me.clear(), he.clear(), de())
-     }
- 
-     function Ue(ee, Pe) {
-       const Ne = Pe ? ee : Le === ee ? null : Le;
-       Ne !== Le && (Le = Ne, de())
-     }
- 
-     function we(ee, Pe) {
- ... (1 more removed lines; see GitHub link above)
+       let {
+         selected: mE,
+         onSelect: XE,
+         imageUrl: uE
+       } = EE;
+       const {
+         t: qE
+       } = (0, lE.F)();
+       return (0, DE.jsx)("div", {
+         className: "ShaderPackViewPicker",
+         children: pE.E.map((EE => {
+           const pE = uE(EE);
+           return (0, DE.jsxs)("button", {
+             type: "button",
+             "aria-pressed": EE === mE,
+             className: OE()("ShaderPackViewOption", {
+ ... (17 more added lines; see GitHub link above)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L680-L683` → after: `L1146-L1188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R1146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L1146-L1188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/184.js#L1146-L1188) · [Before (L680-L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/184.js#L680-L683)

```diff
-     function Ee(ee) {
-       return Xe.add(ee), () => {
-         Xe.delete(ee)
-       }
+     function IE(EE, mE, XE) {
+       const OE = (0, uE.useRef)(XE);
+       OE.current = XE, (0, uE.useEffect)((() => {
+         const XE = EE.current;
+         if (!mE || null === XE) return;
+         let uE = null;
+         const pE = EE => {
+             uE = null;
+             const mE = EE.touches[0];
+             1 !== EE.touches.length || !(EE.target instanceof Element) || mE.clientX < qE || mE.clientX > window.innerWidth - qE || null !== EE.target.closest(CE) || (uE = {
+               x: mE.clientX,
+               y: mE.clientY,
+               time: EE.timeStamp,
+               target: EE.target
+             })
+           },
+ ... (27 more added lines; see GitHub link above)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L686` → after: `L1191-L1221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R1191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L1191-L1221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/184.js#L1191-L1221) · [Before (L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/184.js#L686)

```diff
-   9994: () => {}
+   10151: (EE, mE, XE) => {
+     XE.d(mE, {
+       d: () => pE,
+       g: () => lE
+     });
+     var uE = XE(86);
+     const OE = new WeakMap,
+       pE = EE => {
+         var mE;
+         const XE = EE.closest("[data-pad-slider]");
+         return XE && null !== (mE = OE.get(XE)) && void 0 !== mE ? mE : null
+       },
+       lE = (EE, mE) => {
+         const XE = (0, uE.useRef)(mE);
+         XE.current = mE, (0, uE.useEffect)((() => {
+           if (EE.current) return ((EE, mE) => (OE.set(EE, mE), () => {
+ ... (15 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/185.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/185.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/185.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/185.js#L2)

```diff
- export const ids = [185];
+ export const ids = [185, 193];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/185.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/185.js#L4)

```diff
-   10110: (ee, Pe, Ne) => {
+   10120: (EE, mE, XE) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L6` → after: `L6-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L6-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/185.js#L6-L12) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/185.js#L6)

```diff
-       default: () => Ve
+       SHADER_PACK_PRESETS: () => DE,
+       isShaderPackPreset: () => qE,
+       loadShaderPackPreset: () => IE,
+       shippedPresetOf: () => CE,
+       toStoredPreset: () => cE,
+       turnOffFailedPreset: () => ME,
+       withCurrentPreset: () => LE
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L8-L28` → after: `L14-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L14-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/185.js#L14-L28) · [Before (L8-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/185.js#L8-L28)

```diff
-     var Me = Ne(64),
-       qe = Ne(2034),
-       ye = Ne(783),
-       Ye = Ne(2640),
-       te = Ne(1381),
-       le = Ne(9998),
-       se = Ne(1535),
-       Qe = Ne(1874),
-       xe = Ne(1982),
-       Re = Ne(2028),
-       Le = Ne(1974),
-       me = Ne(7061),
-       he = Ne(1458),
-       ue = Ne(10115),
-       He = Ne(10129),
-       Xe = Ne(1411);
- ... (5 more removed lines; see GitHub link above)
+     var uE = XE(10089),
+       OE = XE(10127),
+       pE = XE(5777),
+       lE = XE(1263),
+       UE = XE(5741);
+     const DE = ["low", "high", "ultra"];
+ 
+     function qE(EE) {
+       return DE.includes(EE)
+     }
+ 
+     function CE(EE) {
+       return qE(EE.preset) ? EE.preset : void 0
+     }
+     async function IE(EE) {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L30-L51` → after: `L30-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L30-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/185.js#L30-L56) · [Before (L30-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/185.js#L30-L51)

```diff
-         t: ee
-       } = (0, se.D)(), Pe = (0, Re.useNavigatePreserveSearch)(), Ne = (0, qe.s)(), {
-         userContext: ue,
-         isUserContextUpdating: de
-       } = (0, he.d)(), {
-         feed: Ve,
-         answer: Se,
-         refetch: Ze
-       } = (0, He.j)(ue, de ? null : He.f);
-       (0, Me.useEffect)((() => {
-         Ye.gameBridge.send("leaveGame", {
-           reloadPath: null
-         }), te.h.close({
-           gameState: "landingPage"
-         })
-       }), [Ne.key]);
- ... (6 more removed lines; see GitHub link above)
+         PRESET_SOURCES: mE
+       } = await XE.e(270).then((() => XE(38476)));
+       return (0, uE.c)(mE[EE])
+     }
+ 
+     function cE(EE, mE, XE) {
+       return {
+         ...(0, OE.toStoredShaderPack)(EE, mE),
+         preset: XE
+       }
+     }
+     async function LE(EE, mE) {
+       if (!qE(EE.preset)) return EE;
+       const XE = await eE(EE.preset);
+       return null === XE || AE(EE, XE) && !(0, UE.q)(EE.validation) ? EE : await (0, OE.replaceShaderPack)(EE, XE, mE) ? XE : (console.warn("Didn't update the shader pack preset: the stored pack changed or couldn't be written"), EE)
+     }
+ ... (11 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L53-L114` → after: `L58-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L58-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/185.js#L58-L77) · [Before (L53-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/185.js#L53-L114)

```diff
-       (0, me.c)(Ke);
-       const ze = "answered" === Se && (null === Ve || 0 === Ve.entries.length);
-       return (0, Me.useEffect)((() => {
-         ze && Pe(je, {
-           replace: !0
-         })
-       }), [ze, Pe, je]), (0, Xe.jsxs)("div", {
-         className: "FriendsFeedPage",
-         children: [(0, Xe.jsx)("div", {
-           className: "FriendsFeedPageBackground",
-           children: (0, Xe.jsx)("div", {
-             className: "FriendsFeedPageBackgroundTexture",
-             style: {
-               backgroundImage: `url(${le})`
-             }
-           })
- ... (46 more removed lines; see GitHub link above)
+       await (0, OE.replaceShaderPack)(CE, {
+         ...IE,
+         validation: {
+           ...null !== (XE = CE.validation) && void 0 !== XE ? XE : UE.d,
+           ok: !1,
+           failedInGame: cE
+         }
+       }, null)
+     }
+     async function eE(EE) {
+       try {
+         return cE(await IE(EE), null, EE)
+       } catch (mE) {
+         return console.error(`Failed to load shader pack preset ${EE}`, mE), null
+       }
+     }
+ ... (4 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L117-L330` → after: `L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/185.js#L80) · [Before (L117-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/185.js#L117-L330)

```diff
-   10115: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       e: () => ye,
-       f: () => me,
-       h: () => Ye,
-       j: () => Le,
-       k: () => Re,
-       m: () => le
-     });
-     var Me = Ne(10120),
-       qe = Ne(459);
-     const ye = {
-       published: "hammer",
-       achievements: "trophy",
-       played: "gamepad",
-       streakMilestone: "fire",
- ... (198 more removed lines; see GitHub link above)
+   10089: (EE, mE, XE) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L333-L334` → after: `L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/185.js#L83) · [Before (L333-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/185.js#L333-L334)

```diff
-       f: () => te,
-       j: () => se
+       c: () => CE
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L336-L338` → after: `L85-L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L85-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/185.js#L85-L297) · [Before (L336-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/185.js#L336-L338)

```diff
-     var Me = Ne(64),
-       qe = Ne(2006),
-       ye = Ne(10131);
+     var uE = XE(5769),
+       OE = XE(5766),
+       pE = XE(6197);
+     const lE = 33554432,
+       UE = 1024,
+       DE = 65536;
+     async function qE(EE) {
+       const mE = (0, pE.u)(EE);
+       if (mE) {
+         if (mE.size > lE) throw new pE.e("shaderPack:loadZipTooBig", {
+           megabytes: String(lE / 1048576)
+         });
+         return async function(EE) {
+           return IE((0, pE.m)(EE, UE).map((mE => ({
+             path: mE.path,
+             read: XE => (0, pE.t)(EE, mE, XE)
+ ... (197 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L341-L343` → after: `L300-L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L300-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/185.js#L300-L303) · [Before (L341-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/185.js#L341-L343)

```diff
-       return Ne.e(188).then((() => Ne(43600)))
-     }
-     const te = "own";
+       return AE((async () => {
+         await pE.e.removeItem(IE)
+       }))
+     }
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L346` → after: `L306-L328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L306-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/185.js#L306-L328) · [Before (L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/185.js#L346)

```diff
-       return qe.c.setFriendsFeedPrivacy(ee, Pe, Ne)
+       return AE((async () => JSON.stringify(await (0, qE.e)()) === JSON.stringify(EE) && (null === mE ? (await hE(), !0) : HE(mE, XE))))
+     }
+     async function HE(EE, mE) {
+       const XE = await pE.e.setItem(qE.d, EE);
+       return XE && KE(EE, mE), XE
+     }
+     async function hE() {
+       await pE.e.removeItem(qE.d), (0, UE.j)(null)
+     }
+ 
+     function jE() {
+       return AE(hE)
+     }
+ 
+     function zE(EE) {
+       return AE((async () => {
+ ... (7 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L351-L500` → after: `L333-L392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L333-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/185.js#L333-L392) · [Before (L351-L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/185.js#L351-L500)

```diff
-       const [se, Qe] = (0, Me.useState)(null), [xe, Re] = (0, Me.useState)(null), Le = (0, Me.useRef)({
-         userContext: ee,
-         target: Pe
-       });
-       Le.current = {
-         userContext: ee,
-         target: Pe
-       };
-       const me = (0, Me.useRef)(0),
-         he = (0, Me.useCallback)(((ee, Pe) => {
-           const Ne = () => Le.current.userContext === ee && Le.current.target === Pe;
-           if (!Ne()) return Promise.resolve(!1);
-           const Me = ++me.current;
-           return Re(null), qe.c.getFriendsFeed(ee, Pe === te ? null : Pe).then((qe => {
-             if (Me !== me.current || !Ne()) return !1;
-             const ye = null === qe.ffEntries ? null : {
- ... (134 more removed lines; see GitHub link above)
+       if (null === EE) return {
+         kind: "none",
+         reason: "nothingStored"
+       };
+       if ((0, lE.h)(EE)) return {
+         kind: "active"
+       };
+       if (iE(EE)) return {
+         kind: "none",
+         reason: "otherApiVersion"
+       };
+       if (!1 === (null === (XE = EE.validation) || void 0 === XE ? void 0 : XE.ok) && (EE.validation.failedInGame || !EE.validation.fromRecheck)) return {
+         kind: "none",
+         reason: "failedWhenLoaded"
+       };
+       if (null === mE) return {
+ ... (44 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/186.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/186.js` (39 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa)

#### 1. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/186.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/186.js#L4-L6)

```diff
-   10095: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       e: () => He
+   10098: (EE, mE, XE) => {
+     XE.r(mE), XE.d(mE, {
+       loadPageShaderPackCompiler: () => Mm
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L8-L127` → after: `L8-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L8-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/186.js#L8-L23) · [Before (L8-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/186.js#L8-L127)

```diff
-     var Me = Ne(1373),
-       qe = Ne.n(Me),
-       ye = Ne(64),
-       Ye = Ne(2775),
-       te = Ne(767),
-       le = Ne(2066),
-       se = Ne(10040),
-       Qe = Ne(1535),
-       xe = Ne(1834),
-       Re = Ne(2028),
-       Le = Ne(7976),
-       me = Ne(1974),
-       he = Ne(10104),
-       ue = Ne(1411);
-     const He = (0, ye.memo)((function(ee) {
-       var Pe;
- ... (104 more removed lines; see GitHub link above)
+     var uE = {};
+     XE.r(uE), XE.d(uE, {
+       VZ: () => OE,
+       WG: () => pE,
+       default: () => VE,
+       K8: () => lE,
+       W8: () => UE,
+       initSync: () => nE,
+       Nu: () => DE,
+       xG: () => qE,
+       Z2: () => CE,
+       J9: () => IE,
+       iN: () => cE,
+       i9: () => LE,
+       wG: () => ME,
+       G9: () => eE
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L129-L135` → after: `L25-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L25-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/186.js#L25-L112) · [Before (L129-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/186.js#L129-L135)

```diff
-     var Me = Ne(1535),
-       qe = Ne(10081),
-       ye = Ne(1411);
-     const Ye = {
-       keepsUntil: "memberCores:cancelKeepsUntil",
-       endsNow: "memberCores:cancelEndsNow"
-     };
+     class OE {
+       static __wrap(EE) {
+         const mE = Object.create(OE.prototype);
+         return mE.__wbg_ptr = EE, PE.register(mE, mE.__wbg_ptr, mE), mE
+       }
+       __destroy_into_raw() {
+         const EE = this.__wbg_ptr;
+         return this.__wbg_ptr = 0, PE.unregister(this), EE
+       }
+       free() {
+         const EE = this.__destroy_into_raw();
+         wE.EsV9(EE, 0)
+       }
+       get E_() {
+         let EE, mE;
+         try {
+ ... (72 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L137-L149` → after: `L114-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L114-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/186.js#L114-L131) · [Before (L137-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/186.js#L137-L149)

```diff
-     function te(ee) {
-       let {
-         management: Pe,
-         backsMemberships: Ne
-       } = ee;
-       const {
-         t: te
-       } = (0, Me.D)();
-       return (0, ye.jsx)(qe.c, {
-         management: Pe,
-         name: te("memberCores:planName"),
-         cancelSubtitleKeys: Ne ? Ye : void 0
-       })
+     function pE(EE, mE, XE, uE, pE, lE, UE) {
+       const DE = BE(EE, wE.Q1JQ),
+         qE = GE,
+         CE = BE(mE, wE.Q1JQ),
+         IE = GE,
+         cE = BE(XE, wE.Q1JQ),
+         LE = GE,
+         ME = RE(uE, wE.Q1JQ),
+         eE = GE,
+         AE = BE(pE, wE.Q1JQ),
+         PE = GE,
+         oE = BE(lE, wE.Q1JQ),
+         JE = GE,
+         TE = BE(UE, wE.Q1JQ),
+         yE = GE,
+         bE = wE.sFxp(DE, qE, CE, IE, cE, LE, ME, eE, AE, PE, oE, JE, TE, yE);
+ ... (2 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L158-L164` → after: `L134-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L134-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/186.js#L134-L137) · [Before (L158-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/186.js#L158-L164)

```diff
-     function qe(ee, Pe, Ne) {
-       return (0, Me.g)(ee, Pe, function(ee) {
-         return 6e4 * Math.ceil(ee / 6e4)
-       }(Ne), {
-         month: "short",
-         day: "numeric"
-       })
+     function lE() {
+       const EE = wE.PQWD();
+       var mE = JE(EE[0], EE[1]);
+       return wE.wuAF(EE[0], 4 * EE[1], 4), mE
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L215-L231` → after: `L140-L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L140-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/186.js#L140-L143) · [Before (L215-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/186.js#L215-L231)

```diff
-     function Le(ee) {
-       let {
-         games: Pe,
-         layout: Ne,
-         analyticsValue: Me,
-         onClick: ye
-       } = ee;
-       return (0, xe.jsx)("ul", {
-         className: qe()("MemberCoresGameTiles", {
-           MemberCoresGameTilesPage: "page" === Ne
-         }),
-         children: Pe.map((ee => (0, xe.jsx)(Re, {
-           game: ee,
-           analyticsValue: Me,
-           onClick: ye
-         }, ee.schematicId)))
- ... (1 more removed lines; see GitHub link above)
+     function UE() {
+       const EE = wE.Zxbn();
+       var mE = JE(EE[0], EE[1]);
+       return wE.wuAF(EE[0], 4 * EE[1], 4), mE
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L260-L367` → after: `L146-L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L146-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/186.js#L146-L147) · [Before (L260-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/186.js#L260-L367)

```diff
-     function He(ee) {
-       var Pe;
-       let {
-         management: Ne,
-         name: Me,
-         cancelSubtitleKeys: He = ue,
-         className: Xe
-       } = ee;
-       const {
-         t: de,
-         selectedLanguage: Ve
-       } = (0, te.D)(), {
-         subscription: Fe,
-         loadFailed: Se,
-         busy: Ze,
-         errorKey: je,
- ... (92 more removed lines; see GitHub link above)
+     function DE() {
+       wE.r1b7()
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L386-L427` → after: `L150-L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L150-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/186.js#L150-L172) · [Before (L386-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/186.js#L386-L427)

```diff
-     function Re(ee, Pe) {
-       var Ne;
-       const Me = null !== (Ne = ee.settledGames) && void 0 !== Ne ? Ne : null;
-       if (null === Me) return null;
-       if (!Pe) return ee.gamesOnly ??= {
-         games: Me,
-         plans: []
-       }, ee.gamesOnly;
-       const qe = ee.settledPlans;
-       return void 0 === qe ? null : (ee.withPlans ??= {
-         games: Me,
-         plans: qe
-       }, ee.withPlans)
-     }
-     const Le = new class {
-       constructor(ee, Pe) {
- ... (26 more removed lines; see GitHub link above)
+     function qE(EE, mE, XE, uE, OE) {
+       let pE, lE;
+       try {
+         const qE = BE(EE, wE.Q1JQ),
+           CE = GE,
+           IE = RE(mE, wE.Q1JQ),
+           cE = GE,
+           LE = BE(XE, wE.Q1JQ),
+           ME = GE,
+           eE = RE(uE, wE.Q1JQ),
+           AE = GE,
+           PE = function(EE, mE) {
+             const XE = mE(1 * EE.length, 1) >>> 0;
+             return QE().set(EE, XE / 1), GE = EE.length, XE
+           }(OE, wE.Q1JQ),
+           oE = GE,
+ ... (7 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L429-L432` → after: `L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/186.js#L174) · [Before (L429-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/186.js#L429-L432)

```diff
-     }((async () => await se.c.makeSocialApiRequest("/social/membercore-games", await Qe.userContextManager.getCurrentUserContext(), {}, {
-       retries: 1,
-       minTimeout: 3e3
-     })), (async () => (0, te.g)(await (0, le.k)(qe.x))));
+     }
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L435-L441` → after: `L177-L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L177-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/186.js#L177-L183) · [Before (L435-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/186.js#L435-L441)

```diff
-       if (!(0, ye.memberCorePlansSold)()) return;
-       Le.load(!0);
-       const {
-         data: ee,
-         failed: Pe
-       } = Ye.e.getState();
-       null !== ee || Pe || Ye.e.refreshUnlessFetching()
+       let EE, mE;
+       try {
+         const XE = wE.GK7v();
+         return EE = XE[0], mE = XE[1], HE(XE[0], XE[1])
+       } finally {
+         wE.wuAF(EE, mE, 1)
+       }
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L444-L454` → after: `L186-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L186-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/186.js#L186-L196) · [Before (L444-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/186.js#L444-L454)

```diff
-     function he(ee, Pe) {
-       const [Ne, qe] = (0, Me.useState)((() => ee ? Le.peek(Pe) : null));
-       return (0, Me.useEffect)((() => {
-         if (!ee) return;
-         let Ne = !1;
-         return Le.load(Pe).then((ee => {
-           Ne || qe(ee)
-         })), () => {
-           Ne = !0
-         }
-       }), [ee, Pe]), ee ? Ne : null
+     function IE(EE) {
+       let mE, XE;
+       try {
+         const pE = wE.t8pp(EE);
+         var uE = pE[0],
+           OE = pE[1];
+         if (pE[3]) throw uE = 0, OE = 0, fE(pE[2]);
+         return mE = uE, XE = OE, HE(uE, OE)
+       } finally {
+         wE.wuAF(mE, XE, 1)
+       }
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L458-L467` → after: `L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/186.js#L200) · [Before (L458-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/186.js#L458-L467)

```diff
-       let ee = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
-       const Pe = (0, ye.useMemberCorePlansSold)(),
-         Ne = he(ee && Pe, !0);
-       return (0, Me.useMemo)((() => null === Ne ? null : function(ee, Pe) {
-         const [Ne] = Pe;
-         return 0 === ee.length || void 0 === Ne ? null : {
-           games: ee,
-           smallestPlan: Ne.pkg
-         }
-       }(Ne.games, Ne.plans)), [Ne])
+       return wE.Yfbg() >>> 0
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L471-L502` → after: `L204-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L204-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/186.js#L204-L209) · [Before (L471-L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/186.js#L471-L502)

```diff
-       var ee, Pe;
-       return null !== (ee = null === (Pe = he(!0, !1)) || void 0 === Pe ? void 0 : Pe.games) && void 0 !== ee ? ee : null
-     }
-   },
-   10040: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       e: () => Qe,
-       f: () => Re,
-       h: () => xe
-     });
-     var Me = Ne(64),
-       qe = Ne(4628),
-       ye = Ne(2006),
-       Ye = Ne(2212),
-       te = Ne(1458),
-       le = Ne(1464);
- ... (16 more removed lines; see GitHub link above)
+       let EE, mE;
+       try {
+         const XE = wE.GXTY();
+         return EE = XE[0], mE = XE[1], HE(XE[0], XE[1])
+       } finally {
+         wE.wuAF(EE, mE, 1)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L504-L508` → after: `L211-L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L211-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/186.js#L211-L226) · [Before (L504-L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/186.js#L504-L508)

```diff
-       async endLockNow(ee) {
-         const Pe = {
-           delegationId: ee
-         };
-         await this.send("/social/membercores/end-lock-now", Pe), this.refresh()
+     }
+ 
+     function ME(EE, mE) {
+       let XE, uE;
+       try {
+         const lE = BE(EE, wE.Q1JQ),
+           UE = GE,
+           DE = RE(mE, wE.Q1JQ),
+           qE = GE,
+           CE = wE.FGAR(lE, UE, DE, qE);
+         var OE = CE[0],
+           pE = CE[1];
+         if (CE[3]) throw OE = 0, pE = 0, fE(CE[2]);
+         return XE = OE, uE = pE, HE(OE, pE)
+       } finally {
+         wE.wuAF(XE, uE, 1)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L510-L514` → after: `L228-L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L228-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/186.js#L228-L239) · [Before (L510-L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/186.js#L510-L514)

```diff
-       async send(ee, Pe) {
-         return await ye.c.makeSocialApiRequest(ee, await le.userContextManager.getCurrentUserContext(), Pe, {
-           retries: 0,
-           minTimeout: 3e3
-         })
+     }
+ 
+     function eE(EE) {
+       let mE, XE;
+       try {
+         const pE = wE.gu86(oE(EE));
+         var uE = pE[0],
+           OE = pE[1];
+         if (pE[3]) throw uE = 0, OE = 0, fE(pE[2]);
+         return mE = uE, XE = OE, HE(uE, OE)
+       } finally {
+         wE.wuAF(mE, XE, 1)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L520-L527` → after: `L244-L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L244-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/186.js#L244-L303) · [Before (L520-L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/186.js#L520-L527)

```diff
-       const {
-         userContext: ee
-       } = (0, te.d)();
-       (0, Me.useEffect)((() => Qe.refetchWhileShown()), []);
-       const Pe = (0, qe.i)(Qe, !0);
-       return Pe.accountId === ee.whamm ? Pe : {
-         ...Pe,
-         data: null
+       return {
+         __proto__: null,
+         rI4u: {
+           __proto__: null,
+           BOOQ: function(EE, mE) {
+             return oE(Error(HE(EE, mE)))
+           },
+           jOrv: function(EE) {
+             return null === SE(EE)
+           },
+           UofN: function(EE) {
+             return "string" === typeof SE(EE)
+           },
+           DvhI: function(EE, mE) {
+             const XE = SE(mE),
+               uE = "string" === typeof XE ? XE : void 0;
+ ... (44 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L532` → after: `L319-L323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L319-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/186.js#L319-L323) · [Before (L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/186.js#L532)

```diff
-       return null !== ee && 0 === ee.ownedCores && Pe.loaded && null === Pe.subscription
+       EE >>>= 0;
+       const XE = bE(),
+         uE = [];
+       for (let OE = EE; OE < EE + 4 * mE; OE += 4) uE.push(fE(XE.getUint32(OE, !0)));
+       return uE
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L546-L547` → after: `L327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/186.js#L327) · [Before (L546-L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/186.js#L546-L547)

```diff
-       var Ne;
-       return null !== (Ne = ee.find((ee => ee.cores >= Pe))) && void 0 !== Ne ? Ne : null
+       return EE >>>= 0, QE().subarray(EE / 1, EE / 1 + mE)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L550-L557` → after: `L331-L349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L331-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/186.js#L331-L349) · [Before (L550-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/186.js#L550-L557)

```diff
-     function ye(ee) {
-       return ee.flatMap((ee => {
-         const Pe = (0, Me.t)(ee.productId);
-         return null === Pe ? (console.warn(`Billing: the MemberCores placement sells ${ee.productId}, which is no MemberCore plan`), []) : [{
-           cores: Pe,
-           pkg: ee
-         }]
-       })).sort(((ee, Pe) => ee.cores - Pe.cores))
+     function bE() {
+       return null !== yE && yE.buffer === wE.memory.buffer || (yE = new DataView(wE.memory.buffer)), yE
+     }
+ 
+     function HE(EE, mE) {
+       return function(EE, mE) {
+         WE += mE, WE >= gE && (KE = new TextDecoder("utf-8", {
+           ignoreBOM: !0,
+           fatal: !0
+         }), KE.decode(), WE = mE);
+         return KE.decode(QE().subarray(EE, EE + mE))
+       }(EE >>> 0, mE)
+     }
+     let hE = null;
+     let jE = null;
+     let zE = null;
+ ... (3 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L565-L568` → after: `L353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/186.js#L353) · [Before (L565-L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/186.js#L565-L568)

```diff
-       return ee.flatMap((ee => {
-         const Pe = (0, Me.t)(ee);
-         return null === Pe ? (console.warn(`Billing: a MemberCore subscription can change to ${ee}, which is no MemberCore plan`), []) : [Pe]
-       }))
+       return iE[EE]
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L572` → after: `L360-L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L360-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/186.js#L360-L361) · [Before (L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/186.js#L572)

```diff
-       return ee.filter((ee => Pe.includes(ee.cores)))
+       const XE = mE(4 * EE.length, 4) >>> 0;
+       return (null !== jE && 0 !== jE.byteLength || (jE = new Uint32Array(wE.memory.buffer)), jE).set(EE, XE / 4), GE = EE.length, XE
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L574-L580` → after: `L363-L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L363-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/186.js#L363-L379) · [Before (L574-L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/186.js#L574-L580)

```diff
-   },
-   10064: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       d: () => xe,
-       f: () => Qe,
-       h: () => se,
-       k: () => te
+ 
+     function BE(EE, mE) {
+       const XE = mE(4 * EE.length, 4) >>> 0,
+         uE = bE();
+       for (let OE = 0; OE < EE.length; OE++) uE.setUint32(XE + 4 * OE, oE(EE[OE]), !0);
+       return GE = EE.length, XE
+     }
+ 
+     function fE(EE) {
+       const mE = SE(EE);
+       return function(EE) {
+         EE < 1028 || (iE[EE] = sE, sE = EE)
+       }(EE), mE
+     }
+     let KE = new TextDecoder("utf-8", {
+       ignoreBOM: !0,
+ ... (1 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L582-L590` → after: `L381-L392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L381-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/186.js#L381-L392) · [Before (L582-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/186.js#L582-L590)

```diff
-     var Me = Ne(4728),
-       qe = Ne(2763),
-       ye = Ne(1136),
-       Ye = Ne(4724);
-     const te = {
-       appStore: "App Store",
-       googlePlay: "Google Play",
-       discord: "Discord"
-     };
+     KE.decode();
+     const gE = 2146435072;
+     let WE = 0;
+     const xE = new TextEncoder;
+     "encodeInto" in xE || (xE.encodeInto = function(EE, mE) {
+       const XE = xE.encode(EE);
+       return mE.set(XE), {
+         read: EE.length,
+         written: XE.length
+       }
+     });
+     let NE, FE, wE, GE = 0;
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L593` → after: `L395-L492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L395-L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/186.js#L395-L492) · [Before (L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/186.js#L593)

```diff
-       return null !== Pe && void 0 !== Pe ? Pe : Me.i[ee]
+       return FE = EE, wE = EE.exports, NE = mE, yE = null, hE = null, jE = null, zE = null, wE.Z2xe(), wE
+     }
+ 
+     function nE(EE) {
+       if (void 0 !== wE) return wE;
+       void 0 !== EE && (Object.getPrototypeOf(EE) === Object.prototype ? ({
+         module: EE
+       } = EE) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
+       const mE = AE();
+       EE instanceof WebAssembly.Module || (EE = new WebAssembly.Module(EE));
+       return vE(new WebAssembly.Instance(EE, mE), EE)
+     }
+     async function VE(EE) {
+       if (void 0 !== wE) return wE;
+       void 0 !== EE && (Object.getPrototypeOf(EE) === Object.prototype ? ({
+         module_or_path: EE
+ ... (82 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L597-L598` → after: `L496-L497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L496-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/186.js#L496-L497) · [Before (L597-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/186.js#L597-L598)

```diff
-       const Ne = Object.values(ee.subscriptions).find((ee => ee.store === Pe && !(0, Me.h)(ee.status)));
-       return void 0 === Ne ? null : le(Pe, Ne.managementUrl)
+       if (!Number.isInteger(EE) || EE < 0 || EE > 4294967295) throw new Error(`${mE} ${EE} is not a whole number from 0 to 4294967295`);
+       return EE
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L602-L609` → after: `L508-L512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L508-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/186.js#L508-L512) · [Before (L602-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/186.js#L602-L609)

```diff
-       let {
-         store: Ne,
-         managementUrl: ye
-       } = ee;
-       if (!(0, Me.g)(Ne)) return null;
-       return {
-         store: Ne,
-         url: Ne === Pe || !(0, qe.e)(Pe) ? le(Ne, ye) : null
+       if (lm.has(EE)) throw new Error("The shader pack compiler crashed earlier on this page, so it can't run again until a reload");
+       try {
+         return mE()
+       } catch (XE) {
+         throw XE instanceof WebAssembly.RuntimeError && lm.add(EE), XE
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L612-L627` → after: `L515-L545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L515-L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/186.js#L515-L545) · [Before (L612-L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/186.js#L612-L627)

```diff
-     async function xe() {
-       try {
-         return function(ee) {
-           const Pe = new Map;
-           for (const {
-               store: Ne,
-               status: qe,
-               autoRenewStatus: ye,
-               managementUrl: Ye
-             }
-             of Object.values(ee.subscriptions)) !(0, Me.g)(Ne) || (0, Me.h)(qe) || "willNotRenew" === ye || Pe.has(Ne) || Pe.set(Ne, le(Ne, Ye));
-           return Array.from(Pe, (ee => {
-             let [Pe, Ne] = ee;
-             return {
-               store: Pe,
-               managementUrl: Ne
+ 
+     function Dm(EE) {
+       let mE = pm.get(EE);
+       if (!mE) {
+         let XE, uE;
+         mE = {
+           WG: (mE, XE) => Um(EE, (() => function(EE, mE, XE) {
+             const uE = EE.WG(mE.map((EE => EE.path)), mE.map((EE => EE.source)), ...um(XE), XE.aliases.map((EE => EE.name)), XE.aliases.map((EE => EE.texture)), XE.aliases.map((EE => EE.kind)));
+             let OE = !1;
+             try {
+               const EE = uE.validationModuleCodes,
+                 mE = Array.from(uE.validationModuleKeys, ((mE, XE) => ({
+                   key: (0, tE.i)(mE),
+                   code: EE[XE]
+                 }))),
+                 XE = {
+ ... (15 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L629-L632` → after: `L547-L577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L547-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/186.js#L547-L577) · [Before (L629-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/186.js#L629-L632)

```diff
-           }))
-         }(await (0, ye.m)((0, Ye.getBillingClient)().getCustomerInfo(), 5e3, "CustomerInfo got no answer in 5 s"))
-       } catch (ee) {
-         return console.error("Billing: loading CustomerInfo for the player's store subscriptions failed:", ee), null
+           }(EE, mE, XE))),
+           mapValidationMessage: (mE, XE) => {
+             const uE = Om.get(mE);
+             if (!uE) throw new Error("mapValidationMessage takes a validation module this compiler made");
+             return Em(JSON.parse(Um(EE, (() => uE.pack.mapValidationMessage(uE.index, XE.lineNum, XE.linePos, XE.message, XE.type)))))
+           },
+           xG: mE => Um(EE, (() => function(EE, mE) {
+             const XE = new Int32Array(mE.length),
+               uE = [];
+             return mE.forEach(((EE, mE) => {
+               XE[mE] = EE.variants ? EE.variants.length : -1;
+               for (const XE of EE.variants ?? []) uE.push((0, tE.h)(XE))
+             })), mm(EE.xG(mE.map((EE => EE.file)), Uint32Array.from(mE, (EE => Xm(EE.line, "Diagnostic line"))), mE.map((EE => EE.message)), XE, Uint8Array.from(uE)))
+           }(EE, mE))),
+           wG: mE => Um(EE, (() => EE.wG(...um(mE)))),
+           get SHADER_PACK_HEADER_VERSION() {
+ ... (15 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L636` → after: `L609-L612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L609-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/186.js#L609-L612) · [Before (L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/186.js#L636)

```diff
-   10070: (ee, Pe, Ne) => {
+   10107: (EE, mE, XE) => {
+     EE.exports = XE.p + "static/media/bloxd_wasm_shader_pack_bg.a55c90baf4ee547ae254.wasm"
+   },
+   10102: (EE, mE, XE) => {
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L638` → after: `L614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/186.js#L614) · [Before (L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/186.js#L638)

```diff
-       b: () => ye
+       d: () => lE
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L640-L651` → after: `L616-L644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L616-L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/186.js#L616-L644) · [Before (L640-L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/186.js#L640-L651)

```diff
-     var Me = Ne(4728),
-       qe = Ne(141);
- 
-     function ye(ee, Pe, Ne) {
-       const ye = (0, qe.e)(ee.entitlements, Pe);
-       return void 0 === ye || null === ye.expiresAt || (0, Me.f)(ye) <= Ne ? null : ye.willRenew && null === ye.billingIssueDetectedAt ? {
-         renews: !0,
-         at: Math.max(ye.expiresAt, Ne)
-       } : {
-         renews: !1,
-         at: (0, Me.f)(ye)
-       }
+     var uE = XE(3375);
+     const OE = {
+       bloxd_wasm: () => "8ab64c79998e3c98525adb952881b85b2701bfc7f5c347deadb1582a50be12e6",
+       bloxd_wasm_client: () => "d0e1a3f2deeb3e3a92ac65d732d60a44357b361b54f97432c34aebbb13d1e54d",
+       bloxd_wasm_workers: () => "ceb9bf04698174a2db7197ca1e70e01cc1a68e9102e02c9f0cb4182520883e5d",
+       bloxd_wasm_models: () => "aa8ab38b7c41ed6278286976c851973bc1dad638d226ce0974319dc3c300b7a8",
+       bloxd_wasm_webgpu: () => "c401bbddc6d462cc7836c0b54266651d5459a8040bfe3b375302019fd3e05464",
+       bloxd_wasm_webgl: () => "8c7563d3717fa670490405d516eb56be4598f88dfdbb5010e2e76fd7d64148c7",
+       bloxd_wasm_webgl1: () => "fdac81676394e1b2fbda5194c6ad97794481ea284e9aff2b7b923ca2e0376109",
+       bloxd_wasm_replay: () => "a4b908ffd7f1b175046743967b33057d83fc068f2c4a7ad69349ddb7ef11e98f",
+       bloxd_wasm_recorder: () => "ef589f967cfe224f0543b8baf22105b794c9e0c9010606369dc45268639e75bb",
+       bloxd_wasm_anim: () => "eff941fa1e173d5055e6175b186cbac286759246731d719628e38f7503a2439e",
+       bloxd_wasm_textures: () => "220e7859d45dad1ee377644a1525b9aad22de7d4e670d08194b2a9943ddefdfb",
+       bloxd_wasm_shader_pack: () => "1747e0f7ea1510751652815afa1f59d663b9db6d7fa521d1b0e14c9097b8dfee"
+     };
+     var pE = XE(7630);
+ ... (13 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L654` → after: `L647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/186.js#L647) · [Before (L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/186.js#L654)

```diff
-   10058: (ee, Pe, Ne) => {
+   10112: (EE, mE, XE) => {
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L656` → after: `L649-L652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L649-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/186.js#L649-L652) · [Before (L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/186.js#L656)

```diff
-       e: () => Se
+       c: () => QE,
+       d: () => SE,
+       h: () => hE,
+       i: () => HE
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L658-L682` → after: `L654-L671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L654-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/186.js#L654-L671) · [Before (L658-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/186.js#L658-L682)

```diff
-     var Me = Ne(64),
-       qe = Ne(4736),
-       ye = Ne(4728),
-       Ye = Ne(141),
-       te = Ne(2991),
-       le = Ne(1458),
-       se = Ne(2212),
-       Qe = Ne(846),
-       xe = Ne(1590),
-       Re = Ne(4169),
-       Le = Ne(2742),
-       me = Ne(4765),
-       he = Ne(4772),
-       ue = Ne(10064),
-       He = Ne(10070),
-       Xe = Ne(4720),
- ... (9 more removed lines; see GitHub link above)
+     var uE = XE(5755);
+     const OE = 8,
+       pE = 3,
+       lE = 1,
+       UE = 2,
+       DE = 4,
+       qE = 8,
+       CE = 16,
+       IE = 32,
+       cE = 64,
+       LE = 128,
+       ME = 256,
+       eE = 512,
+       AE = 1024,
+       PE = 2048,
+       oE = 16384,
+ ... (2 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L684-L687` → after: `L673-L677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L673-L677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/186.js#L673-L677) · [Before (L684-L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/186.js#L684-L687)

```diff
-     function Fe() {
-       (0, te.h)({
-         titleKey: "payments:logInToManageSubscription"
-       })
+     function yE(EE) {
+       if (!EE) return 0;
+       const mE = TE.indexOf(EE);
+       if (mE <= 0) throw new Error(`"${EE}" is not a shader pack hook function`);
+       return mE
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L690-L738` → after: `L680-L685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L680-L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/186.js#L680-L685) · [Before (L690-L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/186.js#L690-L738)

```diff
-     function Se(ee, Pe) {
-       var Ne;
-       const {
-         userContext: te
-       } = (0, le.d)(), Se = (0, Le.usePurchasesAllowed)(), Ze = Pe && Se, je = null !== (Ne = null === ee || void 0 === ee ? void 0 : ee.placementId) && void 0 !== Ne ? Ne : null, [Ke, ze] = (0, Me.useState)(null), [We, ke] = (0, Me.useState)(!1), [De, Je] = (0, Me.useState)(!1), … [truncated]
-       (0, Me.useEffect)((() => {
-         if (!Ze) return;
-         let ee = !1;
-         const Pe = () => {
-           Promise.all([(0, de.getBillingClient)().getSubscriptions(), null === je ? [] : (0, Xe.k)(je)]).then((Pe => {
-             let [Ne, Me] = Pe;
-             ee || (ze({
-               for: te,
-               answer: Ne,
-               packages: Me
-             }), ke(!1))
- ... (33 more removed lines; see GitHub link above)
+     function bE(EE) {
+       if (0 === EE) return null;
+       const mE = TE[EE];
+       if (void 0 === mE) throw new Error(`${EE} is not a shader pack hook function id`);
+       return mE
+     }
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L740-L741` → after: `L687-L691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L687-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/186.js#L687-L691) · [Before (L740-L741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/186.js#L740-L741)

```diff
-       function Ee() {
-         return !(0, Le.sessionActsForAccount)(te) && (Fe(), !0)
+     function HE(EE) {
+       const mE = uE.b.length;
+       return {
+         strict: EE >= mE,
+         program: uE.b[EE % mE]
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L744-L757` → after: `L695-L720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L695-L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/186.js#L695-L720) · [Before (L744-L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/186.js#L744-L757)

```diff
-       function Te(ee) {
-         ee instanceof qe.b && "loginRequired" === ee.code ? Fe() : pe(function(ee) {
-           if (!(ee instanceof qe.b)) return console.error("Billing: changing a subscription failed:", ee), "store:subscriptionChangeFailed";
-           switch (ee.code) {
-             case "storeUnavailable":
-               return console.warn("Billing: the store didn't take a subscription change:", ee), "store:subscriptionStoreUnavailable";
-             case "subscriptionActionUnavailable":
-               return console.warn("Billing: a subscription action billing no longer offers:", ee), "store:subscriptionActionUnavailable";
-             default: {
-               const Pe = (0, me.q)(ee);
-               return null === Pe && console.error("Billing: changing a subscription failed:", ee), null !== Pe && void 0 !== Pe ? Pe : "store:subscriptionChangeFailed"
-             }
-           }
-         }(ee))
+     function hE(EE) {
+       return Number(EE.strict) * uE.b.length + uE.b.indexOf(EE.program)
+     }
+ 
+     function jE(EE) {
+       return "" === EE ? [] : EE.split(" ")
+     }
+ 
+     function zE(EE) {
+       if (null === EE) return 0;
+       if (EE === uE.e) return ME;
+       if (EE === uE.d) return eE;
+       throw new Error(`"${EE}" is not what bloxdSky calls`)
+     }
+ 
+     function QE(EE) {
+ ... (10 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L759-L810` → after: `L722-L725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L722-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/186.js#L722-L725) · [Before (L759-L810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/186.js#L759-L810)

```diff
-       const oe = Ze && null !== ee && We;
-       return {
-         subscription: we,
-         loaded: Ue,
-         loading: Ze && null !== ee && !Ue && !oe,
-         loadFailed: oe,
-         busy: De,
-         errorKey: ve,
-         change: async function(ee, Pe) {
-           if (null === we || De || Ee()) return !1;
-           if (void 0 !== Pe && !await Pe()) return !1;
-           Je(!0), pe(null);
-           try {
-             const Pe = await
-             function(ee, Pe) {
-               const Ne = (0, de.getBillingClient)();
- ... (36 more removed lines; see GitHub link above)
+       if (EE.some((EE => void 0 !== EE.retryModuleCode))) {
+         const XE = Array(OE).fill("");
+         for (const mE of EE) XE[hE(mE.key)] = mE.retryModuleCode ?? "";
+         mE.moduleCodes.push(...XE)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/187.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/187.js` (17 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623)

#### 1. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/187.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/187.js#L2)

```diff
- export const ids = [187];
+ export const ids = [187, 274];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/187.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/187.js#L4)

```diff
-   38367: (ee, Pe, Ne) => {
+   38517: (EE, mE, XE) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L6` → after: `L6-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/187.js#L6-L10) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/187.js#L6)

```diff
-       prefetchStoreOffers: () => Ye
+       CAPPED_COUNTS_VISIT_CAP: () => pE,
+       reportCappedWasmFailure: () => DE,
+       reportUncappedWasmFailure: () => UE,
+       reportWasmCrash: () => OE,
+       reportWasmFailure: () => lE
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L8-L10` → after: `L12-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L12-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/187.js#L12-L44) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/187.js#L8-L10)

```diff
-     var Me = Ne(23),
-       qe = Ne(4720),
-       ye = Ne(10087);
+     var uE = XE(2433);
+ 
+     function OE(EE) {
+       (0, uE.reportClientError)("wasm_load", EE.message, EE.code)
+     }
+     const pE = uE.MAX_ERRORS_PER_VISIT - 4;
+ 
+     function lE(EE, mE, XE, OE) {
+       (0, uE.reportClientError)(EE, mE, XE, !1, uE.MAX_ERRORS_PER_VISIT, {
+         context: OE
+       })
+     }
+ 
+     function UE(EE, mE, XE, OE) {
+       (0, uE.reportClientError)(EE, mE, XE, !1, 1 / 0, {
+         context: OE
+ ... (17 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L13-L31` → after: `L47-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L47-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/187.js#L47-L82) · [Before (L13-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/187.js#L13-L31)

```diff
-       let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "landingPage" === Me.d.get("gameState");
-       (0, qe.m)(), ee && (0, ye.d)()
-     }
-   },
-   10087: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       d: () => me,
-       f: () => He,
-       i: () => ue
-     });
-     var Me = Ne(64),
-       qe = Ne(2775),
-       ye = Ne(2742),
-       Ye = Ne(10040),
-       te = Ne(10047),
-       le = Ne(4720),
- ... (3 more removed lines; see GitHub link above)
+       return lE()('(()=>{var EE={d:(mE,XE)=>{for(var uE in XE)EE.o(XE,uE)&&!EE.o(mE,uE)&&Object.defineProperty(mE,uE,{enumerable:!0,get:XE[uE]})},o:(EE,mE)=>Object.prototype.hasOwnProperty.call(EE,mE),r:EE=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(E … [truncated]
+     }
+     var DE = XE(3375),
+       qE = XE(41100),
+       CE = XE(10102);
+     let IE = null;
+ 
+     function cE() {
+       return IE ??= (async () => (0, qE.e)((() => (0, DE.B)(new URL(new URL(new XE.U(XE(41102)).href, globalThis.location?.href).href), (0, CE.d)("bloxd_wasm_textures", "optional")))))().catch((EE => {
+         throw function(EE, mE) {
+           return new Error(`${EE}: ${mE instanceof Error?`${mE.name}: ${mE.message}`:String(mE)}`, {
+             cause: mE
+           })
+         }((0, DE.J)(EE), EE)
+       })), IE
+     }
+ ... (20 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L34-L56` → after: `L85-L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L85-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/187.js#L85-L290) · [Before (L34-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/187.js#L34-L56)

```diff
-       var Ne;
-       const Me = null !== (Ne = ee.settledGames) && void 0 !== Ne ? Ne : null;
-       if (null === Me) return null;
-       if (!Pe) return ee.gamesOnly ??= {
-         games: Me,
-         plans: []
-       }, ee.gamesOnly;
-       const qe = ee.settledPlans;
-       return void 0 === qe ? null : (ee.withPlans ??= {
-         games: Me,
-         plans: qe
-       }, ee.withPlans)
-     }
-     const Le = new class {
-       constructor(ee, Pe) {
-         let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
- ... (7 more removed lines; see GitHub link above)
+       return async function(EE, mE) {
+         const XE = Object.keys(EE),
+           uE = [],
+           OE = new Map,
+           pE = new Uint32Array(XE.length);
+         for (const [lE, UE] of XE.entries()) {
+           const {
+             url: mE
+           } = EE[UE];
+           OE.has(mE) || (OE.set(mE, uE.length), uE.push(mE)), pE[lE] = OE.get(mE)
+         }
+         return {
+           sources: await mE(uE),
+           names: XE.join("\0"),
+           sourceOfName: pE
+         }
+ ... (190 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L58-L67` → after: `L292-L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L292-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/187.js#L292-L306) · [Before (L58-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/187.js#L58-L67)

```diff
-         const Ne = null !== (Pe = this.fresh()) && void 0 !== Pe ? Pe : this.start();
-         return ee && (Ne.plans ??= this.fetchPlans().then((ee => (Ne.settledPlans = ee, ee)))), await Promise.all([Ne.games, ee ? Ne.plans : null]), Re(Ne, ee)
-       }
-       fresh() {
-         return null !== this.current && this.now() < this.current.staleAt ? this.current : null
-       }
-       start() {
-         const ee = {
-           staleAt: this.now() + xe.e,
-           games: this.fetchGames().then((Pe => {
+         this.worker.terminate(), null === (EE = this.abandonStep) || void 0 === EE || EE.call(this)
+       }
+       request(EE, mE, XE) {
+         return new Promise(((uE, OE) => {
+           if (void 0 !== this.failure) return void OE(this.failure);
+           let pE = AE.n.None,
+             lE = 0,
+             UE = null;
+           const DE = () => {
+             var EE;
+             null === (EE = UE) || void 0 === EE || EE.stop(), this.abandonStep = null, this.worker.onmessage = null, this.worker.onerror = null, this.worker.onmessageerror = null
+           };
+           this.abandonStep = () => {
+             DE(), OE(new Error("the texture worker was terminated"))
+           }, this.worker.onmessage = mE => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L69` → after: `L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/187.js#L308) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/187.js#L69)

```diff
-               games: Ne
+               data: qE
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L71-L88` → after: `L310-L336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L310-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/187.js#L310-L336) · [Before (L71-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/187.js#L71-L88)

```diff
-             return ee.settledGames = Ne, Ne
-           }), (Pe => (console.error("MemberCores: loading the games to spend MemberCores in failed:", Pe), ee.settledGames = null, ee.staleAt = this.now() + 6e4, null)))
-         };
-         return this.current = ee, ee
-       }
-     }((async () => await se.c.makeSocialApiRequest("/social/membercore-games", await Qe.userContextManager.getCurrentUserContext(), {}, {
-       retries: 1,
-       minTimeout: 3e3
-     })), (async () => (0, te.g)(await (0, le.k)(qe.x))));
- 
-     function me() {
-       if (!(0, ye.memberCorePlansSold)()) return;
-       Le.load(!0);
-       const {
-         data: ee,
-         failed: Pe
- ... (2 more removed lines; see GitHub link above)
+             var CE;
+             if ("progress" === qE.type) return pE = qE.stage, lE = qE.wasmBytes, void(null === (CE = UE) || void 0 === CE || CE.restart(pE === AE.n.Generating ? AE.d : AE.g));
+             "sheet" === qE.type && XE ? XE(qE.sheet, qE.pixels) : (DE(), "failed" === qE.type ? OE(qE.moduleLoad ? new AE.m(AE.j.Load, qE.reason) : function(EE, mE) {
+               let {
+                 reason: XE,
+                 stack: uE
+               } = EE;
+               const OE = new Error(jE(XE, mE));
+               void 0 !== uE && (OE.stack = uE);
+               return OE
+             }(qE, lE)) : qE.type !== EE.type ? OE(new Error(`the texture worker answered ${qE.type} to ${EE.type}`)) : uE(qE))
+           }, this.worker.onerror = EE => {
+             DE(), OE(HE(EE))
+           }, this.worker.onmessageerror = () => {
+             DE(), OE(new Error("the texture worker's answer couldn't be read"))
+           };
+ ... (11 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L92-L122` → after: `L340-L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L340-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/187.js#L340-L343) · [Before (L92-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/187.js#L92-L122)

```diff
-       const [Ne, qe] = (0, Me.useState)((() => ee ? Le.peek(Pe) : null));
-       return (0, Me.useEffect)((() => {
-         if (!ee) return;
-         let Ne = !1;
-         return Le.load(Pe).then((ee => {
-           Ne || qe(ee)
-         })), () => {
-           Ne = !0
-         }
-       }), [ee, Pe]), ee ? Ne : null
-     }
- 
-     function ue() {
-       let ee = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
-       const Pe = (0, ye.useMemberCorePlansSold)(),
-         Ne = he(ee && Pe, !0);
- ... (15 more removed lines; see GitHub link above)
+       return mE > 0 ? `${EE}, its module's memory ${Math.round(mE/2**20)} MiB` : EE
+     }
+   },
+   41090: (EE, mE, XE) => {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L128-L182` → after: `L349-L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L349-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/187.js#L349-L356) · [Before (L128-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/187.js#L128-L182)

```diff
-     var Me = Ne(64),
-       qe = Ne(4628),
-       ye = Ne(2006),
-       Ye = Ne(2212),
-       te = Ne(1458),
-       le = Ne(1464);
-     class se extends qe.c {
-       constructor() {
-         super("MemberCore delegations", ((ee, Pe) => ye.c.makeSocialApiRequest("/social/membercores/mine", ee, {}, {
-           retries: Pe ? 0 : 1,
-           minTimeout: 3e3
-         })))
-       }
-       refetchWhileShown() {
-         return this.watchAccount(), this.refreshOnPush(Ye.d, "memberships")
-       }
- ... (39 more removed lines; see GitHub link above)
+     const uE = 1024,
+       OE = 1024 * uE;
+ 
+     function pE(EE) {
+       return (EE / OE).toFixed(1)
+     }
+   },
+   41095: (EE, mE, XE) => {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L187-L188` → after: `L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/187.js#L360) · [Before (L187-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/187.js#L187-L188)

```diff
-       h: () => Ye,
-       i: () => qe
+       k: () => qE
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L190` → after: `L362-L455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L362-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/187.js#L362-L455) · [Before (L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/187.js#L190)

```diff
-     var Me = Ne(2775);
+     var uE = XE(8);
+     const OE = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;
+ 
+     function pE(EE) {
+       if (EE instanceof WebAssembly.RuntimeError) return !0;
+       const mE = EE instanceof Error ? EE.stack : void 0;
+       return "string" === typeof mE && OE.test(mE)
+     }
+     const lE = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;
+ 
+     function UE(EE) {
+       var mE;
+       let XE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
+       if (!(EE instanceof Error) || !lE.test(EE.message)) return {};
+       if (!("detached" in XE)) return {
+         arrayBufferDetached: "absent"
+ ... (78 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L193-L205` → after: `L458-L510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L458-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/187.js#L458-L510) · [Before (L193-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/187.js#L193-L205)

```diff
-       var Ne;
-       return null !== (Ne = ee.find((ee => ee.cores >= Pe))) && void 0 !== Ne ? Ne : null
-     }
- 
-     function ye(ee) {
-       return ee.flatMap((ee => {
-         const Pe = (0, Me.t)(ee.productId);
-         return null === Pe ? (console.warn(`Billing: the MemberCores placement sells ${ee.productId}, which is no MemberCore plan`), []) : [{
-           cores: Pe,
-           pkg: ee
-         }]
-       })).sort(((ee, Pe) => ee.cores - Pe.cores))
-     }
+       return (0, uE.i)(((XE, OE) => {
+         const pE = () => {
+           let EE;
+           try {
+             EE = mE()
+           } catch (pE) {
+             return void OE(pE)
+           }(0, uE.p)(EE, XE, OE)
+         };
+         (0, uE.p)(EE, pE, pE)
+       }))
+     }
+ 
+     function DE(EE) {
+       if (null === OE) return EE();
+       const mE = UE(OE.core, EE);
+ ... (37 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L207-L208` → after: `L512-L523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L512-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/187.js#L512-L523) · [Before (L207-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/187.js#L207-L208)

```diff
-       entitlementId: Me.p,
-       placementId: Me.x
+       bloxd_wasm: () => "8ab64c79998e3c98525adb952881b85b2701bfc7f5c347deadb1582a50be12e6",
+       bloxd_wasm_client: () => "d0e1a3f2deeb3e3a92ac65d732d60a44357b361b54f97432c34aebbb13d1e54d",
+       bloxd_wasm_workers: () => "ceb9bf04698174a2db7197ca1e70e01cc1a68e9102e02c9f0cb4182520883e5d",
+       bloxd_wasm_models: () => "aa8ab38b7c41ed6278286976c851973bc1dad638d226ce0974319dc3c300b7a8",
+       bloxd_wasm_webgpu: () => "c401bbddc6d462cc7836c0b54266651d5459a8040bfe3b375302019fd3e05464",
+       bloxd_wasm_webgl: () => "8c7563d3717fa670490405d516eb56be4598f88dfdbb5010e2e76fd7d64148c7",
+       bloxd_wasm_webgl1: () => "fdac81676394e1b2fbda5194c6ad97794481ea284e9aff2b7b923ca2e0376109",
+       bloxd_wasm_replay: () => "a4b908ffd7f1b175046743967b33057d83fc068f2c4a7ad69349ddb7ef11e98f",
+       bloxd_wasm_recorder: () => "ef589f967cfe224f0543b8baf22105b794c9e0c9010606369dc45268639e75bb",
+       bloxd_wasm_anim: () => "eff941fa1e173d5055e6175b186cbac286759246731d719628e38f7503a2439e",
+       bloxd_wasm_textures: () => "220e7859d45dad1ee377644a1525b9aad22de7d4e670d08194b2a9943ddefdfb",
+       bloxd_wasm_shader_pack: () => "1747e0f7ea1510751652815afa1f59d663b9db6d7fa521d1b0e14c9097b8dfee"
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L210-L216` → after: `L525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/187.js#L525) · [Before (L210-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/187.js#L210-L216)

```diff
- 
-     function te(ee) {
-       return ee.flatMap((ee => {
-         const Pe = (0, Me.t)(ee);
-         return null === Pe ? (console.warn(`Billing: a MemberCore subscription can change to ${ee}, which is no MemberCore plan`), []) : [Pe]
-       }))
-     }
+     var pE = XE(7630);
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L219` → after: `L528-L538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L528-L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/187.js#L528-L538) · [Before (L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/187.js#L219)

```diff
-       return ee.filter((ee => Pe.includes(ee.cores)))
+       const XE = Object.prototype.hasOwnProperty.call(OE, EE) ? OE[EE]() : void 0;
+       if (void 0 !== XE) return {
+         sha256: XE,
+         onMismatch: () => {
+           (0, pE.m)(EE, mE)
+         },
+         onReloaded: () => {
+           (0, pE.m)(EE, "reload")
+         }
+       };
+       throw new uE.i(`${EE} has no release digest, so this build refuses it`)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/188.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/188.js` (16 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/188.js` (Changed code · before: `L4-L7` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912d) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/188.js#L4-L7) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/188.js#L4-L7)

```diff
-   43600: (ee, Pe, Ne) => {
-     Ne.r(Pe), Ne.d(Pe, {
-       FriendsFeedList: () => ne,
-       default: () => pe
+   43639: (EE, mE, XE) => {
+     XE.d(mE, {
+       c: () => UE,
+       g: () => DE
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/188.js` (Changed code · before: `L9-L30` → after: `L9-L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912dR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912d) · [After (L9-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/188.js#L9-L299) · [Before (L9-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/188.js#L9-L30)

```diff
-     var Me = Ne(64),
-       qe = Ne(1373),
-       ye = Ne.n(qe),
-       Ye = Ne(459),
-       te = Ne(783),
-       le = Ne(4464),
-       se = Ne(2066),
-       Qe = Ne(1535),
-       xe = Ne(5113),
-       Re = Ne(1623),
-       Le = Ne(4205),
-       me = Ne(3005),
-       he = Ne(2028),
-       ue = Ne(1874),
-       He = Ne(1449),
-       Xe = Ne(10115),
- ... (6 more removed lines; see GitHub link above)
+     var uE = XE(41100),
+       OE = XE(43647),
+       pE = XE(5969),
+       lE = XE(3109);
+ 
+     function UE() {
+       (0, lE.g)() && (0, uE.l)()
+     }
+ 
+     function DE() {
+       (0, pE.g)() && (0, OE.l)()
+     }
+   },
+   43664: (EE, mE, XE) => {
+     XE.d(mE, {
+       b: () => qE,
+ ... (275 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/188.js` (Changed code · before: `L33-L305` → after: `L302-L376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912dR302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912d) · [After (L302-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/188.js#L302-L376) · [Before (L33-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/188.js#L33-L305)

```diff
-       return "achievements" === ee.ffKind && Pe ? ee.ffKeys.filter((ee => null !== Pe.getFriendsFeedAchievementTitle(ee))) : []
-     }
- 
-     function ze(ee) {
-       let {
-         entry: Pe,
-         achievements: Ne,
-         listed: Me
-       } = ee;
-       const qe = Me ? void 0 : Ke(Pe, Ne)[0],
-         ye = void 0 !== qe && !0 === (null === Ne || void 0 === Ne ? void 0 : Ne.hasFriendsFeedAchievementIcon(qe)) ? qe : void 0;
-       if (void 0 !== ye && Ne) return (0, Fe.jsx)("span", {
-         className: "PlayerProfileFriendsFeedRowKind PlayerProfileFriendsFeedRowAchievement",
-         children: (0, Fe.jsx)(Ne.FriendsFeedAchievementIcon, {
-           achievementKey: ye
-         })
- ... (257 more removed lines; see GitHub link above)
+       return (0, uE.i)(((XE, OE) => {
+         const pE = () => {
+           let EE;
+           try {
+             EE = mE()
+           } catch (pE) {
+             return void OE(pE)
+           }(0, uE.p)(EE, XE, OE)
+         };
+         (0, uE.p)(EE, pE, pE)
+       }))
+     }
+ 
+     function DE(EE) {
+       if (null === OE) return EE();
+       const mE = UE(OE.core, EE);
+ ... (59 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/188.js` (Changed code · before: `L307-L336` → after: `L378-L382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912dR378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912d) · [After (L378-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/188.js#L378-L382) · [Before (L307-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/188.js#L307-L336)

```diff
-         formatMinutes: xe.d
-       })), [te.code, le]), he = Pe.viewerName.toLowerCase(), ue = (0, Xe.j)(Ne), Ve = (0, Qe.s)(te.code, "friendsFeed:today"), Se = (0, He.q)();
-       return (0, Fe.jsx)(Re.e, {
-         level: 2,
-         surface: "panel",
-         className: ye()("PlayerProfileFriendsFeedList", {
-           PlayerProfileFriendsFeedListPortrait: Se
-         }),
-         children: ue.map((ee => (0, Fe.jsxs)("div", {
-           className: "PlayerProfileFriendsFeedDay",
-           children: [(0, Fe.jsx)("div", {
-             className: "PlayerProfileFriendsFeedDayLabel SmallTextLight",
-             children: (0, Xe.f)(Ye, Ve, ee.dayStart, Le)
-           }), (0, Fe.jsx)("ul", {
-             className: "PlayerProfileFriendsFeedRows",
-             children: ee.entries.map(((ee, Ne) => {
- ... (14 more removed lines; see GitHub link above)
+         onReloaded: () => {
+           (0, pE.m)(EE, "reload")
+         }
+       };
+       throw new uE.i(`${EE} has no release digest, so this build refuses it`)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/188.js` (Changed code · before: `L339` → after: `L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912dR385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912d) · [After (L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/188.js#L385) · [Before (L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/188.js#L339)

```diff
-   10115: (ee, Pe, Ne) => {
+   43652: (EE, mE, XE) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/188.js` (Changed code · before: `L343` → after: `L389-L530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912dR389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912d) · [After (L389-L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/188.js#L389-L530) · [Before (L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/188.js#L343)

```diff
-       h: () => Ye,
+       g: () => qE,
+       k: () => DE
+     });
+     var uE = XE(3381),
+       OE = XE(3375),
+       pE = XE(43655);
+     const lE = new Map;
+     let UE = null;
+ 
+     function DE(EE) {
+       const mE = EE.url();
+       lE.set(mE.href, {
+         url: mE,
+         replace: !0 === lE.get(mE.href)?.replace
+       })
+     }
+ ... (126 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/188.js` (Changed code · before: `L345-L346` → after: `L532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912dR532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912d) · [After (L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/188.js#L532) · [Before (L345-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/188.js#L345-L346)

```diff
-       k: () => Re,
-       m: () => le
+       l: () => fE
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/188.js` (Changed code · before: `L348-L371` → after: `L534-L659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912dR534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912d) · [After (L534-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/188.js#L534-L659) · [Before (L348-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/188.js#L348-L371)

```diff
-     var Me = Ne(10120),
-       qe = Ne(459);
-     const ye = {
-       published: "hammer",
-       achievements: "trophy",
-       played: "gamepad",
-       streakMilestone: "fire",
-       streakLost: "heart-crack"
-     };
- 
-     function Ye(ee, Pe, Ne, Me) {
-       switch (Pe.ffKind) {
-         case "published": {
-           const ee = Me.customGamePath({
-             schematicId: Pe.ffSchematicId,
-             urlId: Pe.ffGameUrlId,
- ... (8 more removed lines; see GitHub link above)
+     var uE = XE(3381),
+       OE = XE(3375),
+       pE = XE(3387),
+       lE = XE(43652),
+       UE = XE(43655),
+       DE = XE(7630);
+     const qE = Reflect.apply,
+       CE = "undefined" === typeof Worker ? void 0 : Worker,
+       IE = CE?.prototype.postMessage,
+       cE = CE?.prototype.terminate,
+       LE = "undefined" === typeof EventTarget ? void 0 : EventTarget.prototype.addEventListener,
+       ME = "undefined" === typeof MessageEvent ? void 0 : Object.getOwnPropertyDescriptor(MessageEvent.prototype, "data")?.get,
+       eE = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(Uint8Array.prototype), "buffer").get,
+       AE = function() {
+         try {
+           return (0, DE.d)(CE, "Worker", !0) && (0, DE.d)(IE, "postMessage") && (0, DE.d)(cE, "terminate") && (0, DE.d)(eE, "buffer") && void 0 !== LE && void 0 !== ME
+ ... (110 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/188.js` (Changed code · before: `L374-L391` → after: `L662-L699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912dR662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912d) · [After (L662-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/188.js#L662-L699) · [Before (L374-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/188.js#L374-L391)

```diff
-         }
-         case "achievements": {
-           const ee = Pe.ffKeys.map(Me.achievementTitle).find((ee => null !== ee));
-           if (ee) {
-             const Ne = Pe.ffCount - 1;
-             return Ne > 0 ? {
-               key: "friendsFeed:achievementAndMore",
-               values: {
-                 achievement: ee,
-                 count: Ne
-               },
-               game: null
-             } : {
-               key: "friendsFeed:achievement",
-               values: {
-                 achievement: ee
- ... (2 more removed lines; see GitHub link above)
+         }, {
+           __proto__: null
+         });
+         return EE
+       }(),
+       QE = function() {
+         try {
+           return "undefined" !== typeof WebAssembly && "function" === typeof WebAssembly.compileStreaming && void 0 !== zE && (0, DE.d)(hE, "Response", !0) && (0, DE.d)(jE, "ReadableStream", !0) && (0, DE.d)(zE.enqueue, "enqueue") && (0, DE.d)(zE.close, "close") && (0, DE.d)(zE.e … [truncated]
+         } catch {
+           return !1
+         }
+       }();
+     async function SE(EE, mE, XE, lE, UE, DE, qE) {
+       const CE = new HE(mE),
+         {
+           controller: IE,
+ ... (22 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/188.js` (Changed code · before: `L394-L403` → after: `L704-L764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912dR704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912d) · [After (L704-L764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/188.js#L704-L764) · [Before (L394-L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/188.js#L394-L403)

```diff
-           return 1 === Pe.ffCount ? {
-             key: "friendsFeed:achievementsOne",
-             values: {},
-             game: null
-           } : {
-             key: "friendsFeed:achievementsMany",
-             values: {
-               count: Pe.ffCount
-             },
-             game: null
+         }(EE),
+         {
+           enqueue: LE,
+           close: ME,
+           error: eE
+         } = zE,
+         AE = EE => {
+           try {
+             bE(eE, IE, [EE])
+           } catch {}
+         };
+       let PE = 0;
+       const oE = (XE, uE) => {
+         if (PE + uE > mE) throw new Error(`${EE} decoded past its module's ${mE} bytes`);
+         bE(OE.Y, new OE.m(CE), [new OE.m(XE), PE]);
+         try {
+ ... (45 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/188.js` (Changed code · before: `L405-L407` → after: `L766-L774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912dR766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912d) · [After (L766-L774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/188.js#L766-L774) · [Before (L405-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/188.js#L405-L407)

```diff
-         }
-         case "played": {
-           const Ne = Pe.ffPlayed;
+         }(EE, DE);
+         if (!qE) throw new Error(`Fetching ${EE} failed: HTTP ${CE}`);
+         lE();
+         const cE = bE(OE.N, IE, []);
+         yE = cE;
+         const LE = () => {
+           iE(cE)
+         };
+         for ((0, pE.p)(JE.decoded, LE, LE);;) {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/188.js` (Changed code · before: `L409-L412` → after: `L776-L858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912dR776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912d) · [After (L776-L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/188.js#L776-L858) · [Before (L409-L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/188.js#L409-L412)

```diff
-           var qe;
-           if ("ffGame" in Ne) ye = null !== (qe = Me.bloxdGame(Ne.ffGame)) && void 0 !== qe ? qe : {
-             name: ee("friendsFeed:aGame"),
-             path: null
+           try {
+             mE = await bE(OE.T, cE, [])
+           } catch (RE) {
+             throw new Error(`Downloading ${EE} failed: ${(0,uE.f)(RE)}`)
+           }
+           if (mE.done) break;
+           lE(), JE.push(mE.value)
+         }
+         if (SE = !0, JE.end(), await JE.decoded, UE(), PE !== mE) throw new Error(`${EE} ended before its module did`)
+       } catch (RE) {
+         throw AE(RE), QE(RE), RE
+       }
+       JE.terminate();
+       try {
+         bE(ME, IE, [])
+       } catch {}
+ ... (67 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/188.js` (Changed code · before: `L414-L434` → after: `L860-L876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912dR860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912d) · [After (L860-L876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/188.js#L860-L876) · [Before (L414-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/188.js#L414-L434)

```diff
-           else ye = null === Ne.ffGameName || null === Ne.ffSchematicId ? {
-             name: ee("friendsFeed:aWorld"),
-             path: null
-           } : {
-             name: Ne.ffGameName,
-             path: Me.customGamePath({
-               schematicId: Ne.ffSchematicId,
-               urlId: Ne.ffGameUrlId,
-               name: Ne.ffGameName
-             })
-           };
-           return null === Pe.ffMinutes ? {
-             key: "friendsFeed:played",
-             values: {},
-             game: ye
-           } : {
- ... (5 more removed lines; see GitHub link above)
+           try {
+             return FE(await wE(EE, UE, {
+               ...OE,
+               reloadOnMismatch: !1
+             }), "warm")
+           } catch (DE) {
+             const UE = await GE(EE, mE, XE, null);
+             if (null === UE) {
+               if (!pE) throw DE;
+               console.warn(`${(0,uE.f)(DE)}: downloading it again past the HTTP cache`);
+               const mE = await wE(EE, XE, {
+                 ...OE,
+                 reload: !0
+               });
+               return XE?.onReloaded?.(), FE(mE, "warm-reloaded")
+             }
+ ... (1 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/188.js` (Changed code · before: `L436-L451` → after: `L878-L896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912dR878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912d) · [After (L878-L896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/188.js#L878-L896) · [Before (L436-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/188.js#L436-L451)

```diff
-         }
-         case "streakMilestone":
-           return {
-             key: "friendsFeed:streakMilestone", values: {
-               count: Pe.ffDays
-             }, game: null
-           };
-         case "streakLost":
-           return {
-             key: Ne ? "friendsFeed:streakLostYou" : "friendsFeed:streakLost", values: {
-               count: Pe.ffDays
-             }, game: null
-           }
-       }
-     }
-     const te = "\0";
+         }(EE, DE, mE, XE);
+         CE = await GE(EE, DE, mE, qE)
+       } finally {
+         qE?.stop()
+       }
+       return null !== CE ? ((0, lE.k)(EE), FE(CE, "cold-worker")) : FE(await wE(EE, mE, XE), "cold-wasm")
+     }
+     async function xE(EE) {
+       const mE = EE.url(),
+         XE = void 0 !== gE(EE.name);
+       XE && (0, UE.b)(mE) || await (0, OE.F)((XE ? NE(EE) : null) ?? mE, {
+         priority: "low",
+         keep: !1
+       })
+     }
+ 
+ ... (3 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/188.js` (Changed code · before: `L454-L541` → after: `L899-L915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912dR899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912d) · [After (L899-L915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/188.js#L899-L915) · [Before (L454-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/188.js#L454-L541)

```diff
-       return ee(Pe.key, {
-         ...Pe.values,
-         player: `${te}player${te}`,
-         game: `${te}game${te}`,
-         more: `${te}more${te}`
-       }).split(te).map(((ee, Pe) => Pe % 2 === 1 ? {
-         ffSlot: ee
-       } : {
-         ffText: ee
-       })).filter((ee => !("ffText" in ee) || "" !== ee.ffText))
-     }
- 
-     function se(ee) {
-       const Pe = new Date(ee);
-       return Pe.setHours(0, 0, 0, 0), Pe.getTime()
-     }
- ... (72 more removed lines; see GitHub link above)
+       return {
+         __proto__: null,
+         module: EE,
+         path: mE
+       }
+     }
+ 
+     function wE(EE, mE, XE) {
+       return void 0 === gE(EE.name) ? (0, OE.B)(EE.url(), mE, XE) : (0, OE.B)(EE.url(), mE, {
+         ...XE,
+         hideThen: !0,
+         onDownloaded: () => {
+           (0, UE.g)(EE.url()), XE.onDownloaded?.()
+         }
+       })
+     }
+ ... (1 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/188.js` (Changed code · before: `L543-L549` → after: `L917-L922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912dR917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912d) · [After (L917-L922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/188.js#L917-L922) · [Before (L543-L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/188.js#L543-L549)

```diff
-       if (Ne >= qe) return ee("friendsFeed:today");
-       const ye = new Date(qe);
-       return ye.setDate(ye.getDate() - 1), Ne >= ye.getTime() ? ee("friendsFeed:yesterday") : new Date(Ne).toLocaleDateString(Pe, {
-         weekday: "short",
-         month: "short",
-         day: "numeric"
-       })
+       if (null === lE) return null;
+       try {
+         return await (0, OE.ab)(lE, ((EE, uE, OE) => SE(lE, mE, EE, uE, OE, XE, pE)))
+       } catch (UE) {
+         return console.warn(`${(0,uE.f)(UE)}: loading ${EE.url().href} instead`), null
+       }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/189.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/189.js` (31 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3)

#### 1. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/189.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/189.js#L2)

```diff
- export const ids = [189, 190];
+ export const ids = [189];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/189.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/189.js#L4)

```diff
-   10150: (ee, Pe, Ne) => {
+   38522: (EE, mE, XE) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/189.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/189.js#L6)

```diff
-       d: () => qe
+       b: () => lE,
+       c: () => pE
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L8` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/189.js#L9-L10) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/189.js#L8)

```diff
-     var Me = Ne(1411);
+     var uE = XE(981),
+       OE = XE(38527);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L10-L24` → after: `L12-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L12-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/189.js#L12-L19) · [Before (L10-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/189.js#L10-L24)

```diff
-     function qe(ee) {
-       let {
-         href: Pe,
-         children: Ne
-       } = ee;
-       return (0, Me.jsxs)("a", {
-         className: "WorldCodeAiExternalLink",
-         href: Pe,
-         target: "_blank",
-         rel: "noreferrer noopener",
-         children: [Ne, " ", (0, Me.jsx)("span", {
-           "aria-hidden": "true",
-           children: "\u2197"
-         })]
-       })
+     function pE() {
+       var EE;
+       return null !== (EE = (0, uE.z)()) && void 0 !== EE ? EE : "unknown"
+     }
+ 
+     function lE(EE, mE, XE, uE, pE) {
+       const lE = null === mE ? "untimed" : `${Math.round(mE)} ms`;
+       return `frames stalled, ${XE}, gpu ${(0,OE.d)(pE)}, blocking ${lE}, drawn ${Math.round(EE)} ms apart, timers ${uE.timers}, timer gap ${Math.round(uE.longestGapMs)} ms`
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L27` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/189.js#L22) · [Before (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/189.js#L27)

```diff
-   10145: (ee, Pe, Ne) => {
+   12858: (EE, mE, XE) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L29-L31` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/189.js#L24) · [Before (L29-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/189.js#L29-L31)

```diff
-       WorldCodeAiChatGptNotice: () => Le,
-       WorldCodeAiDeepSeekNotice: () => Re,
-       WorldCodeAiMistralNotice: () => xe,
+       b: () => pE,
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L33` → after: `L26-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/189.js#L26-L27) · [Before (L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/189.js#L33)

```diff
-       i: () => Qe,
+       h: () => lE,
+       k: () => CE,
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L35-L36` → after: `L29-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L29-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/189.js#L29-L30) · [Before (L35-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/189.js#L35-L36)

```diff
-       p: () => le,
-       t: () => te
+       o: () => LE,
+       p: () => cE
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L38-L45` → after: `L32-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L32-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/189.js#L32-L33) · [Before (L38-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/189.js#L38-L45)

```diff
-     var Me = Ne(1535),
-       qe = Ne(10150),
-       ye = Ne(1411);
-     const Ye = "https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html",
-       te = "https://openai.com/policies/terms-of-use/",
-       le = "https://openai.com/policies/privacy-policy/",
-       se = "https://openai.com/enterprise-privacy/",
-       Qe = "https://legal.mistral.ai/terms/privacy-policy";
+     var uE = XE(939),
+       OE = XE(7094);
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L47-L59` → after: `L35-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L35-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/189.js#L35-L36) · [Before (L47-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/189.js#L47-L59)

```diff
-     function xe() {
-       const {
-         t: ee
-       } = (0, Me.D)();
-       return (0, ye.jsxs)(ye.Fragment, {
-         children: [ee("aiHelperSafetyCheck:notice"), " ", (0, ye.jsx)(qe.d, {
-           href: se,
-           children: ee("aiHelperSafetyCheck:openAiPrivacy")
-         }), " ", (0, ye.jsx)(qe.d, {
-           href: Qe,
-           children: ee("aiHelperSafetyCheck:privacyPolicy")
-         })]
-       })
+     function pE(EE) {
+       return lE(EE) === uE.e.gameOrPluginOnPlayerAuthRejected.code
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L62-L71` → after: `L39-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L39-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/189.js#L39-L45) · [Before (L62-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/189.js#L62-L71)

```diff
-     function Re() {
-       const {
-         t: ee
-       } = (0, Me.D)();
-       return (0, ye.jsxs)(ye.Fragment, {
-         children: [ee("superBotXd:deepSeekNotice"), " ", (0, ye.jsx)(qe.d, {
-           href: Ye,
-           children: ee("superBotXd:deepSeekPrivacyPolicy")
-         })]
-       })
+     function lE(EE) {
+       return "object" === typeof EE && null !== EE ? EE.code : void 0
+     }
+     const UE = new Set([uE.e.failedConnectionArgs.code, uE.e.failedConnectionArgs2.code, uE.e.failedConnectionArgs4.code, uE.e.failedConnectionArgs5.code]);
+ 
+     function DE(EE) {
+       return "refused" === (null === EE || void 0 === EE ? void 0 : EE.at) && UE.has(EE.code)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L75-L86` → after: `L50-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L50-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/189.js#L50-L65) · [Before (L75-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/189.js#L75-L86)

```diff
-       const {
-         t: ee
-       } = (0, Me.D)();
-       return (0, ye.jsxs)(ye.Fragment, {
-         children: [ee("aiHelperChatGpt:notice"), " ", (0, ye.jsx)(qe.d, {
-           href: te,
-           children: ee("aiHelperChatGpt:terms")
-         }), " ", (0, ye.jsx)(qe.d, {
-           href: le,
-           children: ee("aiHelperChatGpt:privacyPolicy")
-         })]
-       })
+       return qE++, 1 === qE ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
+     }
+ 
+     function IE(EE) {
+       var mE;
+       return null !== (mE = Object.keys(OE.c).find((mE => OE.c[mE] === EE))) && void 0 !== mE ? mE : null
+     }
+ 
+     function cE(EE) {
+       return "notWhitelisted" === EE ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
+     }
+     const LE = {
+       private: "customLobby:cantJoinPrivate",
+       notWhitelisted: "customLobby:cantJoinNotWhitelisted",
+       banned: "customLobby:cantJoinBanned",
+       adminLocked: "customLobby:cantJoinAdminLocked"
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L89-L91` → after: `L68-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L68-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/189.js#L68-L164) · [Before (L89-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/189.js#L89-L91)

```diff
-   10139: (ee, Pe, Ne) => {
-     Ne.r(Pe), Ne.d(Pe, {
-       default: () => ne
+   38527: (EE, mE, XE) => {
+     function uE(EE) {
+       return String(EE).replace(/\d/g, (EE => String.fromCharCode(97 + Number(EE))))
+     }
+     XE.d(mE, {
+       d: () => uE
+     })
+   },
+   41424: (EE, mE, XE) => {
+     XE.d(mE, {
+       b: () => pE,
+       c: () => lE
+     });
+     var uE = XE(41411);
+     const OE = ["boot", "core_ready", "joined"];
+     class pE {
+ ... (81 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L93-L105` → after: `L166-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L166-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/189.js#L166-L167) · [Before (L93-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/189.js#L93-L105)

```diff
-     const Me = 36;
-     var qe = Ne(64),
-       ye = Ne(1535),
-       Ye = Ne(846),
-       te = Ne(925),
-       le = Ne(1974),
-       se = Ne(1802),
-       Qe = Ne(23),
-       xe = Ne(2351),
-       Re = Ne(5687),
-       Le = Ne(5691),
-       me = Ne(6135),
-       he = Ne(1411);
+     var uE = XE(939),
+       OE = XE(3431);
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L108-L223` → after: `L170-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L170-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/189.js#L170-L180) · [Before (L108-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/189.js#L108-L223)

```diff
-       let {
-         allowsPersonalizedAds: Pe
-       } = ee;
-       return (0, he.jsxs)(he.Fragment, {
-         children: [(0, he.jsx)("h2", {
-           children: "4. Cookies and Tracking Technologies"
-         }), (0, he.jsx)("h3", {
-           children: "4.1 What Are Cookies?"
-         }), (0, he.jsx)("p", {
-           children: "Cookies are small data files stored on your device that help identify you when you visit a website. They allow the site to remember your preferences and provide a smoother experience."
-         }), (0, he.jsx)("h3", {
-           children: "4.2 Types of Cookies We Use"
-         }), (0, he.jsx)("p", {
-           children: "We use different types of cookies to enhance your experience and ensure that Bloxd.io\xa0functions properly. Here\u2019s what each type of cookie does:"
-         }), (0, he.jsxs)("table", {
-           children: [(0, he.jsxs)("tr", {
- ... (100 more removed lines; see GitHub link above)
+       const mE = EE.endsWith(uE.k);
+       return {
+         text: (mE ? EE.slice(0, -uE.k.length) : EE) || null,
+         dropsCache: mE
+       }
+     }
+     const lE = "Either your internet isn't working or this is a bug.";
+ 
+     function UE(EE, mE) {
+       const XE = qE(EE);
+       return null !== XE.name && "" === uE.e[XE.name].text && null !== mE ? mE : XE.reason
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L227-L585` → after: `L185-L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L185-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/189.js#L185-L222) · [Before (L227-L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/189.js#L227-L585)

```diff
-       let {
-         allowsPersonalizedAds: Pe
-       } = ee;
-       return (0, he.jsxs)(he.Fragment, {
-         children: [(0, he.jsx)("h2", {
-           children: "2. Information We Collect, Why We Collect It, and How It Is Used"
-         }), (0, he.jsx)("h3", {
-           children: "2.1 Visitors"
-         }), (0, he.jsx)("h4", {
-           children: "2.1.1 Data Collection and Usage"
-         }), (0, he.jsxs)("p", {
-           children: ["When you interact with Bloxd.io, certain data is collected to ensure the website operates correctly and securely. By default, we apply the highest level of privacy protection for all visitors. This means that we collect only the minimal amount of information … [truncated]
-         }), (0, he.jsxs)("table", {
-           children: [(0, he.jsxs)("tr", {
-             children: [(0, he.jsx)("td", {
-               children: (0, he.jsx)("p", {
- ... (343 more removed lines; see GitHub link above)
+       var mE;
+       let XE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+       const pE = null !== (mE = Object.keys(uE.e).find((mE => uE.e[mE].code === EE))) && void 0 !== mE ? mE : null;
+       if (null === pE) return {
+         code: EE,
+         name: pE,
+         reason: null !== XE && void 0 !== XE ? XE : `${lE}\nCode: ${EE}`,
+         canReconnect: !1,
+         automaticallyReconnect: !1,
+         requiresRefresh: !1
+       };
+       const {
+         text: UE,
+         canReconnect: qE = !1
+       } = uE.e[pE], CE = EE === uE.e.outdatedVersion.code || EE === uE.e.loadRecaptchaError.code;
+       return {
+ ... (22 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L590-L1091` → after: `L226-L232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L226-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/189.js#L226-L232) · [Before (L590-L1091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/189.js#L590-L1091)

```diff
-       let {
-         allowsPersonalizedAds: Pe
-       } = ee;
-       const Ne = Pe ? ", personalized with your consent" : "";
-       return (0, he.jsxs)(he.Fragment, {
-         children: [(0, he.jsx)("h3", {
-           children: "3.3 Service Providers"
-         }), (0, he.jsx)("p", {
-           children: "We work with trusted third-party service providers to help operate the website and apps and deliver services effectively. These providers only receive the data necessary to perform their functions and are required to maintain the confidentiality and security  … [truncated]
-         }), (0, he.jsx)("h4", {
-           children: "Hosting and Data Storage"
-         }), (0, he.jsxs)("table", {
-           children: [(0, he.jsxs)("tr", {
-             children: [(0, he.jsx)("td", {
-               children: (0, he.jsx)("p", {
-                 children: "Service Provider"
- ... (486 more removed lines; see GitHub link above)
+       return EE instanceof RangeError && /call stack/i.test(EE.message) || EE instanceof Error && "InternalError" === EE.name && /recursion/i.test(EE.message)
+     }
+     const pE = /wasm:\/\/|wasm-function\[|\[wasm code\]/;
+ 
+     function lE(EE) {
+       var mE;
+       return EE instanceof WebAssembly.RuntimeError || EE instanceof uE || OE(EE) && pE.test(null !== (mE = EE.stack) && void 0 !== mE ? mE : "")
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L1532` → after: `L236-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L236-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/189.js#L236-L245) · [Before (L1532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/189.js#L1532)

```diff
-       return ee.replace(/^the /, "").localeCompare(Pe.replace(/^the /, ""))
+       if (lE(EE)) throw EE;
+       console.error(mE, EE)
+     }
+ 
+     function DE(EE, mE, XE, OE, pE) {
+       if (mE % OE !== 0 || mE + XE > EE.byteLength) throw new uE(`${pE}: ${XE} bytes at ${mE}, ${OE}-aligned, outside ${EE.byteLength} bytes of memory`)
+     }
+ 
+     function qE(EE, mE, XE, uE, OE) {
+       return 0 === XE ? null : (DE(mE, XE, uE * EE.BYTES_PER_ELEMENT, EE.BYTES_PER_ELEMENT, OE), new EE(mE, XE, uE))
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L1534-L1535` → after: `L247-L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L247-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/189.js#L247-L274) · [Before (L1534-L1535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/189.js#L1534-L1535)

```diff
-     const Ze = new Intl.ListFormat("en-GB", {
-       type: "conjunction"
+ 
+     function CE(EE, mE, XE, uE, OE) {
+       return 0 === mE ? null : (DE(EE, mE, XE, uE, OE), new DataView(EE, mE, XE))
+     }
+   },
+   41495: (EE, mE, XE) => {
+     XE.d(mE, {
+       b: () => uE
+     });
+     const uE = {
+       destroy_stage_0: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAK0lEQVQYlWP8//8/IwMewIRPknQFjIyM/wmaYGdn9w9FE7IjYSagiFHsCwCM7A/Ccc+NjAAAAABJRU5ErkJggg==",
+       destroy_stage_1: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAQklEQVQYlYWPMQ4AIAgDOeO7+v9XWScMOGinpjmgYJt4aKQB/ASqKtwASeuGZxrbAEhyRJxe1JJ1debtRIZt6PfmBqYNG36KBWHbAAAAAElFTkSuQmCC",
+       destroy_stage_2: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAARUlEQVQYlYWPwQnAMAwDdaVr2ftPVfWVIBJC9DI6LMvYRpIAjzn1rMaq9wQAbwnd/SWUJNkmb1eVkx07zPK5PaLTu37xA3+wH3UI6vmHAAAAAElFTkSuQmCC",
+       destroy_stage_3: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAASUlEQVQYlW2PwQ3AMAjEfFXXYv+x3A+pSNqT+IBPMlEDkEQ6awdwMaJGzYTfVJUL4GydUFW5AbM5j2o+DrMEcE+g5dKzf/FrDjw47TfQdOS/BAAAAABJRU5ErkJggg==",
+       destroy_stage_4: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAATklEQVQYlYWPsRHDQAzDQF/W4u8/lZEmn5PtwuwkETwqagCSyE97B3AwpEbNNH8A1lpn2wvwN824tqpp6yN2G+dRzaPDhLgPm56peXvzC7EqSTSAXQcxAAAAAElFTkSuQmCC",
+       destroy_stage_5: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAATElEQVQYlW2PwREAMQgCIX1p/1Xd3idmNBN/iotowJJkG+2q2WkARwRD2LUkKTO/m44I7mWVyxDrxIsEvCqg7ZOhAyNx0d3Vrzc7+AM+lEvjLYgPSwAAAABJRU5ErkJggg==",
+ ... (12 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L1539-L1584` → after: `L284-L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L284-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/189.js#L284-L292) · [Before (L1539-L1584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/189.js#L1539-L1584)

```diff
-       const {
-         countries: ee,
-         subdivisions: Pe
-       } = function(ee) {
-         const Pe = [],
-           Ne = [];
-         for (const [Me, qe] of Object.entries(Ve))
-           if ("bySubdivision" === qe.status) {
-             const Pe = Object.entries(Fe).filter((Pe => {
-               let [Ne, qe] = Pe;
-               return Ne.startsWith(`${Me}-`) && ee(qe)
-             })).map((ee => {
-               let [, Pe] = ee;
-               return Pe.name
-             }));
-             Pe.length > 0 && Ne.push({
- ... (30 more removed lines; see GitHub link above)
+       let EE = () => {};
+       return {
+         promise: new Promise((mE => {
+           EE = () => {
+             mE(null)
+           }
+         })),
+         resolve: EE
+       }
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L1588-L1621` → after: `L296-L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L296-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/189.js#L296-L304) · [Before (L1588-L1621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/189.js#L1588-L1621)

```diff
-       return (0, he.jsxs)(he.Fragment, {
-         children: [(0, he.jsx)("h3", {
-           id: "session-recordings",
-           children: "2.5 Session Recordings"
-         }), (0, he.jsx)("p", {
-           children: "To fix problems in the game, we pick some players at random when they join Bloxd, players of any age and guests too, and record every visit they make for the next 90 days, once they have agreed to Bloxd\u2019s privacy popup. We record on bloxd.io in a web bro … [truncated]
-         }), (0, he.jsx)("p", {
-           children: "What we record: your screen in the game and on Bloxd\u2019s pages as you see them, including chat, usernames, other players\u2019 characters and builds; where you move, click, tap and scroll, and which keys and buttons you press; which pages, games and menus  … [truncated]
-         }), (0, he.jsx)("p", {
-           children: "Each recording is linked to your player ID: your account\u2019s when you are logged in, else your guest ID, so our staff can watch a picked player\u2019s recordings together. It also keeps scrambled codes made from your internet (IP) address, never the addres … [truncated]
-         }), (0, he.jsx)("p", {
-           children: "Why: to fix problems in the game, which is in our legitimate interest. Recording the same player for 90 days shows us bugs that only appear over time, such as lost progress, and whether our fixes work. Only Bloxd staff can watch recordings, sometimes with the … [truncated]
-         }), (0, he.jsx)("p", {
-           children: "AI tools: our staff may use AI tools to view and analyse recordings, only to find and fix problems in the game, never to make decisions about individual players or to show adverts. A tool reads what it needs for the task staff give it, such as pictures or sho … [truncated]
-         }), (0, he.jsx)("p", {
-           children: "Where we never record: we only record when your IP address shows which country you\u2019re in and your device\u2019s time zone is in the same country, never when your IP address belongs to a VPN, proxy or hosting service, and never in these places:"
- ... (18 more removed lines; see GitHub link above)
+       if (null === lE) {
+         const EE = pE();
+         lE = EE, EE.then((mE => {
+           lE === EE && (UE = mE)
+         }), (() => {
+           lE === EE && (lE = null)
+         }))
+       }
+       return lE
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L1625-L1633` → after: `L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/189.js#L308) · [Before (L1625-L1633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/189.js#L1625-L1633)

```diff
-       return (0, he.jsxs)(he.Fragment, {
-         children: [(0, he.jsx)("h3", {
-           children: "2.6 Our Staff Analytics Tool"
-         }), (0, he.jsx)("p", {
-           children: "Bloxd staff use a tool we run ourselves, PostHog, on servers at Hetzner in Finland, to watch session recordings (section 2.5), which Amazon Web Services stores in the United States, and to search our analytics data. Through it, staff can see how players use B … [truncated]
-         }), (0, he.jsx)("p", {
-           children: "Only Bloxd staff can use it; section 2.5 says when they use AI tools to look at recordings. We use each kind of data only for the reasons this policy gives for collecting it: for example, shared AI Helper conversations only to improve the AI Helper. Besides p … [truncated]
-         })]
-       })
+       CE().catch((() => {}))
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L1639-L1718` → after: `L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/189.js#L312) · [Before (L1639-L1718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/189.js#L1639-L1718)

```diff
-       return (0, he.jsxs)(he.Fragment, {
-         children: [(0, he.jsx)("h2", {
-           children: "8. Your Rights"
-         }), (0, he.jsx)("h3", {
-           children: "8.1 Your Choices and Control"
-         }), (0, he.jsx)("p", {
-           children: "As a user of Bloxd.io, you have the right to:"
-         }), (0, he.jsxs)("ul", {
-           children: [(0, he.jsx)("li", {
-             children: "Access Your Data: Request a copy of the personal information we hold about you."
-           }), (0, he.jsx)("li", {
-             children: "Correct Your Data: Ask us to correct any inaccurate or incomplete information."
-           }), (0, he.jsx)("li", {
-             children: "Delete Your Data: Request the deletion of your personal information when it is no longer needed."
-           }), (0, he.jsx)("li", {
-             children: "Limit Data Collection: Request that we limit the collection or use of your data."
- ... (64 more removed lines; see GitHub link above)
+       DE.resolve()
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L1721` → after: `L315-L520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L315-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/189.js#L315-L520) · [Before (L1721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/189.js#L1721)

```diff
-     function Je(ee) {
+     function LE(EE, mE, XE, uE) {
+       if (null === EE) return {
+         errorKind: mE,
+         fingerprint: OE,
+         dedupe: `${mE}|${uE}`
+       };
+       const {
+         fingerprint: pE
+       } = EE.clientErrorKey(mE, XE, uE);
+       return {
+         errorKind: mE,
+         fingerprint: pE,
+         dedupe: pE
+       }
+     }
+ 
+ ... (190 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L1723` → after: `L522-L524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L522-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/189.js#L522-L524) · [Before (L1723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/189.js#L1723)

```diff
-         section: Pe
+         backend: OE,
+         adPreload: pE,
+         coreRecycles: lE
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L1725-L1761` → after: `L526-L546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L526-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/189.js#L526-L546) · [Before (L1725-L1761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/189.js#L1725-L1761)

```diff
-       return (0, he.jsxs)(he.Fragment, {
-         children: [(0, he.jsxs)("h3", {
-           children: [Pe, " The AI Helper in the Code Editor"]
-         }), (0, he.jsx)("p", {
-           children: "The Code Editor\u2019s AI Helper answers questions about the code of games made in Bloxd.io. To answer, the AI is sent your question, your game\u2019s code, the recent messages in that chat, errors your game showed and the AI notes you kept. When the AI looks … [truncated]
-         }), (0, he.jsxs)("ul", {
-           children: [(0, he.jsxs)("li", {
-             children: ["Bot.xd: our game servers send them to OpenAI, a company in the United States, whose AI model answers, with a code made from your account ID that doesn\u2019t say who you are, so OpenAI can spot misuse. OpenAI doesn\u2019t train its AI on them and keeps the … [truncated]
-               href: Xe.m,
-               children: "business privacy terms"
-             }), " say."]
-           }), (0, he.jsx)("li", {
-             children: "Super Bot.xd: our game servers send them to DeepSeek, a company in China, or to OVHcloud when Super Bot.xd runs on its models. We ask for your consent before you first use DeepSeek."
-           }), (0, he.jsxs)("li", {
-             children: ["ChatGPT: on our website, when Bot.xd or Super Bot.xd can\u2019t answer you (it is busy or isn\u2019t working, you have no usage left or you can\u2019t use it yet), or you turned the safety check off, you can ask ChatGPT instead. We open it in a new tab tha … [truncated]
-               href: Xe.t,
- ... (21 more removed lines; see GitHub link above)
+       const {
+         kind: UE,
+         code: qE,
+         site: CE,
+         fatal: IE,
+         details: LE
+       } = EE;
+       if (!IE)
+         if (null === uE || (0, cE.e)(uE.errorKind) || em.has(uE.dedupe)) {
+           if (Mm >= Lm) return;
+           Mm++
+         } else em.add(uE.dedupe);
+       const ME = {
+         ...LE,
+         kind: UE,
+         code: qE,
+ ... (5 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L1765-L1853` → after: `L551-L552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L551-L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/189.js#L551-L552) · [Before (L1765-L1853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/189.js#L1765-L1853)

```diff
-       let {
-         section: Pe
-       } = ee;
-       return (0, he.jsxs)(he.Fragment, {
-         children: [(0, he.jsx)("h4", {
-           children: "AI Helper"
-         }), (0, he.jsxs)("table", {
-           children: [(0, he.jsxs)("tr", {
-             children: [(0, he.jsx)("td", {
-               children: (0, he.jsx)("p", {
-                 children: "Service Provider"
-               })
-             }), (0, he.jsx)("td", {
-               children: (0, he.jsx)("p", {
-                 children: "What They Collect"
-               })
- ... (73 more removed lines; see GitHub link above)
+       const mE = om;
+       return om = EE, mE
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L1856-L2025` → after: `L556-L558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L556-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/189.js#L556-L558) · [Before (L1856-L2025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/189.js#L1856-L2025)

```diff
-     function pe() {
-       const {
-         t: ee
-       } = (0, ye.D)(), Pe = !(0, te.shouldUseUkPrivacyPolicy)(), Ne = Le.e ? "2.7" : "2.5";
-       return (0, he.jsxs)("div", {
-         className: "LegalText",
-         children: [(0, he.jsx)("div", {
-           className: "BloxdInformationHeader FullyFancyText",
-           children: ee("homePage:privacyPolicy")
-         }), (0, he.jsx)("p", {
-           children: (0, he.jsxs)("em", {
-             children: ["Last updated: ", Re.f.toLocaleDateString()]
-           })
-         }), (0, he.jsx)("p", {
-           children: "This Privacy Policy outlines how Bloxd LTD collects, uses, and protects your information when you visit and interact with Bloxd.io. This document is intended to provide clarity on our practices and your rights concerning your data."
-         }), (0, he.jsx)("h2", {
- ... (154 more removed lines; see GitHub link above)
+     function ym(EE) {
+       const mE = Tm;
+       return Tm = EE, mE
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L2028-L2045` → after: `L564-L565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L564-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/189.js#L564-L565) · [Before (L2028-L2045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/189.js#L2028-L2045)

```diff
-     function Ae() {
-       const {
-         adMobPrivacyOptionsRequired: ee
-       } = (0, Qe.m)(["adMobPrivacyOptionsRequired"]);
-       if (!ee) return null;
-       return (0, he.jsx)(le.e, {
-         className: "PrivacyChoicesButton",
-         onClick: () => {
-           (async () => {
-             try {
-               await xe.appBridge.request("ads.showPrivacyOptions", {})
-             } catch (ee) {
-               console.error("Failed to open AdMob privacy options:", ee)
-             }
-           })()
-         },
- ... (2 more removed lines; see GitHub link above)
+     function jm(EE) {
+       bm = EE
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L2048-L2065` → after: `L568-L4294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L568-L4294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/189.js#L568-L4294) · [Before (L2048-L2065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/189.js#L2048-L2065)

```diff
-     function ne() {
-       return (0, qe.useEffect)((() => {
-         const ee = window.location.hash.slice(1);
-         var Pe;
-         "" !== ee && (null === (Pe = document.getElementById(ee)) || void 0 === Pe || Pe.scrollIntoView())
-       }), []), (0, he.jsxs)(he.Fragment, {
-         children: [(0, Ye.isDiscordClient)() && (0, he.jsx)(he.Fragment, {
-           children: (0, he.jsx)(le.e, {
-             className: "PrivacyChoicesButton",
-             onClick: () => {
-               (0, se.t)()
-             },
-             children: "Adjust Discord Privacy Choices"
-           })
-         }), (0, he.jsx)(Ae, {}), (0, he.jsx)(me.c, {
-           className: "PrivacyPolicyLinks"
- ... (2 more removed lines; see GitHub link above)
+     function zm(EE) {
+       Hm = EE
+     }
+ 
+     function Qm(EE) {
+       hm = EE
+     }
+     const Sm = {
+         crash: "wasm_load",
+         unsupported: "wasm_load",
+         model: "wasm_load",
+         join: "matchmake_failed",
+         pageJoin: null,
+         coreError: null,
+         meshHeap: null,
+         recovered: null,
+ ... (3711 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/190.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/190.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/190.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/190.js#L4)

```diff
-   10145: (ee, Pe, Ne) => {
+   10112: (EE, mE, XE) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L6-L8` → after: `L6-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L6-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/190.js#L6-L132) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/190.js#L6-L8)

```diff
-       WorldCodeAiChatGptNotice: () => Le,
-       WorldCodeAiDeepSeekNotice: () => Re,
-       WorldCodeAiMistralNotice: () => xe,
+       c: () => QE,
+       d: () => SE,
+       h: () => hE,
+       i: () => HE
+     });
+     var uE = XE(5755);
+     const OE = 8,
+       pE = 3,
+       lE = 1,
+       UE = 2,
+       DE = 4,
+       qE = 8,
+       CE = 16,
+       IE = 32,
+       cE = 64,
+       LE = 128,
+ ... (111 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L11` → after: `L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/190.js#L136) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/190.js#L11)

```diff
-       m: () => se,
+       l: () => TE,
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L13` → after: `L138-L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L138-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/190.js#L138-L143) · [Before (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/190.js#L13)

```diff
-       t: () => te
+       q: () => IE,
+       t: () => pE,
+       u: () => qE,
+       v: () => UE,
+       y: () => DE,
+       z: () => lE
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L15-L22` → after: `L145-L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L145-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/190.js#L145-L198) · [Before (L15-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/190.js#L15-L22)

```diff
-     var Me = Ne(1535),
-       qe = Ne(10150),
-       ye = Ne(1411);
-     const Ye = "https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html",
-       te = "https://openai.com/policies/terms-of-use/",
-       le = "https://openai.com/policies/privacy-policy/",
-       se = "https://openai.com/enterprise-privacy/",
-       Qe = "https://legal.mistral.ai/terms/privacy-policy";
+     const uE = 3,
+       OE = 0,
+       pE = 1,
+       lE = 2,
+       UE = {
+         uniform: 3,
+         dc: 4,
+         special: 5,
+         volume: 6,
+         sampler: 7,
+         entities: 8,
+         entityGrids: 9
+       },
+       DE = 10,
+       qE = {
+         uniform: 11,
+ ... (38 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L25-L36` → after: `L201-L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L201-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/190.js#L201-L210) · [Before (L25-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/190.js#L25-L36)

```diff
-       const {
-         t: ee
-       } = (0, Me.D)();
-       return (0, ye.jsxs)(ye.Fragment, {
-         children: [ee("aiHelperSafetyCheck:notice"), " ", (0, ye.jsx)(qe.d, {
-           href: se,
-           children: ee("aiHelperSafetyCheck:openAiPrivacy")
-         }), " ", (0, ye.jsx)(qe.d, {
-           href: Qe,
-           children: ee("aiHelperSafetyCheck:privacyPolicy")
-         })]
-       })
+       const EE = ME.map((EE => {
+           let {
+             name: mE,
+             type: XE
+           } = EE;
+           return `    ${mE}: ${XE},\n`
+         })).join(""),
+         mE = `@group(${uE})`,
+         XE = CE;
+       return `struct ${cE} {\n${EE}}\n${mE} @binding(${OE}) var<uniform> ${LE}: ${cE};\n${mE} @binding(${XE.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${mE} @binding(${XE.sampler}) var bloxdNoiseSampler: sampler;\n`
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L40-L64` → after: `L214-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L214-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/190.js#L214-L283) · [Before (L40-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/190.js#L40-L64)

```diff
-       const {
-         t: ee
-       } = (0, Me.D)();
-       return (0, ye.jsxs)(ye.Fragment, {
-         children: [ee("superBotXd:deepSeekNotice"), " ", (0, ye.jsx)(qe.d, {
-           href: Ye,
-           children: ee("superBotXd:deepSeekPrivacyPolicy")
-         })]
-       })
-     }
- 
-     function Le() {
-       const {
-         t: ee
-       } = (0, Me.D)();
-       return (0, ye.jsxs)(ye.Fragment, {
- ... (9 more removed lines; see GitHub link above)
+       const EE = new Uint8Array(IE * IE * 4);
+       for (let mE = 0; mE < EE.length; mE++) {
+         let XE = mE ^ mE >>> 16;
+         XE = Math.imul(XE, 2146121005), XE ^= XE >>> 15, XE = Math.imul(XE, 2221713035), EE[mE] = (XE ^ XE >>> 16) >>> 24
+       }
+       return EE
+     }
+ 
+     function oE(EE, mE) {
+       const XE = new DataView(EE, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, eE),
+         [uE, OE, pE, lE, UE, DE] = ME;
+       XE.setFloat32(uE.offset, mE.seconds, !0), XE.setUint32(OE.offset, mE.lit ? 1 : 0, !0);
+       for (let qE = 0; qE < 3; qE++) XE.setInt32(pE.offset + 4 * qE, mE.renderOffset[qE], !0), XE.setFloat32(lE.offset + 4 * qE, mE.sunDirection[qE], !0), XE.setFloat32(UE.offset + 4 * qE, mE.eyePosition[qE], !0), XE.setFloat32(DE.offset + 4 * qE, mE.shadowDirection[qE], !0)
+     }
+ 
+     function JE(EE) {
+ ... (54 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/191.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/191.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff)

#### 1. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/191.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/191.js#L2)

```diff
- export const ids = [190, 191, 728];
+ export const ids = [191];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L4` → after: `L4-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L4-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/191.js#L4-L64) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/191.js#L4)

```diff
-   10150: (ee, Pe, Ne) => {
+   38471: (EE, mE, XE) => {
+     XE.r(mE), XE.d(mE, {
+       compilePagePack: () => CE,
+       prefetchCompiler: () => DE,
+       reconcileHint: () => qE
+     });
+     var uE = XE(10098),
+       OE = XE(10127),
+       pE = XE(5810),
+       lE = XE(10115),
+       UE = XE(10120);
+ 
+     function DE() {
+       (0, uE.loadPageShaderPackCompiler)()
+     }
+     async function qE() {
+ ... (45 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L6` → after: `L66-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L66-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/191.js#L66-L68) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/191.js#L6)

```diff
-       d: () => qe
+       e: () => CE,
+       i: () => LE,
+       m: () => IE
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L8` → after: `L70-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L70-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/191.js#L70-L76) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/191.js#L8)

```diff
-     var Me = Ne(1411);
+     var uE = XE(5741),
+       OE = XE(10120),
+       pE = XE(10127),
+       lE = XE(5810),
+       UE = XE(803);
+     const DE = 100,
+       qE = ["Not implemented as constant expression", "invalid `switch` case selector value"];
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L11-L59` → after: `L79-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L79-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/191.js#L79-L90) · [Before (L11-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/191.js#L11-L59)

```diff
-       let {
-         href: Pe,
-         children: Ne
-       } = ee;
-       return (0, Me.jsxs)("a", {
-         className: "WorldCodeAiExternalLink",
-         href: Pe,
-         target: "_blank",
-         rel: "noreferrer noopener",
-         children: [Ne, " ", (0, Me.jsx)("span", {
-           "aria-hidden": "true",
-           children: "\u2197"
-         })]
-       })
-     }
-   },
- ... (33 more removed lines; see GitHub link above)
+       var mE;
+       const XE = null !== (mE = EE.warnings) && void 0 !== mE ? mE : [],
+         uE = EE.errors.length > 0 && 0 === EE.moreErrors && EE.errors.every((EE => null !== EE.file && qE.some((mE => EE.message.includes(mE))) && XE.some((mE => mE.file === EE.file && mE.line === EE.line))));
+       return uE ? {
+         forWarnings: uE,
+         errors: XE,
+         warnings: []
+       } : {
+         forWarnings: uE,
+         errors: EE.errors,
+         warnings: XE
+       }
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L62-L71` → after: `L93-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L93-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/191.js#L93-L158) · [Before (L62-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/191.js#L62-L71)

```diff
-     function Re() {
-       const {
-         t: ee
-       } = (0, Me.D)();
-       return (0, ye.jsxs)(ye.Fragment, {
-         children: [ee("superBotXd:deepSeekNotice"), " ", (0, ye.jsx)(qe.d, {
-           href: Ye,
-           children: ee("superBotXd:deepSeekPrivacyPolicy")
-         })]
-       })
+     function IE(EE, mE, XE) {
+       let uE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, UE.w)();
+       return cE(EE, EE.WG(mE, (0, lE.shaderPackTextures)()), XE, uE)
+     }
+     async function cE(EE, mE, XE, OE) {
+       if (mE.errors.length > 0) return ME(EE, mE.errors, mE);
+       const pE = await
+       function(EE) {
+         return (0, UE.e)(EE, "validate the shader pack")
+       }(OE);
+       if (!pE) return null;
+       if (void 0 !== XE && (0, uE.t)(XE)) return ME(EE, [], mE);
+       const lE = await async function(EE) {
+         try {
+           return await EE.requestDevice()
+         } catch (mE) {
+ ... (50 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L74-L86` → after: `L161-L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L161-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/191.js#L161-L169) · [Before (L74-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/191.js#L74-L86)

```diff
-     function Le() {
-       const {
-         t: ee
-       } = (0, Me.D)();
-       return (0, ye.jsxs)(ye.Fragment, {
-         children: [ee("aiHelperChatGpt:notice"), " ", (0, ye.jsx)(qe.d, {
-           href: te,
-           children: ee("aiHelperChatGpt:terms")
-         }), " ", (0, ye.jsx)(qe.d, {
-           href: le,
-           children: ee("aiHelperChatGpt:privacyPolicy")
-         })]
-       })
+     function ME(EE, mE, XE) {
+       return {
+         headerVersion: (0, pE.pageShaderPackValidationVersion)(EE),
+         ok: 0 === mE.length,
+         errors: mE.slice(0, DE),
+         moreErrors: Math.max(0, mE.length - DE),
+         offInStrict: XE.offInStrict,
+         warnings: XE.warnings
+       }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/192.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/192.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07)

#### 1. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/192.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/192.js#L4-L6)

```diff
-   10157: (ee, Pe, Ne) => {
-     Ne.r(Pe), Ne.d(Pe, {
-       default: () => ye
+   43482: (EE, mE, XE) => {
+     XE.d(mE, {
+       b: () => LE,
+       installListedShaderPack: () => cE
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L8-L9` → after: `L9-L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L9-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/192.js#L9-L99) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/192.js#L8-L9)

```diff
-     var Me = Ne(1535),
-       qe = Ne(1411);
+     var uE = XE(7934),
+       OE = XE(5769),
+       pE = XE(1547),
+       lE = XE(10098),
+       UE = XE(5766),
+       DE = XE(5758),
+       qE = XE(5801),
+       CE = XE(10127),
+       IE = XE(10115);
+     async function cE(EE) {
+       const mE = await (0, lE.loadPageShaderPackCompiler)();
+       if (null === mE) return {
+         kind: "failed",
+         reason: "compiler"
+       };
+       const XE = await LE(EE, mE);
+ ... (75 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L11-L244` → after: `L101-L192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L101-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/192.js#L101-L192) · [Before (L11-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/192.js#L11-L244)

```diff
-     function ye() {
-       const {
-         t: ee
-       } = (0, Me.D)();
-       return (0, qe.jsxs)("div", {
-         className: "LegalText",
-         children: [(0, qe.jsx)("div", {
-           className: "BloxdInformationHeader FullyFancyText",
-           children: ee("homePage:termsOfService")
-         }), (0, qe.jsx)("p", {
-           children: (0, qe.jsx)("em", {
-             children: "Last updated: December 14, 2026"
-           })
-         }), (0, qe.jsx)("p", {
-           children: 'These Terms of Service ("Terms") govern your access to and use of the Bloxd.io website, apps and services (the "Services"). These Terms form a legally binding agreement between you and Bloxd LTD ("we," "us" or "our"). By using our Services, you agree to these … [truncated]
-         }), (0, qe.jsx)("h3", {
- ... (218 more removed lines; see GitHub link above)
+     function CE(EE) {
+       var mE;
+       const XE = null !== (mE = EE.warnings) && void 0 !== mE ? mE : [],
+         uE = EE.errors.length > 0 && 0 === EE.moreErrors && EE.errors.every((EE => null !== EE.file && qE.some((mE => EE.message.includes(mE))) && XE.some((mE => mE.file === EE.file && mE.line === EE.line))));
+       return uE ? {
+         forWarnings: uE,
+         errors: XE,
+         warnings: []
+       } : {
+         forWarnings: uE,
+         errors: EE.errors,
+         warnings: XE
+       }
+     }
+ 
+     function IE(EE, mE, XE) {
+ ... (76 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/193.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/193.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081)

#### 1. `bundles/preprod.bloxd.io/chunks/js/193.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/193.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/193.js#L4)

```diff
-   10166: (ee, Pe, Ne) => {
+   10127: (EE, mE, XE) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/193.js` (Changed code · before: `L6` → after: `L6-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081) · [After (L6-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/193.js#L6-L22) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/193.js#L6)

```diff
-       default: () => Re
+       forgetOwnShaderPack: () => yE,
+       forgetShaderPackActiveHint: () => fE,
+       isOtherApiVersion: () => iE,
+       isShaderPackActive: () => QE,
+       loadOwnShaderPack: () => TE,
+       pageShaderPackValidationVersion: () => sE,
+       reconcileStoredShaderPackHint: () => BE,
+       removeShaderPack: () => jE,
+       removeShaderPackIf: () => zE,
+       replaceShaderPack: () => bE,
+       restoreOwnShaderPack: () => JE,
+       saveShaderPack: () => PE,
+       shaderPackNeedsCheck: () => RE,
+       storedPackOutcome: () => SE,
+       storedShaderPackFiles: () => ME,
+       switchShaderPack: () => oE,
+ ... (1 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/193.js` (Changed code · before: `L8-L16` → after: `L24-L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081) · [After (L24-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/193.js#L24-L83) · [Before (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/193.js#L8-L16)

```diff
-     var Me = Ne(1982),
-       qe = Ne(64),
-       ye = Ne(114),
-       Ye = Ne(2034),
-       te = Ne(445),
-       le = Ne(449),
-       se = Ne(2488);
-     const Qe = new URL(te.o[le.c.PRODUCTION]).origin;
-     var xe = Ne(1411);
+     var uE = XE(5769),
+       OE = XE(5766),
+       pE = XE(51),
+       lE = XE(5741),
+       UE = XE(1120),
+       DE = XE(5782),
+       qE = XE(5777),
+       CE = XE(5810);
+     const IE = "shaderPackOwn";
+     let cE = null;
+ 
+     function LE(EE, mE, XE) {
+       return {
+         manifest: EE.manifest,
+         files: (0, uE.w)(EE.files),
+         validation: mE,
+ ... (44 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/193.js` (Changed code · before: `L19-L41` → after: `L86-L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081) · [After (L86-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/193.js#L86-L177) · [Before (L19-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/193.js#L19-L41)

```diff
-       const ee = (0, Ye.C)();
-       return (0, qe.useEffect)((() => {
-         const Pe = ye.currentUrl.getSearchParam("code");
-         ye.currentUrl.removeSearchParam("code"), null === Pe && (console.error("No authorization code found in the URL"), window.close());
-         const Ne = {
-           type: `oauth_authentication_${ee.providerName}`,
-           code: Pe
-         };
-         for (const ee of (qe = window.location.origin) === Qe ? [qe, `https://${se.e}`] : [qe]) {
-           var Me;
-           null === (Me = window.opener) || void 0 === Me || Me.postMessage(Ne, ee)
-         }
-         var qe;
-         setTimeout((() => {
-           window.close()
-         }), 1e3)
- ... (7 more removed lines; see GitHub link above)
+       return AE((async () => {
+         await pE.e.removeItem(IE)
+       }))
+     }
+ 
+     function bE(EE, mE, XE) {
+       return AE((async () => JSON.stringify(await (0, qE.e)()) === JSON.stringify(EE) && (null === mE ? (await hE(), !0) : HE(mE, XE))))
+     }
+     async function HE(EE, mE) {
+       const XE = await pE.e.setItem(qE.d, EE);
+       return XE && KE(EE, mE), XE
+     }
+     async function hE() {
+       await pE.e.removeItem(qE.d), (0, UE.j)(null)
+     }
+ 
+ ... (76 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/194.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/194.js` (38 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67)

#### 1. `bundles/preprod.bloxd.io/chunks/js/194.js` (Changed code · before: `L4-L6` → after: `L4-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67) · [After (L4-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/194.js#L4-L38) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/194.js#L4-L6)

```diff
-   10169: (ee, Pe, Ne) => {
-     Ne.r(Pe), Ne.d(Pe, {
-       default: () => Ee
+   12764: (EE, mE, XE) => {
+     XE.d(mE, {
+       d: () => UE
+     });
+     var uE = XE(25),
+       OE = XE(1530),
+       pE = XE(10156),
+       lE = XE(1412);
+ 
+     function UE(EE) {
+       let {
+         note: mE
+       } = EE;
+       const {
+         t: XE
+       } = (0, OE.F)(), {
+ ... (19 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/194.js` (Changed code · before: `L8-L10` → after: `L40-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67) · [After (L40-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/194.js#L40-L44) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/194.js#L8-L10)

```diff
-     var Me = Ne(64),
-       qe = Ne(2034),
-       ye = Ne(1373),
+     var uE = XE(1530),
+       OE = XE(86),
+       pE = XE(2605),
+       lE = XE(2614),
+       UE = XE(1392),
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/194.js` (Changed code · before: `L12-L34` → after: `L46-L672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67) · [After (L46-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/194.js#L46-L672) · [Before (L12-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/194.js#L12-L34)

```diff
-       te = Ne(449),
-       le = Ne(7942),
-       se = Ne(1874),
-       Qe = Ne(2028),
-       xe = Ne(7068),
-       Re = Ne(1974),
-       Le = Ne(6617),
-       me = Ne(5255),
-       he = Ne(7072),
-       ue = Ne(2327),
-       He = Ne(7061),
-       Xe = Ne(1458),
-       de = Ne(1381),
-       Ve = Ne(2006),
-       Fe = Ne(1541),
-       Se = Ne(99),
- ... (7 more removed lines; see GitHub link above)
+       qE = XE(1607),
+       CE = XE(1991),
+       IE = XE(25),
+       cE = XE(129),
+       LE = XE(799),
+       ME = XE(10156),
+       eE = XE(4247),
+       AE = XE(2619),
+       PE = XE(2625),
+       oE = XE(12757),
+       JE = XE(12764),
+       TE = XE(452),
+       yE = XE(1412);
+     const bE = {
+       floating: "settingsMenu:joystickFloating",
+       fixed_shown: "settingsMenu:joystickFixed",
+ ... (611 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/194.js` (Changed code · before: `L38-L41` → after: `L676-L684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67R676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67) · [After (L676-L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/194.js#L676-L684) · [Before (L38-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/194.js#L38-L41)

```diff
-         pack: Pe,
-         view: Ne,
-         favourite: Me,
-         notice: qe
+         presence: mE,
+         portraitPhone: XE,
+         hidden: OE,
+         actionButtons: pE,
+         joystickFixed: lE,
+         keysAbove: UE,
+         auraBar: CE,
+         moved: IE,
+         newHud: LE = !1
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/194.js` (Changed code · before: `L44-L48` → after: `L687-L2761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67R687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67) · [After (L687-L2761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/194.js#L687-L2761) · [Before (L44-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/194.js#L44-L48)

```diff
-         width: ye,
-         height: te
-       } = le.w.thumb, {
-         live: xe
-       } = Pe;
+         t: ME
+       } = (0, uE.F)(), {
+         faces: eE,
+         items: AE
+       } = mE, PE = EE => ({
+         HudPreviewGhost: (0, WE.O)(EE, LE).some((EE => OE.has(EE)))
+       }), oE = (0, yE.jsxs)("div", {
+         className: "InGameHeader",
+         children: [(0, yE.jsx)("div", {
+           className: "InGameHeaderLogo",
+           children: "bloxd.io"
+         }), (0, yE.jsx)("div", {
+           className: "InGameHeaderSpacer"
+         }), (0, yE.jsx)("div", {
+           className: "InGameHeaderGameName",
+           children: ME("hudLayout:previewGameName")
+ ... (2059 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/194.js` (Changed code · before: `L50-L102` → after: `L2763-L2775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67R2763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67) · [After (L2763-L2775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/194.js#L2763-L2775) · [Before (L50-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/194.js#L50-L102)

```diff
-         className: "ShaderPackCard",
-         children: (0, De.jsx)(ke.e, {
-           level: 3,
-           size: "medium",
-           interactive: !0,
-           surface: "raised",
-           className: "ShaderPackCardTile",
-           children: (0, De.jsxs)("div", {
-             className: "ShaderPackCardClip",
-             children: [(0, De.jsxs)(Qe.LinkPreserveSearch, {
-               to: (0, ze.fb)(Pe.packId),
-               className: "ShaderPackCardLink",
-               children: [xe && (0, De.jsx)("img", {
-                 className: "ShaderPackCardImage",
-                 src: (0, le.z)(Fe.clientSideServerUrls.s3Url, xe, Ne, "thumb"),
-                 width: ye,
- ... (37 more removed lines; see GitHub link above)
+         className: "ControlsContainer QuickChatPhrasesSection",
+         children: (0, yE.jsxs)(qu, {
+           title: EE("quickChat:settingsTitle"),
+           defaultOpen: !1,
+           children: [uu.g.map(((EE, XE) => (0, yE.jsx)(lu, {
+             phraseKey: EE,
+             number: XE + 1,
+             custom: mE[EE]
+           }, EE))), XE > 1 && (0, yE.jsx)(CE.P, {
+             className: "QuickChatPhrasesResetAll",
+             onClick: Xu.d,
+             children: EE("quickChat:resetAll")
+           })]
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/194.js` (Changed code · before: `L110-L115` → after: `L2782-L2784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67R2782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67) · [After (L2782-L2784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/194.js#L2782-L2784) · [Before (L110-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/194.js#L110-L115)

```diff
-         results: Pe,
-         loading: Ne,
-         failed: Me,
-         onRetry: qe,
-         view: ye,
-         previewView: te
+         phraseKey: mE,
+         number: XE,
+         custom: pE
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/194.js` (Changed code · before: `L119` → after: `L2788-L2841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67R2788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67) · [After (L2788-L2841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/194.js#L2788-L2841) · [Before (L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/194.js#L119)

```diff
-       } = (0, Ze.D)(), se = (0, ve.m)(), Qe = Date.now(), xe = null === Pe ? 0 : "owned" === Pe.kind ? Pe.packs.length : Pe.page.results.length;
+       } = (0, uE.F)(), UE = lE(mE), DE = null !== pE && void 0 !== pE ? pE : UE, IE = (0, OE.useRef)(null);
+       return (0, OE.useEffect)((() => {
+         const EE = IE.current;
+         return () => {
+           var XE;
+           EE && (null !== (XE = (0, Xu.b)()[mE]) && void 0 !== XE ? XE : UE) === DE && (0, Xu.i)(mE, EE.value, UE)
+         }
+       }), [mE, UE, DE]), (0, yE.jsxs)(qE.e, {
+         level: 3,
+         surface: "panel",
+         className: "ControlRow QuickChatPhraseRow",
+         "data-replay-mask-input": !0,
+         children: [(0, yE.jsx)(Ou.e, {
+           domRef: IE,
+           className: "QuickChatPhraseInput",
+           defaultValue: DE,
+ ... (38 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/194.js` (Changed code · before: `L121-L131` → after: `L2843-L2854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67R2843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67) · [After (L2843-L2854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/194.js#L2843-L2854) · [Before (L121-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/194.js#L121-L131)

```diff
-         className: Ye()("ShaderPackBrowseResults", {
-           Loading: Ne && null !== Pe
-         }),
-         children: [Ne && null === Pe && (0, De.jsx)("div", {
-           className: "ShaderPackBrowseMessage",
-           children: (0, De.jsx)(je.b, {})
-         }), Me && (0, De.jsxs)("div", {
-           className: "ShaderPackBrowseMessage",
-           children: [le("shaderPackListing:loadFailed"), (0, De.jsx)(Re.e, {
-             onClick: qe,
-             children: le("general:tryAgain")
+         className: "SettingsMenuRightInner",
+         children: [JE && (0, yE.jsxs)("div", {
+           className: "SettingBox SettingBoxWithButton",
+           children: [(0, yE.jsx)("div", {
+             children: EE("controller:settingsControlsNote")
+           }), (0, yE.jsx)(CE.V, {
+             onClick: () => {
+               IE.e.set({
+                 openSettingsCategory: "controller"
+               })
+             },
+             children: EE("controller:settingsOpenController")
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/194.js` (Changed code · before: `L133-L139` → after: `L2856-L2892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67R2856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67) · [After (L2856-L2892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/194.js#L2856-L2892) · [Before (L133-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/194.js#L133-L139)

```diff
-         }), "listing" === (null === Pe || void 0 === Pe ? void 0 : Pe.kind) && xe > 0 && (0, De.jsx)("div", {
-           className: "ShaderPackBrowseGrid",
-           children: Pe.page.results.map((ee => (0, De.jsx)(Je, {
-             pack: {
-               packId: ee.packId,
-               name: ee.name,
-               live: ee
+         }), (0, cE.isTouchscreen)() && !(0, cE.isMobile)() && (0, yE.jsx)(ME.d, {
+           label: EE("settingsMenu:useTouchControls"),
+           checked: TE,
+           onClick: EE => {
+             (0, Uu.c)(EE), bE(EE)
+           }
+         }), mE && (0, yE.jsx)(mu, {}), "mouseOnly" !== (0, LE.d)() && (0, yE.jsx)(ME.j, {
+           name: EE("settingsMenu:touchscreenSensitivity"),
+           min: 1,
+           max: 900,
+           step: 1,
+           initValue: XE.touchscreenSensitivity,
+           onChange: EE => {
+             IE.e.setClientEscMenuOptions({
+               touchscreenSensitivity: EE
+             })
+ ... (21 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/194.js` (Changed code · before: `L141-L146` → after: `L2894-L2910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67R2894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67) · [After (L2894-L2910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/194.js#L2894-L2910) · [Before (L141-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/194.js#L141-L146)

```diff
-             view: te,
-             favourite: {
-               isFavourite: se.isFavourite(ee.packId),
-               onToggle: () => {
-                 se.toggle(ee.packId)
-               }
+             circleInfoText: EE("settingsMenu:ezBridgingInfo")
+           }), AE && (0, yE.jsx)(ME.d, {
+             label: EE("settingsMenu:ezTowering"),
+             checked: XE.ezTowering,
+             onClick: EE => {
+               IE.e.setClientEscMenuOptions({
+                 ezTowering: EE
+               })
+             },
+             circleInfoText: EE("settingsMenu:ezToweringInfo")
+           }), (0, yE.jsx)(ME.d, {
+             label: EE("settingsMenu:disableBunnyHopping"),
+             checked: XE.disableBunnyHopping,
+             onClick: EE => {
+               IE.e.setClientEscMenuOptions({
+                 disableBunnyHopping: EE
+ ... (1 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/194.js` (Changed code · before: `L148-L161` → after: `L2912-L2951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67R2912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67) · [After (L2912-L2951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/194.js#L2912-L2951) · [Before (L148-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/194.js#L148-L161)

```diff
-           }, ee.packId)))
-         }), "owned" === (null === Pe || void 0 === Pe ? void 0 : Pe.kind) && xe > 0 && (0, De.jsx)("div", {
-           className: "ShaderPackBrowseGrid",
-           children: Pe.packs.map((ee => {
-             var Pe;
-             return (0, De.jsx)(Je, {
-               pack: ee,
-               view: te,
-               notice: ee.owner ? (0, ze.bb)(ee.owner, !(null === (Pe = ee.live) || void 0 === Pe || !Pe.renderId), Qe, le)[0] : void 0
-             }, ee.packId)
-           }))
-         }), null !== Pe && 0 === xe && (0, De.jsx)("div", {
-           className: "ShaderPackBrowseMessage",
-           children: le(Ae(ye))
+           }), (0, yE.jsx)(ME.d, {
+             label: EE("settingsMenu:crouchToggle"),
+             checked: XE.crouchIsToggle,
+             onClick: EE => {
+               IE.e.setClientEscMenuOptions({
+                 crouchIsToggle: EE
+               })
+             },
+             circleInfoText: EE("settingsMenu:crouchToggleInfo")
+           }), (0, yE.jsx)(ME.d, {
+             label: EE("settingsMenu:hideUiToggle"),
+             checked: XE.hideUiIsToggle,
+             onClick: EE => {
+               IE.e.setClientEscMenuOptions({
+                 hideUiIsToggle: EE
+               })
+ ... (24 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/194.js` (Changed code · before: `L167` → after: `L2957-L2984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67R2957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67) · [After (L2957-L2984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/194.js#L2957-L2984) · [Before (L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/194.js#L167)

```diff
-       return "mine" === ee.section ? "shaderPackListing:noOwnPacks" : (0, ze.A)(ee) ? "general:noResults" : "favourites" === ee.section ? "shaderPackListing:noFavourites" : "general:noResults"
+       let {
+         title: mE,
+         defaultOpen: XE,
+         children: uE
+       } = EE;
+       const [pE, lE] = (0, OE.useState)(XE);
+       return (0, yE.jsxs)("div", {
+         className: DE()("ControlsSection", {
+           Collapsed: !pE
+         }),
+         children: [(0, yE.jsxs)("div", {
+           className: "ControlsSectionHeader",
+           "data-pad-focusable": !0,
+           onClick: () => {
+             lE(!pE)
+           },
+ ... (12 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/194.js` (Changed code · before: `L176-L177` → after: `L2987-L2993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67R2987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67) · [After (L2987-L2993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/194.js#L2987-L2993) · [Before (L176-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/194.js#L176-L177)

```diff
-     function Ee() {
-       var ee, Pe, Ne, ye;
+     function Cu(EE) {
+       let {
+         noaAction: mE,
+         forceUpdate: XE,
+         clashesWith: UE,
+         showPadGlyph: IE
+       } = EE;
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/194.js` (Changed code · before: `L180-L185` → after: `L2996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67R2996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67) · [After (L2996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/194.js#L2996) · [Before (L180-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/194.js#L180-L185)

```diff
-       } = (0, Ze.D)(), Ke = (0, Qe.useNavigatePreserveSearch)(), We = (0, qe.s)(), {
-         userContext: ke,
-         isUserContextUpdating: Je
-       } = (0, Xe.d)(), [Ae, Ee] = (0, ve.j)(), [Te, oe] = (0, ve.f)(), ge = (0, Me.useRef)(!1), [Ge, re] = (0, xe.m)(), Be = (0, ze.L)(Ge), [Ce, fe] = (0, Me.useState)(null !== (ee = Be.searchQuery) && void 0 !== ee ? ee : ""), Ie = (0, Me.useRef)(null), {
-         searchQuery: ie
-       } = Be;
+       } = (0, uE.F)(), LE = (0, PE.b)(mE), [ME, eE] = (0, OE.useState)(!1), [oE, JE] = (0, OE.useState)("controls:clickToEnterNewBinding"), [TE, bE] = (0, OE.useState)(null), [HE, hE] = (0, OE.useState)(null), jE = (0, OE.useRef)(null);
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/194.js` (Changed code · before: `L187` → after: `L2998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67R2998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67) · [After (L2998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/194.js#L2998) · [Before (L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/194.js#L187)

```diff
-         fe(null !== ie && void 0 !== ie ? ie : ""), Ie.current && (Ie.current.value = null !== ie && void 0 !== ie ? ie : "")
+         ME && jE.current && jE.current.focus()
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/194.js` (Changed code · before: `L189-L204` → after: `L3000-L3010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67R3000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67) · [After (L3000-L3010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/194.js#L3000-L3010) · [Before (L189-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/194.js#L189-L204)

```diff
-       const [Oe, ce] = (0, Me.useState)(null), [ae, be] = (0, Me.useState)(!1), [eP, PP] = (0, Me.useState)(!1), [NP, MP] = (0, Me.useState)(0), qP = (0, Me.useRef)(0), yP = JSON.stringify(Be), YP = (0, ze.r)();
- 
-       function tP() {
-         null !== YP ? (Ke(YP), de.h.openPage(te.k.SETTINGS, {
-           openSettingsCategory: "fR"
-         })) : Ke("/")
-       }
- 
-       function lP(ee) {
-         re((Pe => {
-           (0, ze.ub)(Pe, {
-             ...Be,
-             pageNumber: 1,
-             ...ee
-           })
-         }))
+       const zE = pE.v[mE].filter((EE => lE.h[EE]));
+       let QE = null;
+       const SE = [],
+         iE = UE.flatMap((EE => {
+           var mE, XE;
+           return null !== (mE = null === (XE = pE.f.find((mE => mE.id === EE))) || void 0 === XE ? void 0 : XE.actions) && void 0 !== mE ? mE : []
+         }));
+       for (const uE of iE) {
+         if (uE === mE) continue;
+         const EE = pE.v[uE];
+         for (const mE of EE) zE.includes(mE) && SE.push(cE(pE.y[uE].translationKey, pE.y[uE].params))
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/194.js` (Changed code · before: `L206-L266` → after: `L3012-L3024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67R3012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67) · [After (L3012-L3024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/194.js#L3012-L3024) · [Before (L206-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/194.js#L206-L266)

```diff
- 
-       function sP() {
-         const ee = Ce.trim() || null;
-         lP({
-           searchQuery: ee,
-           ...null !== ee && !ge.current && (0, ze.v)(Be) && {
-             withFeatures: [],
-             withoutFeatures: []
-           }
-         })
-       }(0, He.c)(tP), (0, ve.b)(), (0, Me.useEffect)((() => {
-         if (Je) return;
-         const ee = ++qP.current,
-           Pe = JSON.parse(yP);
-         be(!0), PP(!1), async function(ee) {
-           if ("mine" === ee.section) return {
- ... (45 more removed lines; see GitHub link above)
+       SE.length > 0 && (QE = cE("controls:sharedBindingsWarning") + " ", QE += SE.join(", "));
+       const sE = () => {
+           eE(!1), bE(null), JE("controls:clickToEnterNewBinding"), hE(null)
+         },
+         RE = () => "BindingInput_" + mE;
+       return (0, yE.jsxs)(qE.e, {
+         level: 3,
+         surface: "panel",
+         className: DE()("ControlRow", {
+           WarningBorder: null !== QE
+         }),
+         children: [(0, yE.jsxs)("div", {
+           className: "ControlRowInner",
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/194.js` (Changed code · before: `L268-L342` → after: `L3026-L3029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67R3026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67) · [After (L3026-L3029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/194.js#L3026-L3029) · [Before (L268-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/194.js#L268-L342)

```diff
-             className: "ShaderPackBrowseHeaderRow",
-             children: [(0, De.jsx)("h1", {
-               className: "VisuallyHidden",
-               children: je("shaderPackListing:title")
-             }), (0, De.jsxs)("div", {
-               className: "ShaderPackBrowseTabs",
-               children: [(0, De.jsx)("div", {
-                 className: Ye()("ShaderPackBrowseSort", {
-                   Active: "explore" === Be.section
-                 }),
-                 onMouseDownCapture: hP,
-                 onTouchEndCapture: hP,
-                 children: (0, De.jsx)(me.d, {
-                   options: le.D.map((ee => ({
-                     value: ee,
-                     label: je(ze.nb[ee])
- ... (59 more removed lines; see GitHub link above)
+             className: "ControlName",
+             children: [cE(pE.y[mE].translationKey, pE.y[mE].params), IE && LE && (0, yE.jsx)(AE.e, {
+               glyph: LE,
+               className: "ControlPadGlyph"
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/194.js` (Changed code · before: `L344-L354` → after: `L3031-L3049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67R3031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67) · [After (L3031-L3049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/194.js#L3031-L3049) · [Before (L344-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/194.js#L344-L354)

```diff
-           }), !LP && Te && (0, De.jsxs)("div", {
-             className: "ShaderPackBrowseFeatures",
-             children: [ze.F.map((ee => {
-               const Pe = (0, ze.l)(Be, ee),
-                 Ne = je(ze.Q[ee]);
-               return (0, De.jsx)(Re.Z, {
-                 className: Ye()("ShaderPackBrowseFeature", {
-                   Without: "without" === Pe
-                 }),
-                 active: "with" === Pe,
-                 pressed: null !== Pe,
+           }), (0, yE.jsxs)("div", {
+             className: "ControlBindingsContainer",
+             children: [(0, yE.jsxs)("div", {
+               className: "ControlBindingsList",
+               children: [zE.map((EE => (0, yE.jsxs)("div", {
+                 className: "ControlBinding",
+                 children: [(0, yE.jsx)("div", {
+                   children: (0, pE.l)(EE)
+                 }), (0, yE.jsx)("div", {
+                   className: "ControlBindingRemoveIcon",
+                   "data-pad-focusable": !0,
+                   onClick: () => {
+                     const uE = (0, pE.z)(mE, EE);
+                     uE.isError() ? hE(uE.asError().message) : hE(null), XE()
+                   },
+                   children: "\xd7"
+ ... (3 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/194.js` (Changed code · before: `L356` → after: `L3051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67R3051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67) · [After (L3051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/194.js#L3051) · [Before (L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/194.js#L356)

```diff
-                   ge.current = !0, lP((0, ze.tb)(Be, ee))
+                   eE(!0), hE(null)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/194.js` (Changed code · before: `L358-L369` → after: `L3053-L3055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67R3053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67) · [After (L3053-L3055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/194.js#L3053-L3055) · [Before (L358-L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/194.js#L358-L369)

```diff
-                 children: (0, De.jsxs)("span", {
-                   className: "ShaderPackBrowseFeatureLabel",
-                   children: [(0, De.jsxs)("span", {
-                     className: "ShaderPackBrowseFeatureReserve",
-                     children: [(0, De.jsx)(se.b, {
-                       name: "check"
-                     }), " ", Ne]
-                   }), (0, De.jsxs)("span", {
-                     children: [null !== Pe && (0, De.jsx)(se.b, {
-                       name: "with" === Pe ? "check" : "xmark"
-                     }), " ", Ne]
-                   })]
+                 children: (0, yE.jsx)("div", {
+                   className: "ControlBindingAddIcon",
+                   children: "+"
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/194.js` (Changed code · before: `L371-L384` → after: `L3057-L3083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67R3057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67) · [After (L3057-L3083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/194.js#L3057-L3083) · [Before (L371-L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/194.js#L371-L384)

```diff
-               }, ee)
-             })), mP && (0, De.jsx)(Re.Z, {
-               className: Ye()("ShaderPackBrowseFeature", {
-                 Without: "without" === Be.banned
-               }),
-               active: "with" === Be.banned,
-               pressed: null !== Be.banned,
-               onClick: () => {
-                 const ee = "without" === Be.banned && !ge.current && (0, ze.v)(Be);
-                 lP({
-                   banned: (0, ze.H)(Be.banned),
-                   ...ee && {
-                     withFeatures: [],
-                     withoutFeatures: []
+               })]
+             }), ME && (0, yE.jsxs)("div", {
+               className: "ControlBindingAddInput",
+               children: [(0, yE.jsxs)("div", {
+                 className: "InputContainer",
+                 children: [(0, yE.jsx)("div", {
+                   className: "InputOverlay",
+                   children: TE ? (0, pE.l)(TE) : (0, yE.jsx)("div", {
+                     className: "InputOverlayPlaceholder",
+                     children: cE(oE)
+                   })
+                 }), (0, yE.jsx)("input", {
+                   ref: jE,
+                   id: RE(),
+                   "data-pad-no-osk": !0,
+                   defaultValue: "",
+ ... (11 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/194.js` (Changed code · before: `L400` → after: `L3086-L3105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67R3086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67) · [After (L3086-L3105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/194.js#L3086-L3105) · [Before (L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/194.js#L400)

```diff
-               })
+               }), (0, yE.jsx)(CE.f, {
+                 onPointerDown: EE => {
+                   EE.preventDefault()
+                 },
+                 onClick: () => {
+                   (0, pE.b)(mE, TE), XE(), sE()
+                 },
+                 className: "ControlBindingAddButton",
+                 disabled: null === TE,
+                 children: cE("general:add")
+               }), (0, yE.jsx)("div", {
+                 className: "ControlBindingAddCancel",
+                 onClick: () => {
+                   sE()
+                 },
+                 children: "\xd7"
+ ... (4 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/194.js` (Changed code · before: `L403-L433` → after: `L3108-L3110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67R3108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67) · [After (L3108-L3110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/194.js#L3108-L3110) · [Before (L403-L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/194.js#L403-L433)

```diff
-         }), (!LP || null !== QP) && (0, De.jsx)("div", {
-           className: "ShaderPackBrowseScenes",
-           children: (0, De.jsx)(ne.c, {
-             selected: Ae,
-             onSelect: Ee,
-             imageUrl: ee => null === QP ? null : (0, le.r)(Fe.clientSideServerUrls.s3Url, QP, ee, "thumb")
-           })
-         }), (0, De.jsx)(pe, {
-           results: Oe,
-           loading: ae,
-           failed: eP,
-           onRetry: () => {
-             MP((ee => ee + 1))
-           },
-           view: Be,
-           previewView: Ae
- ... (15 more removed lines; see GitHub link above)
+         }), QE && (0, yE.jsx)("div", {
+           className: "ControlRowWarning",
+           children: QE
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/194.js` (Changed code · before: `L438` → after: `L3115-L3155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67R3115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67) · [After (L3115-L3155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/194.js#L3115-L3155) · [Before (L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/194.js#L438)

```diff
-   10177: (ee, Pe, Ne) => {
+   12777: (EE, mE, XE) => {
+     XE.d(mE, {
+       c: () => lE
+     });
+     var uE = XE(86),
+       OE = XE(1897),
+       pE = XE(1412);
+     const lE = (0, uE.forwardRef)((function(EE, mE) {
+       let {
+         icon: XE,
+         title: uE,
+         sub: lE,
+         expanded: UE,
+         onClick: DE
+       } = EE;
+       return (0, pE.jsxs)("button", {
+ ... (25 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/194.js` (Changed code · before: `L440` → after: `L3157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67R3157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67) · [After (L3157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/194.js#L3157) · [Before (L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/194.js#L440)

```diff
-       e: () => te
+       b: () => lE
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/194.js` (Changed code · before: `L442` → after: `L3159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67R3159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67) · [After (L3159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/194.js#L3159) · [Before (L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/194.js#L442)

```diff
-     var Me = Ne(1373),
+     var uE = XE(1392),
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/194.js` (Changed code · before: `L444-L445` → after: `L3161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67R3161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67) · [After (L3161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/194.js#L3161) · [Before (L444-L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/194.js#L444-L445)

```diff
-       ye = Ne(1535),
-       Ye = Ne(1411);
+       pE = XE(1412);
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/194.js` (Changed code · before: `L449-L450` → after: `L3165-L3169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67R3165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67) · [After (L3165-L3169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/194.js#L3165-L3169) · [Before (L449-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/194.js#L449-L450)

```diff
-         item: Pe,
-         className: Ne
+         label: mE,
+         value: XE,
+         swatches: uE,
+         customLabel: lE,
+         onChange: UE
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/194.js` (Changed code · before: `L452-L460` → after: `L3171-L3215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67R3171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67) · [After (L3171-L3215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/194.js#L3171-L3215) · [Before (L452-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/194.js#L452-L460)

```diff
-       const {
-         t: Me
-       } = (0, ye.D)();
-       return null === Pe.renderId || Pe.previewsOutdated ? (0, Ye.jsx)("div", {
-         className: qe()("ShaderPackPreviewsNotice", Ne),
-         children: (0, Ye.jsx)("span", {
-           children: Me(null === Pe.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
-         })
-       }) : null
+       const DE = !uE.some((EE => EE.colour === XE));
+       return (0, pE.jsxs)("div", {
+         className: "SettingBox SettingsColourRow",
+         children: [(0, pE.jsx)("div", {
+           className: "SliderText",
+           children: mE
+         }), (0, pE.jsxs)("div", {
+           className: "SettingsSwatches",
+           role: "radiogroup",
+           "aria-label": mE,
+           children: [uE.map((EE => (0, pE.jsx)("button", {
+             type: "button",
+             role: "radio",
+             "aria-checked": EE.colour === XE,
+             "aria-label": EE.label,
+             "data-pad-focusable": !0,
+ ... (29 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/194.js` (Changed code · before: `L463` → after: `L3218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67R3218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67) · [After (L3218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/194.js#L3218) · [Before (L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/194.js#L463)

```diff
-   10189: (ee, Pe, Ne) => {
+   10156: (EE, mE, XE) => {
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/194.js` (Changed code · before: `L465` → after: `L3220-L3223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67R3220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67) · [After (L3220-L3223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/194.js#L3220-L3223) · [Before (L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/194.js#L465)

```diff
-       c: () => se
+       d: () => PE,
+       f: () => HE,
+       j: () => oE,
+       m: () => bE
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/194.js` (Changed code · before: `L467` → after: `L3225-L3230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67R3225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67) · [After (L3225-L3230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/194.js#L3225-L3230) · [Before (L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/194.js#L467)

```diff
-     var Me = Ne(1373),
+     var uE = XE(86),
+       OE = XE(10162),
+       pE = XE(6828),
+       lE = XE(1865),
+       UE = XE(5044),
+       DE = XE(1392),
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/194.js` (Changed code · before: `L469-L472` → after: `L3232-L3238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67R3232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67) · [After (L3232-L3238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/194.js#L3232-L3238) · [Before (L469-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/194.js#L469-L472)

```diff
-       ye = Ne(7942),
-       Ye = Ne(1535),
-       te = Ne(7938),
-       le = Ne(1411);
+       CE = XE(25),
+       IE = XE(2200),
+       cE = XE(1850),
+       LE = XE(2391),
+       ME = XE(10151),
+       eE = XE(10185),
+       AE = XE(1412);
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/194.js` (Changed code · before: `L476-L478` → after: `L3242-L3248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67R3242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67) · [After (L3242-L3248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/194.js#L3242-L3248) · [Before (L476-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/194.js#L476-L478)

```diff
-         selected: Pe,
-         onSelect: Ne,
-         imageUrl: Me
+         label: mE,
+         onClick: XE,
+         checked: uE,
+         circleInfoText: OE,
+         className: UE,
+         disabled: DE,
+         note: CE
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/194.js` (Changed code · before: `L480-L503` → after: `L3250-L3277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67R3250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67) · [After (L3250-L3277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/194.js#L3250-L3277) · [Before (L480-L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/194.js#L480-L503)

```diff
-       const {
-         t: se
-       } = (0, Ye.D)();
-       return (0, le.jsx)("div", {
-         className: "ShaderPackViewPicker",
-         children: ye.J.map((ee => {
-           const ye = Me(ee);
-           return (0, le.jsxs)("button", {
-             type: "button",
-             "aria-pressed": ee === Pe,
-             className: qe()("ShaderPackViewOption", {
-               Selected: ee === Pe
-             }),
-             onClick: () => {
-               Ne(ee)
-             },
- ... (8 more removed lines; see GitHub link above)
+       return (0, AE.jsxs)("div", {
+         "aria-disabled": DE || void 0,
+         "data-pad-focusable": !0,
+         className: qE()("SettingBox CheckboxContainer", {
+           [UE]: UE,
+           SettingBoxDisabled: DE
+         }),
+         onClick: () => {
+           DE || XE(!uE)
+         },
+         children: [(0, AE.jsxs)("div", {
+           className: "CheckboxInputAndText",
+           children: [(0, AE.jsx)("label", {
+             className: "CheckboxClickableLabel",
+             children: (0, AE.jsx)(pE.c, {
+               className: "SettingsCheckbox",
+ ... (12 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/194.js` (Changed code · before: `L505-L506` → after: `L3279-L3529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67R3279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67) · [After (L3279-L3529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/194.js#L3279-L3529) · [Before (L505-L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/194.js#L505-L506)

```diff
-           }, ee)
-         }))
+           })]
+         }), CE && (0, AE.jsx)("div", {
+           className: "SettingNote",
+           children: CE
+         })]
+       })
+     }
+ 
+     function oE(EE) {
+       let {
+         name: mE,
+         onChange: XE,
+         min: OE,
+         max: pE,
+         step: UE,
+         initValue: DE,
+ ... (235 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/195.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/195.js` (61 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359)

#### 1. `bundles/preprod.bloxd.io/chunks/js/195.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/195.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/195.js#L2)

```diff
- export const ids = [195];
+ export const ids = [195, 287];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/195.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/195.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/195.js#L4)

```diff
-   10286: (ee, Pe, Ne) => {
+   41531: (EE, mE, XE) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/195.js` (Changed code · before: `L6-L9` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/195.js#L6-L8) · [Before (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/195.js#L6-L9)

```diff
-       d: () => He,
-       e: () => Ze,
-       i: () => Xe,
-       m: () => Se
+       b: () => AE,
+       f: () => LE,
+       i: () => eE
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/195.js` (Changed code · before: `L11-L16` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359) · [After (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/195.js#L10) · [Before (L11-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/195.js#L11-L16)

```diff
-     var Me = Ne(64),
-       qe = Ne(10293),
-       ye = Ne(6840),
-       Ye = Ne(1847),
-       te = Ne(5060),
-       le = Ne(1373),
+     var uE = XE(1392),
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/195.js` (Changed code · before: `L18-L24` → after: `L12-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359) · [After (L12-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/195.js#L12-L18) · [Before (L18-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/195.js#L18-L24)

```diff
-       Qe = Ne(23),
-       xe = Ne(2197),
-       Re = Ne(1834),
-       Le = Ne(2398),
-       me = Ne(10280),
-       he = Ne(10322),
-       ue = Ne(1411);
+       pE = XE(4435),
+       lE = XE(41542),
+       UE = XE(41570),
+       DE = XE(1530),
+       qE = XE(41536),
+       CE = XE(41565),
+       IE = XE(1412);
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/195.js` (Changed code · before: `L28-L34` → after: `L22-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359) · [After (L22-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/195.js#L22-L23) · [Before (L28-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/195.js#L28-L34)

```diff
-         label: Pe,
-         onClick: Ne,
-         checked: Me,
-         circleInfoText: qe,
-         className: te,
-         disabled: le,
-         note: Qe
+         achievementKey: mE,
+         unlockedAt: XE
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/195.js` (Changed code · before: `L36-L69` → after: `L25-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359) · [After (L25-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/195.js#L25-L38) · [Before (L36-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/195.js#L36-L69)

```diff
-       return (0, ue.jsxs)("div", {
-         "aria-disabled": le || void 0,
-         "data-pad-focusable": !0,
-         className: se()("SettingBox CheckboxContainer", {
-           [te]: te,
-           SettingBoxDisabled: le
-         }),
-         onClick: () => {
-           le || Ne(!Me)
-         },
-         children: [(0, ue.jsxs)("div", {
-           className: "CheckboxInputAndText",
-           children: [(0, ue.jsx)("label", {
-             className: "CheckboxClickableLabel",
-             children: (0, ue.jsx)(ye.e, {
-               className: "SettingsCheckbox",
- ... (18 more removed lines; see GitHub link above)
+       const {
+         t: uE,
+         selectedLanguage: OE
+       } = (0, DE.F)(), UE = (0, pE.f)(mE), cE = lE.h.getDefinition(mE);
+       if (!UE || !cE) return null;
+       const LE = null === XE ? cE.title : `${cE.title}\n${uE("achievements:unlockedOn",{date:(0,CE.c)(OE.code,XE)})}`;
+       return (0, IE.jsx)("span", {
+         className: "UnlockedAchievementIcon",
+         title: LE,
+         children: (0, IE.jsx)(qE.d, {
+           scope: UE.scope,
+           id: UE.name,
+           locked: !1
+         })
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/195.js` (Changed code · before: `L75-L92` → after: `L45-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359) · [After (L45-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/195.js#L45-L46) · [Before (L75-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/195.js#L75-L92)

```diff
-         name: Pe,
-         onChange: Ne,
-         min: qe,
-         max: ye,
-         step: te,
-         initValue: le,
-         circleInfoText: Qe,
-         format: xe,
-         formatLabel: Re = xe,
-         className: Le,
-         padStep: me,
-         disabled: he = !1,
-         selectableMax: He,
-         cappedNote: Xe,
-         cappedNoteOnPush: de = !1,
-         note: Ve,
- ... (2 more removed lines; see GitHub link above)
+         unlock: XE,
+         onPick: uE
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/195.js` (Changed code · before: `L94-L151` → after: `L48-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359) · [After (L48-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/195.js#L48-L68) · [Before (L94-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/195.js#L94-L151)

```diff
-       const [je, Ke] = (0, Me.useState)(le), ze = (0, Me.useRef)(le), [We, ke] = (0, Me.useState)(!1);
-       (0, Me.useEffect)((() => {
-         le !== ze.current && ke(!1), ze.current = le, Ke(le)
-       }), [le]), (0, Me.useEffect)((() => {
-         ke(!1)
-       }), [He]);
-       const De = void 0 !== He && He < ye,
-         Je = De ? {
-           "--slider-selectable": (He - qe) / (ye - qe)
-         } : void 0,
-         ve = De && Xe && (!de || We) ? Xe : Ve,
-         pe = (0, ue.jsxs)("div", {
-           className: "SliderText",
-           children: [`${Pe}: ${Re?Re(je):je}`, Qe && (0, ue.jsx)(Ye.e, {
-             className: "SettingsTextInputCircleInfo",
-             hoverInfo: Qe
- ... (42 more removed lines; see GitHub link above)
+       const {
+         t: OE
+       } = (0, DE.F)(), pE = null === XE.achKey ? null : lE.h.getDefinition(XE.achKey);
+       if (null !== XE.achKey && !pE) return null;
+       const UE = null !== XE.achKey ? (0, IE.jsx)(cE, {
+         achievementKey: XE.achKey,
+         unlockedAt: XE.achUnlockedAt
+       }) : (0, IE.jsx)("span", {
+         className: "UnlockedAchievementIcon",
+         title: OE("achievements:secretTitle"),
+         children: (0, IE.jsx)(ME, {
+           scope: XE.achScope
+         })
+       });
+       return uE ? (0, IE.jsx)("button", {
+         type: "button",
+ ... (5 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/195.js` (Changed code · before: `L156-L171` → after: `L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359) · [After (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/195.js#L73) · [Before (L156-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/195.js#L156-L171)

```diff
-         value: Pe,
-         min: Ne,
-         max: ye,
-         step: Ye,
-         onChange: te,
-         orientation: le,
-         reverse: se,
-         setIsChanging: Qe,
-         tooltip: xe,
-         labels: Re,
-         handleLabel: Le,
-         format: He,
-         onChangeStart: Xe,
-         onChangeComplete: Fe,
-         padStep: Se,
-         disabled: Ze = !1
+         scope: mE
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/195.js` (Changed code · before: `L173-L273` → after: `L75-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359) · [After (L75-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/195.js#L75-L79) · [Before (L173-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/195.js#L173-L273)

```diff
-       const je = (0, Me.useRef)(null),
-         Ke = (0, Me.useRef)(null);
-       (0, Me.useLayoutEffect)((() => {
-         var ee, Pe, Ne;
-         const Me = null !== (ee = null === (Pe = je.current) || void 0 === Pe ? void 0 : Pe.querySelector(".rangeslider")) && void 0 !== ee ? ee : null;
-         null === Me || void 0 === Me || Me.setAttribute("data-pad-slider", ""), null === Me || void 0 === Me || Me.setAttribute("data-pad-focusable", ""), null === Me || void 0 === Me || null === (Ne = Me.querySelector(".rangeslider__handle")) || void 0 === Ne || Ne.setAttribute( … [truncated]
-       }), []), (0, Me.useLayoutEffect)((() => {
-         var ee, Pe;
-         Ze ? null === (ee = Ke.current) || void 0 === ee || ee.setAttribute("aria-disabled", "true") : null === (Pe = Ke.current) || void 0 === Pe || Pe.removeAttribute("aria-disabled")
-       }), [Ze]);
-       const ze = Math.max(Ve(Ye), Ve(Ne)),
-         We = ee => {
-           if (ee >= ye) return ye;
-           if (ee <= Ne) return Ne;
-           const Pe = Number((Math.round((ee - Ne) / Ye) * Ye + Ne).toFixed(ze));
-           return Math.min(ye, Math.max(Ne, Pe))
- ... (85 more removed lines; see GitHub link above)
+       return (0, IE.jsx)(qE.d, {
+         scope: mE,
+         id: "",
+         locked: !1,
+         hidden: !0
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/195.js` (Changed code · before: `L276-L287` → after: `L82-L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359) · [After (L82-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/195.js#L82-L84) · [Before (L276-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/195.js#L276-L287)

```diff
-     async function Se() {
-       const ee = Re.NotificationProvider.showPromptPopup({
-         title: "settingsMenu:reloadPagePopupTitle",
-         subtitle: "settingsMenu:reloadPagePopupSubtitle",
-         confirmText: "settingsMenu:reloadPagePopupConfirm",
-         confirmTooltip: "",
-         cancelText: "general:cancel",
-         cancelTooltip: "",
-         unlockPointerKey: "reloadToApplyPopup",
-         padStartsOn: "inGame" !== Qe.d.get("gameState") || (0, xe.r)() ? "confirm" : "cancel"
-       });
-       !0 === await ee.getResult() && (0, Le.reloadBloxd)()
+ 
+     function eE(EE) {
+       return lE.h.getKnownKeys(EE)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/195.js` (Changed code · before: `L292-L296` → after: `L89-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359R89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359) · [After (L89-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/195.js#L89-L92) · [Before (L292-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/195.js#L292-L296)

```diff
-         label: Pe,
-         options: Ne,
-         value: Me,
-         onChange: qe,
-         circleInfoText: ye
+         showcase: mE,
+         compact: XE = !1,
+         showsEmptySlots: uE = !1,
+         onPick: pE
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/195.js` (Changed code · before: `L298-L311` → after: `L94-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359) · [After (L94-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/195.js#L94-L127) · [Before (L298-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/195.js#L298-L311)

```diff
-       return (0, ue.jsxs)("div", {
-         className: "SettingBox SegmentedSettingRow",
-         children: [(0, ue.jsxs)("div", {
-           className: "SliderText",
-           children: [Pe, ye && (0, ue.jsx)(Ye.e, {
-             className: "SettingsTextInputCircleInfo",
-             hoverInfo: ye
-           })]
-         }), (0, ue.jsx)(te.d, {
-           ariaLabel: Pe,
-           options: Ne,
-           value: Me,
-           onChange: qe
-         })]
+       const DE = eE(mE);
+       return (0, IE.jsx)("div", {
+         className: OE()("AchievementShowcaseBanner", {
+           Compact: XE
+         }),
+         children: Array.from({
+           length: uE ? UE.c : DE.length
+         }, ((EE, mE) => {
+           const uE = mE < DE.length ? DE[mE] : null,
+             UE = null === uE ? null : lE.h.getDefinition(uE),
+             qE = (0, IE.jsxs)(IE.Fragment, {
+               children: [null !== uE && (0, IE.jsx)(cE, {
+                 achievementKey: uE,
+                 unlockedAt: null
+               }), !XE && UE && (0, IE.jsx)("span", {
+                 className: "AchievementShowcaseSlotTitle",
+ ... (18 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/195.js` (Changed code · before: `L315` → after: `L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359) · [After (L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/195.js#L131) · [Before (L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/195.js#L315)

```diff
-   10265: (ee, Pe, Ne) => {
+   44036: (EE, mE, XE) => {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/195.js` (Changed code · before: `L319-L347` → after: `L136-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359R136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359) · [After (L136-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/195.js#L136-L148) · [Before (L319-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/195.js#L319-L347)

```diff
-     var Me = Ne(64),
-       qe = Ne(2034),
-       ye = Ne(7942),
-       Ye = Ne(437),
-       te = Ne(459),
-       le = Ne(2066),
-       se = Ne(1982),
-       Qe = Ne(2028),
-       xe = Ne(1974),
-       Re = Ne(6617),
-       Le = Ne(1847),
-       me = Ne(2162),
-       he = Ne(4928),
-       ue = Ne(5567),
-       He = Ne(7061),
-       Xe = Ne(1458),
- ... (13 more removed lines; see GitHub link above)
+     XE(41524);
+     var uE = XE(86),
+       OE = XE(41164),
+       pE = XE(1530),
+       lE = XE(44045),
+       UE = XE(44047),
+       DE = XE(44052),
+       qE = XE(1850),
+       CE = XE(43976),
+       IE = XE(44070),
+       cE = XE(1640),
+       LE = XE(41578),
+       ME = XE(1412);
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/195.js` (Changed code · before: `L351-L353` → after: `L152-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359R152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359) · [After (L152-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/195.js#L152-L154) · [Before (L351-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/195.js#L351-L353)

```diff
-         details: Pe,
-         owner: Ne,
-         onChanged: qe
+         player: mE,
+         own: XE,
+         openOnKey: uE
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/195.js` (Changed code · before: `L355-L360` → after: `L156-L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359R156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359) · [After (L156-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/195.js#L156-L169) · [Before (L355-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/195.js#L355-L360)

```diff
-       const {
-         t: Ye
-       } = (0, Fe.D)(), te = (0, Qe.useNavigatePreserveSearch)(), {
-         userContext: le
-       } = (0, Xe.d)(), [Re, Le] = (0, Me.useState)(!1), [me, he] = (0, Me.useState)(null), [ue, He] = (0, Me.useState)(!1), {
-         packId: Ve,
+       const OE = (0, LE.usePlayerAchievements)({
+         ...(0, LE.getPlayerAchievementsRequest)(mE),
+         achAll: !0
+       });
+       return (0, ME.jsx)(AE, {
+         name: mE.name,
+         state: OE,
+         own: XE,
+         openOnKey: uE
+       })
+     }
+ 
+     function AE(EE) {
+       let {
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/195.js` (Changed code · before: `L362-L363` → after: `L171-L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359R171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359) · [After (L171-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/195.js#L171-L173) · [Before (L362-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/195.js#L362-L363)

```diff
-         description: Ze,
-         live: Je
+         state: XE,
+         own: uE = null,
+         openOnKey: OE = null
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/195.js` (Changed code · before: `L365-L400` → after: `L175-L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359R175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359) · [After (L175-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/195.js#L175-L190) · [Before (L365-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/195.js#L365-L400)

```diff
-       async function ve(ee) {
-         let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : qe;
-         Le(!0), he(null);
-         try {
-           await ee(), Pe()
-         } catch (Ne) {
-           console.error("Failed to change a shader pack", Ne), he((0, We.C)(Ne, Ye, "shaderPackListing:ownerActionFailed"))
-         } finally {
-           Le(!1)
-         }
-       }
-       const pe = (0, We.z)(le);
-       return (0, ke.jsxs)("section", {
-         className: "ShaderPackOwnerPanel",
-         children: [(0, ke.jsx)("h2", {
-           className: "ShaderPackSectionTitle",
- ... (20 more removed lines; see GitHub link above)
+       const {
+         t: UE
+       } = (0, pE.F)(), qE = (0, CE.d)(), LE = "loaded" === XE.status ? XE.response : null, eE = (0, DE.g)(LE, uE), {
+         snapshot: AE
+       } = eE, PE = {
+         claims: eE.claims,
+         saveShowcase: eE.saveShowcase,
+         rarities: qE,
+         friends: null
+       };
+       return (0, ME.jsxs)("div", {
+         className: "PlayerAchievementsCabinet",
+         children: [(0, ME.jsx)(cE.b, {
+           children: UE("achievements:playerAchievements", {
+             name: mE
+           })
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/195.js` (Changed code · before: `L402-L507` → after: `L192-L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359R192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359) · [After (L192-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/195.js#L192-L194) · [Before (L402-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/195.js#L402-L507)

```diff
-           className: "ShaderPackOwnerError",
-           children: me
-         }), (0, ke.jsxs)("div", {
-           className: "ShaderPackOwnerActions",
-           children: [(0, ke.jsxs)(xe.Z, {
-             disabled: Re,
-             onClick: () => {
-               !async function() {
-                 const ee = await ze.NotificationProvider.showInputPopup({
-                   title: "shaderPackListing:renameTitle",
-                   initialValue: Se,
-                   maxLength: ye.E,
-                   submitText: "general:save",
-                   validate: ee => ee.trim().length < ye.F ? Ye("shaderPackListing:nameTooShort", {
-                     min: String(ye.F)
-                   }) : null
- ... (90 more removed lines; see GitHub link above)
+           className: "PlayerAchievementsCabinetLevel",
+           children: (0, ME.jsx)(lE.b, {
+             level: AE.level
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/195.js` (Changed code · before: `L512-L520` → after: `L209-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359R209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359) · [After (L209-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/195.js#L209-L215) · [Before (L512-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/195.js#L512-L520)

```diff
-     var ve = Ne(80),
-       pe = Ne(2608),
-       Ae = Ne(1639),
-       ne = Ne(10280),
-       Ue = Ne(1541),
-       we = Ne(10179),
-       Ee = Ne(10177),
-       Te = Ne(10189),
-       oe = Ne(1623);
+     var PE = XE(44002),
+       oE = XE(41531),
+       JE = XE(41565),
+       TE = XE(44062),
+       yE = XE(41582),
+       bE = XE(1991),
+       HE = XE(44075);
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/195.js` (Changed code · before: `L524` → after: `L219-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359R219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359) · [After (L219-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/195.js#L219-L220) · [Before (L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/195.js#L524)

```diff
-         item: Pe
+         claim: mE,
+         onClaim: XE
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/195.js` (Changed code · before: `L527-L535` → after: `L223-L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359R223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359) · [After (L223-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/195.js#L223-L235) · [Before (L527-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/195.js#L527-L535)

```diff
-         t: Ne
-       } = (0, Fe.D)(), [qe] = (0, we.j)(), [Ye, te] = (0, Me.useState)(qe), [le, se] = (0, Me.useState)(!1), [Qe, xe] = (0, Me.useState)(!1), {
-         s3Url: Re
-       } = Ue.clientSideServerUrls, {
-         width: Le,
-         height: me
-       } = ye.w.large, he = (0, ye.z)(Re, Pe, Ye, "large"), {
-         renderVersion: ue
-       } = Pe;
+         t: uE,
+         selectedLanguage: OE
+       } = (0, pE.F)(), lE = OE.code, UE = (0, HE.g)(mE.keys.join()), DE = mE.keys.length, qE = DE > 0, CE = (0, JE.S)(uE, lE, mE.xp);
+       let IE = null;
+       if (mE.inGames > 0) {
+         const EE = {
+           count: mE.inGames.toLocaleString(lE)
+         };
+         IE = null === mE.inGameScope ? uE(qE ? "achievements:profileClaimMoreInGames" : "achievements:profileClaimInGames", EE) : uE(qE ? "achievements:profileClaimMoreInGame" : "achievements:profileClaimInGame", {
+           ...EE,
+           game: (0, JE.w)(uE, mE.inGameScope)
+         })
+       }
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/195.js` (Changed code · before: `L537-L541` → after: `L237-L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359R237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359) · [After (L237-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/195.js#L237-L242) · [Before (L537-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/195.js#L537-L541)

```diff
-         className: "ShaderPackPreviews",
-         children: [(0, ke.jsx)(Te.c, {
-           selected: Ye,
-           onSelect: ee => {
-             te(ee), se(!1)
+         className: "PlayerProfileAchievementsClaim",
+         children: [DE > 0 && (0, ME.jsx)(bE.o, {
+           className: "PlayerProfileAchievementsClaimButton",
+           disabled: UE.claiming,
+           onClick: () => {
+             UE.send((() => XE(mE.keys)))
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/195.js` (Changed code · before: `L543-L597` → after: `L244-L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359R244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359) · [After (L244-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/195.js#L244-L252) · [Before (L543-L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/195.js#L543-L597)

```diff
-           imageUrl: ee => (0, ye.z)(Re, Pe, ee, "thumb")
-         }), (0, ke.jsxs)("div", {
-           className: "ShaderPackPreviewStage",
-           children: [!le && (0, ke.jsxs)(oe.e, {
-             as: "button",
-             level: 3,
-             surface: "raised",
-             type: "button",
-             className: "ShaderPackPreviewMain",
-             title: null === ue ? void 0 : Ne("shaderPackListing:fullSize"),
-             disabled: null === ue,
-             onClick: () => {
-               xe(!0)
-             },
-             children: [(0, ke.jsx)("img", {
-               src: he,
- ... (39 more removed lines; see GitHub link above)
+           children: [1 === DE ? uE("achievements:profileClaimOne") : uE("achievements:profileClaimMany", {
+             count: DE.toLocaleString(lE)
+           }), ...null === CE ? [] : [CE]].join(" \xb7 ")
+         }), UE.failed && (0, ME.jsx)("span", {
+           className: "PlayerProfileAchievementsNote",
+           children: uE("achievements:claimFailed")
+         }), null !== IE && (0, ME.jsx)("span", {
+           className: "PlayerProfileAchievementsNote",
+           children: IE
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/195.js` (Changed code · before: `L604-L607` → after: `L259-L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359R259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359) · [After (L259-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/195.js#L259-L260) · [Before (L604-L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/195.js#L604-L607)

```diff
-         fullUrl: Pe,
-         largeUrl: Ne,
-         alt: qe,
-         onClose: ye
+         player: mE,
+         isOwnProfile: XE
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/195.js` (Changed code · before: `L609-L615` → after: `L262-L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359R262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359) · [After (L262-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/195.js#L262-L278) · [Before (L609-L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/195.js#L609-L615)

```diff
-       const Ye = (0, Me.useRef)(null);
-       return (0, Ae.m)("popup", Ye, ye), (0, Me.useEffect)((() => {
-         function ee(ee) {
-           "Escape" === ee.key && (ee.stopPropagation(), ye())
-         }
-         return window.addEventListener("keydown", ee, !0), () => {
-           window.removeEventListener("keydown", ee, !0)
+       const uE = (0, LE.usePlayerAchievements)((0, LE.getPlayerAchievementsRequest)(mE));
+       return (0, ME.jsx)(zE, {
+         state: uE,
+         isOwnProfile: XE,
+         onClaim: UE.b,
+         onSeeAll: EE => {
+           ! function(EE, mE) {
+             let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+             qE.NotificationProvider.showCustomPopup({
+               body: (0, ME.jsx)(eE, {
+                 player: EE,
+                 own: mE,
+                 openOnKey: XE
+               }),
+               middleScreenPopupClassName: "PlayerAchievementsCabinetPopup"
+             })
+ ... (1 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/195.js` (Changed code · before: `L617-L633` → after: `L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359R280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359) · [After (L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/195.js#L280) · [Before (L617-L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/195.js#L617-L633)

```diff
-       }), [ye]), (0, ve.createPortal)((0, ke.jsxs)("div", {
-         ref: Ye,
-         className: "ShaderPackFullSize",
-         onClick: ye,
-         children: [(0, ke.jsx)("img", {
-           className: "ShaderPackFullSizeImage",
-           src: Pe,
-           alt: qe,
-           draggable: !1,
-           style: {
-             backgroundImage: `url(${Ne})`
-           }
-         }), (0, ke.jsx)(xe.l, {
-           className: "ShaderPackFullSizeClose",
-           onClick: ye
-         })]
- ... (1 more removed lines; see GitHub link above)
+       })
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/195.js` (Changed code · before: `L639-L641` → after: `L286-L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359R286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359) · [After (L286-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/195.js#L286-L289) · [Before (L639-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/195.js#L639-L641)

```diff
-         item: Pe,
-         packUrl: Ne,
-         baselineUrl: qe
+         state: XE,
+         isOwnProfile: uE,
+         onClaim: OE,
+         onSeeAll: lE
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/195.js` (Changed code · before: `L645-L720` → after: `L293-L315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359R293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359) · [After (L293-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/195.js#L293-L315) · [Before (L645-L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/195.js#L645-L720)

```diff
-       } = (0, Fe.D)(), [te, le] = (0, Me.useState)(50), se = (0, Me.useRef)(!1), Qe = (0, Me.useRef)(null), {
-         width: xe,
-         height: Re
-       } = ye.w.large;
- 
-       function Le(ee) {
-         le((Pe => (0, pe.h)(Pe + ee, 0, 100)))
-       }
- 
-       function me(ee) {
-         const Pe = ee.currentTarget.getBoundingClientRect();
-         le((0, pe.h)((ee.clientX - Pe.left) / Pe.width * 100, 0, 100))
-       }
-       return (0, ne.f)(Qe, {
-         adjust: ee => {
-           Le(ee * re)
- ... (60 more removed lines; see GitHub link above)
+       } = (0, pE.F)(), DE = (0, TE.c)(), qE = "loaded" === XE.status ? XE.response.achView : void 0;
+       if (null === qE || qE && !(0, yE.r)(qE, uE)) return null;
+       const CE = "loaded" === XE.status && uE ? XE.response.achOwnClaimable : null;
+       return (0, ME.jsxs)("section", {
+         className: "PlayerProfileAchievements",
+         children: [(0, ME.jsx)("h2", {
+           className: "PlayerProfileAchievementsTitle SmallTextBold",
+           children: UE("achievements:tab")
+         }), "loading" === XE.status && (0, ME.jsx)("div", {
+           className: "PlayerProfileAchievementsLoading"
+         }), "failed" === XE.status && (0, ME.jsx)("div", {
+           className: "PlayerProfileAchievementsNote",
+           children: UE("achievements:loadFailed")
+         }), qE && ((null !== (mE = qE.achXp) && void 0 !== mE ? mE : 0) > 0 || (0, yE.n)(qE) ? (0, ME.jsx)(QE, {
+           view: qE,
+           isOwnProfile: uE,
+ ... (7 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/195.js` (Changed code · before: `L726-L728` → after: `L322-L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359R322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359) · [After (L322-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/195.js#L322-L326) · [Before (L726-L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/195.js#L726-L728)

```diff
-         side: Pe,
-         onClick: Ne,
-         children: Me
+         view: XE,
+         isOwnProfile: UE,
+         claim: DE,
+         onClaim: qE,
+         onSeeAll: CE
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/195.js` (Changed code · before: `L730-L737` → after: `L328-L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359R328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359) · [After (L328-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/195.js#L328-L394) · [Before (L730-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/195.js#L730-L737)

```diff
-       return (0, ke.jsx)("button", {
-         type: "button",
-         className: `ShaderPackStageButton ${Pe}`,
-         onClick: Ne,
-         children: (0, ke.jsx)("span", {
-           className: "ShaderPackStageButtonFace SmallTextBold",
-           children: Me
-         })
+       const {
+         t: IE,
+         selectedLanguage: cE
+       } = (0, pE.F)(), [LE, eE] = (0, uE.useState)(!1), AE = (0, oE.i)(XE.achShowcase), TE = (0, yE.l)(XE), bE = (0, yE.k)(TE.length), HE = (0, yE.d)(XE);
+       return (0, ME.jsxs)("div", {
+         className: "PlayerProfileAchievementsBody",
+         children: [OE.e && (0, ME.jsx)(lE.b, {
+           level: (0, OE.p)(null !== (mE = XE.achXp) && void 0 !== mE ? mE : 0),
+           totalXp: UE ? XE.achXp : void 0
+         }), DE && (0, ME.jsx)(hE, {
+           claim: DE,
+           onClaim: qE
+         }), (AE.length > 0 || UE) && (0, ME.jsxs)("div", {
+           className: "PlayerProfileAchievementsPennant",
+           children: [(0, ME.jsx)(oE.b, {
+             showcase: AE,
+ ... (51 more added lines; see GitHub link above)
```
