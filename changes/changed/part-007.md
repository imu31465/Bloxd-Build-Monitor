# Changed — Bundle Modifications Report (Part 007 / 087)

- **Updated at**: `2026-12-04T01:13 JST`
- **Part**: `7 / 87` (**292** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 006](part-006.md) · [Part 008 →](part-008.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/126.js` (rnibpp.06cc369f → gn1nl.b9ab5dee · continued)

- **File**: `bundles/bloxd.io/chunks/js/126.js` (49 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b)

#### 28. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L1269-L1324` → after: `L221-L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L221-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/126.js#L221-L236) · [Before (L1269-L1324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/126.js#L1269-L1324)

```diff
-                 onClick: () => {
-                   UU.approved && WU(UU.id)
-                 },
-                 children: [null !== yU && (0, eU.jsx)("img", {
-                   src: yU,
-                   alt: UU.name
-                 }), (0, eU.jsx)(DU.L, {
-                   className: "ThumbnailDeleteButton",
-                   onClick: oU => async function(UU, oU) {
-                     UU.stopPropagation();
-                     const yU = await RU.NotificationProvider.showCustomPopup({
-                         body: UU => (0, eU.jsx)(SU, {
-                           imageUrl: iU(oU),
-                           thumbnailName: oU.name,
-                           onClose: oU => {
-                             oU && (IU.current = !0), UU()
- ... (40 more removed lines; see GitHub link above)
+                 name: uU.name,
+                 owner: UU.owner,
+                 category: uU.gameCategory,
+                 ccu: uU.ccu,
+                 favourites: uU.favourites,
+                 discoverability: (0, WU.p)(uU) ? uU : null,
+                 url: (0, hU.s)((0, nU.b)(uU.schematicId))
+               }
+             }
+             const dU = UU.gameNameWithVariation,
+               AU = (0, nU.f)(dU, !0);
+             return {
+               key: dU,
+               position: NU,
+               thumbnail: (0, EU.jsx)(GU.c, {
+                 game: dU
```

#### 29. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L1326-L1393` → after: `L238-L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L238-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/126.js#L238-L252) · [Before (L1326-L1393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/126.js#L1326-L1393)

```diff
-               onClick: () => {
-                 TU && function(UU) {
-                   let {
-                     schematicId: oU,
-                     ownedThumbnailCount: yU,
-                     onThumbnailReady: qU,
-                     onClose: DU
-                   } = UU;
-                   RU.NotificationProvider.showCustomPopup({
-                     body: UU => (0, eU.jsx)(jU, {
-                       schematicId: oU,
-                       ownedThumbnailCount: yU,
-                       onClose: UU,
-                       onThumbnailReady: qU
-                     }),
-                     middleScreenPopupClassName: "SchematicThumbnailPopup",
- ... (52 more removed lines; see GitHub link above)
+               name: (0, hU.r)(dU, aU),
+               owner: null,
+               category: (0, hU.i)(dU),
+               ccu: (0, sU.e)(dU, uU),
+               favourites: null,
+               discoverability: null !== (pU = FU[AU]) && void 0 !== pU ? pU : null,
+               url: (0, hU.s)(AU)
+             }
+           }))
+         }(DU, jU, Uu, (fU - 1) * cU, FU) : [],
+         Fu = !TU && null === lU,
+         tu = !Fu && !TU && 0 === uu.length,
+         au = null !== (uU = null === lU || void 0 === lU ? void 0 : lU.totalPages) && void 0 !== uU ? uU : 1;
+       return (0, EU.jsxs)("div", {
+         className: "StudioPage StudioLeaderboard",
```

#### 30. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L1395-L1396` → after: `L254-L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L254-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/126.js#L254-L282) · [Before (L1395-L1396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/126.js#L1395-L1396)

```diff
-           className: "SectionTitle",
-           children: VU("customTexturePack:customTexturePack")
+           className: "StudioPageHeader",
+           children: (0, EU.jsx)("h1", {
+             className: "StudioPageTitle",
+             children: FU("studio:leaderboard")
+           })
+         }), (0, EU.jsxs)("div", {
+           className: "StudioLeaderboardBanner",
+           children: [!VU && (0, EU.jsx)("div", {
+             children: FU("studio:leaderboardBanner")
+           }), VU && (0, EU.jsx)("div", {
+             children: FU("studio:leaderboardDormantBanner")
+           }), (0, EU.jsx)("div", {
+             children: FU("studio:leaderboardMetricsBanner", {
+               days: ZU
+             })
+           })]
+ ... (13 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L1398-L1403` → after: `L284-L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L284-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/126.js#L284-L286) · [Before (L1398-L1403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/126.js#L1398-L1403)

```diff
-           className: "TexturePackList",
-           children: [(0, eU.jsx)("div", {
-             className: PU()("TexturePack", {
-               Selected: null === MU && !hU,
-               Disabled: !CU
-             }),
+           className: "StudioLeaderboardCategories",
+           children: [(0, EU.jsx)(eU.bb, {
+             active: null === RU,
```

#### 32. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L1405` → after: `L288-L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L288-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/126.js#L288-L292) · [Before (L1405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/126.js#L1405)

```diff
-               CU && (ZU(null), yU(null), TU(null))
+               mU({
+                 scope: MU,
+                 category: null,
+                 page: 1
+               })
```

#### 33. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L1407-L1415` → after: `L294-L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L294-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/126.js#L294-L304) · [Before (L1407-L1415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/126.js#L1407-L1415)

```diff
-             children: (0, eU.jsx)("div", {
-               className: "TexturePackName",
-               children: "No Override"
-             })
-           }), Object.values(oo.r).map((UU => (0, eU.jsx)(qo.h, {
-             id: UU,
-             isSelected: UU === MU,
-             setSelected: KU,
-             disabled: !CU
+             children: FU("studio:leaderboardAllCategories")
+           }), pU.hb.map((UU => (0, EU.jsx)(eU.bb, {
+             active: RU === UU,
+             onClick: () => {
+               mU({
+                 scope: MU,
+                 category: UU,
+                 page: 1
+               })
+             },
+             children: (0, pU.ub)(UU)
```

#### 34. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L1417-L1459` → after: `L306-L352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L306-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/126.js#L306-L352) · [Before (L1417-L1459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/126.js#L1417-L1459)

```diff
-         }), MU === oo.r.CUSTOM && (0, eU.jsx)(Ro.b, {
-           folderName: nU,
-           onTexturePackUpdated: KU,
-           disabled: !CU,
-           maxFileSizeMb: 25,
-           packOwner: "customGame"
-         })]
-       })
-     }
-     var Vo = yU(6545);
- 
-     function ko(UU) {
-       var oU;
-       let {
-         gameCategory: yU,
-         setGameCategory: qU,
- ... (27 more removed lines; see GitHub link above)
+         }), Fu && (0, EU.jsx)("div", {
+           className: "StudioPageLoader AnimFadeIn",
+           children: (0, EU.jsx)(CU.d, {})
+         }), TU && (0, EU.jsx)("div", {
+           className: "StudioPageMessage AnimFadeIn",
+           children: FU("studio:failedToLoadLeaderboard")
+         }), tu && (0, EU.jsx)("div", {
+           className: "StudioPageMessage AnimFadeIn",
+           children: FU("studio:leaderboardEmpty")
+         }), !Fu && !TU && !tu && (0, EU.jsx)("div", {
+           className: "StudioLeaderboardTableScroll AnimFadeIn",
+           children: (0, EU.jsx)(qU.e, {
+             className: "StudioTable",
+             columns: [{
+               key: "position",
+               header: "#"
+ ... (31 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L1461` → after: `L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/126.js#L354) · [Before (L1461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/126.js#L1461)

```diff
-                 qU(UU)
+                 aU(UU.url)
```

#### 36. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L1463-L1507` → after: `L356-L380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L356-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/126.js#L356-L380) · [Before (L1463-L1507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/126.js#L1463-L1507)

```diff
-               children: (0, pU.pb)(UU)
-             }, UU)))
-           })
-         })]
-       })
-     }
-     var Mo = yU(6416);
- 
-     function Zo(UU) {
-       let {
-         editor: oU,
-         onClose: yU
-       } = UU;
-       const {
-         t: qU
-       } = (0, kU.J)(), {
- ... (29 more removed lines; see GitHub link above)
+               children: [(0, EU.jsx)(QU, {
+                 position: UU.position
+               }), (0, EU.jsx)("td", {
+                 children: (0, EU.jsx)(GU.d, {
+                   thumbnail: UU.thumbnail,
+                   name: UU.name
+                 })
+               }), (0, EU.jsxs)("td", {
+                 className: "StudioLeaderboardOwner",
+                 children: [null === UU.owner && "-", null !== UU.owner && (0, EU.jsx)(LU.d, {
+                   playerSocialPreview: UU.owner,
+                   showLocation: !1,
+                   opensProfileCard: !1
+                 })]
+               }), null === RU && (0, EU.jsx)("td", {
+                 children: (0, pU.ub)(UU.category)
+ ... (9 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L1542` → after: `L408-L409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L408-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/126.js#L408-L409) · [Before (L1542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/126.js#L1542)

```diff
-         editor: oU
+         thumbnail: uU,
+         name: FU
```

#### 38. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L1544-L1577` → after: `L411-L418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L411-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/126.js#L411-L418) · [Before (L1544-L1577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/126.js#L1544-L1577)

```diff
-       const {
-         t: yU
-       } = (0, kU.J)(), {
-         schematicData: qU,
-         formEnabled: RU,
-         hasUnsavedChanges: VU,
-         publishSuspendedUntil: TU
-       } = oU, hU = (0, xU.e)(), PU = !0 === qU.gamePublished ? TU : null, pU = RU && VU && null === PU;
-       return (0, eU.jsxs)("footer", {
-         className: "SchematicPageFooter",
-         children: [null !== PU && (0, eU.jsx)("div", {
-           className: "SchematicPageFooterNotice",
-           children: hU(PU)
-         }), RU && VU && null === PU && (0, eU.jsxs)("div", {
-           className: "SchematicPageFooterStatus",
-           children: [(0, eU.jsx)("span", {
- ... (18 more removed lines; see GitHub link above)
+       return (0, aU.jsxs)("div", {
+         className: "StudioTableGameCell",
+         children: [(0, aU.jsx)("div", {
+           className: "StudioTableThumbnail",
+           children: uU
+         }), (0, aU.jsx)("span", {
+           className: "StudioTableGameName",
+           children: FU
```

#### 39. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L1584-L1588` → after: `L425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/126.js#L425) · [Before (L1584-L1588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/126.js#L1584-L1588)

```diff
-         schematic: oU,
-         onSchematicUpdate: yU,
-         onClose: RU,
-         inSourceWorld: VU,
-         presetGameCategory: MU
+         game: uU
```

#### 40. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L1590-L1624` → after: `L427-L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L427-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/126.js#L427-L430) · [Before (L1590-L1624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/126.js#L1590-L1624)

```diff
-       const {
-         t: ZU
-       } = (0, kU.J)();
- 
-       function nU() {
-         null === RU || void 0 === RU || RU()
-       }
-       const TU = (0, Vo.b)(oU, {
-         onNavigateAway: nU,
-         inSourceWorld: VU,
-         presetGameCategory: MU
-       });
-       return (0, qU.useEffect)((() => {
-         null === yU || void 0 === yU || yU(TU.schematicData)
-       }), [TU.schematicData, yU]), (0, eU.jsxs)("div", {
-         className: "SchematicPage SchematicPagePopupVariant",
- ... (19 more removed lines; see GitHub link above)
+       return (0, aU.jsx)("img", {
+         className: "StudioTableThumbnailImage",
+         src: (0, tU.p)(uU),
+         alt: ""
```

#### 41. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L1627-L1647` → after: `L433-L441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L433-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/126.js#L433-L441) · [Before (L1627-L1647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/126.js#L1627-L1647)

```diff
- 
-     function ho(UU) {
-       let {
-         schematic: oU,
-         onSchematicUpdate: yU,
-         onClose: qU,
-         inSourceWorld: DU,
-         presetGameCategory: VU
-       } = UU;
-       RU.NotificationProvider.showCustomPopup({
-         body: UU => (0, eU.jsx)(To, {
-           schematic: oU,
-           onSchematicUpdate: yU,
-           onClose: UU,
-           inSourceWorld: DU,
-           presetGameCategory: VU
- ... (5 more removed lines; see GitHub link above)
+   },
+   8084: (UU, uU, FU) => {
+     FU.d(uU, {
+       e: () => tU
+     });
+     const tU = {
+       1: FU(8091),
+       2: FU(8098),
+       3: FU(8106)
```

#### 42. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L1650` → after: `L444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/126.js#L444) · [Before (L1650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/126.js#L1650)

```diff
-   6414: (UU, oU, yU) => {
+   6522: (UU, uU, FU) => {
```

#### 43. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L1654` → after: `L448-L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L448-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/126.js#L448-L449) · [Before (L1654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/126.js#L1654)

```diff
-     var qU = yU(1350),
+     var tU = FU(55),
+       aU = FU(1331),
```

#### 44. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L1667-L1669` → after: `L455-L459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L455-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/126.js#L455-L459) · [Before (L1667-L1669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/126.js#L1667-L1669)

```diff
-         editor: oU,
-         className: yU,
-         publishRefusal: qU = null
+         columns: uU,
+         rows: FU,
+         getRowKey: aU,
+         renderRow: nU,
+         className: NU
```

#### 45. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L1671-L1699` → after: `L461-L467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L461-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/126.js#L461-L467) · [Before (L1671-L1699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/126.js#L1671-L1699)

```diff
-       const {
-         t: PU
-       } = (0, DU.J)(), {
-         schematicData: pU,
-         formEnabled: mU,
-         publishFormEnabled: CU,
-         publishSuspendedUntil: wU
-       } = oU, KU = !mU || !CU, FU = (0, TU.e)();
-       return (0, hU.jsxs)("div", {
-         className: RU()("PublishButtonContainer", yU),
-         children: [oU.canEditSourceWorld && (0, hU.jsxs)(kU.e, {
-           onClick: oU.editSourceWorld,
-           disabled: KU,
-           children: [(0, hU.jsx)(VU.c, {
-             name: "edit"
-           }), " ", PU("worldBuilder:editSourceWorld")]
- ... (13 more removed lines; see GitHub link above)
+       return (0, pU.jsxs)("table", {
+         className: gU()("Table", NU),
+         children: [(0, pU.jsx)("thead", {
+           children: (0, pU.jsx)("tr", {
+             children: uU.map((UU => (0, pU.jsx)("th", {
+               children: UU.header
+             }, UU.key)))
```

#### 46. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L1701-L1729` → after: `L469-L472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L469-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/126.js#L469-L472) · [Before (L1701-L1729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/126.js#L1701-L1729)

```diff
-         }), !0 === pU.gamePublished && (0, hU.jsxs)(hU.Fragment, {
-           children: [(0, hU.jsx)(MU.h, {
-             tooltipInner: (0, hU.jsx)("div", {
-               className: "PublishButtonTooltip",
-               children: PU("worldBuilder:unpublishAsGameDescription")
-             }),
-             children: (0, hU.jsxs)(kU.L, {
-               onClick: oU.unpublishSchematic,
-               disabled: KU,
-               children: [(0, hU.jsx)(VU.c, {
-                 name: "rocket-launch"
-               }), " ", PU("worldBuilder:unpublishAsGame"), " ", (0, hU.jsx)(VU.c, {
-                 name: "info-circle"
-               })]
-             })
-           }), (0, hU.jsxs)(kU.e, {
- ... (13 more removed lines; see GitHub link above)
+         }), (0, pU.jsx)("tbody", {
+           children: FU.map(((UU, uU) => (0, pU.jsx)(tU.Fragment, {
+             children: nU(UU, uU)
+           }, aU(UU))))
```

#### 47. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L1734-L1758` → after: `L477-L479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L477-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/126.js#L477-L479) · [Before (L1734-L1758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/126.js#L1734-L1758)

```diff
-   6475: (UU, oU, yU) => {
-     yU.d(oU, {
-       c: () => VU,
-       d: () => DU
-     });
-     var qU = yU(1449),
-       RU = yU(1860);
-     async function DU(UU, oU) {
-       try {
-         return await RU.b.getGame(UU, oU, !0)
-       } catch (yU) {
-         if ((0, RU.d)(yU)) throw yU;
-         return console.error("Failed to get game, asking again", yU), await RU.b.getGame(UU, oU, !0)
-       }
-     }
-     async function VU(UU) {
- ... (9 more removed lines; see GitHub link above)
+   6510: () => {},
+   8091: UU => {
+     UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGVJREFUGJVjYKAZ4LF0YGBgYPiPhrErsn9/8v/Tv5//P/37+b/9+5NYFaMowqaYCaby2Z4fDAwMDAwO684xOKw7hyLGwMDAwIhmKlxSyoWD4aCgOVwNskK4YgYGBhRFuAB2HxMLAPX+QYFf3uJZAAAAAElFTkSuQmCC"
```

#### 48. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L1760-L1991` → after: `L481-L482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L481-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/126.js#L481-L482) · [Before (L1760-L1991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/126.js#L1760-L1991)

```diff
-   6431: (UU, oU, yU) => {
-     yU.d(oU, {
-       c: () => kU,
-       d: () => MU,
-       e: () => ZU
-     });
-     var qU = yU(68),
-       RU = yU(1860),
-       DU = yU(1440),
-       VU = yU(1369);
- 
-     function kU() {
-       let UU = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
-       const {
-         userContext: oU
-       } = (0, VU.c)(), [yU, DU] = (0, qU.useState)((() => ({
- ... (216 more removed lines; see GitHub link above)
+   8098: UU => {
+     UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAKhJREFUOI1jYBhxgJGQAntrHgYGBgaGg0e//EcWDw0NZWRgYGBYvXo1inom6rkNAjBciMtFv18bQhhCEBexMqtgdSlNXYjXRbgAzKUws6juQhZ0AUIu+7HWA6+BtA9DuAthLtr/GatG3rA7WM2iXRiG+AkwMjAwMLCKnsfqUnQX2Whx … [truncated]
```

#### 49. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L1993` → after: `L484-L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L484-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/126.js#L484-L486) · [Before (L1993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/126.js#L1993)

```diff
-   6409: () => {}
+   8106: UU => {
+     UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAK9JREFUOI3l0zEKwjAYhuE3QY+hWEWQ4lwovYE4WY+pDg7iBURwlrYgWtGD1EGCtk3aJZn6jV9+fh5CAp2LaBuY+zMArklW/PfreCUANttdaV7as31TE5pEyf0BwNQbAdCXUit1KmwUmaKkapd1Ya9atMn2h2PjQvdClVv+BCBNM+15 … [truncated]
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/127.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/127.js` (26 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009)

#### 1. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/127.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/127.js#L4)

```diff
-   39072: (UU, oU, yU) => {
+   6513: (UU, uU, FU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/127.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/127.js#L6)

```diff
-       d: () => MU
+       b: () => WU
```

#### 3. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/127.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/127.js#L8)

```diff
-     var qU = yU(1350),
+     var tU = FU(1331),
```

#### 4. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10-L11` → after: `L10-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/127.js#L10-L15) · [Before (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/127.js#L10-L11)

```diff
-       DU = yU(68),
-       VU = yU(5951),
+       gU = FU(1712),
+       pU = FU(1811),
+       nU = FU(5548),
+       NU = FU(147),
+       dU = FU(4473),
+       AU = FU(5575),
```

#### 5. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L16-L17` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/127.js#L20) · [Before (L16-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/127.js#L16-L17)

```diff
-         locked: oU,
-         children: yU
+         game: uU
```

#### 6. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L19-L28` → after: `L22-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L22-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/127.js#L22-L43) · [Before (L19-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/127.js#L19-L28)

```diff
-       const qU = (0, DU.useRef)(null),
-         MU = (0, VU.g)(qU, "y");
-       return (0, kU.jsx)("div", {
-         ref: qU,
-         className: RU()("CreateCustomLobbyBody", {
-           CreateCustomLobbyBodyMoreAbove: MU.before,
-           CreateCustomLobbyBodyMoreBelow: MU.after
-         }),
-         "data-pad-ignore": oU || void 0,
-         children: yU
+       const FU = (0, NU.is99NightsCrazyGamesBundle)() ? "large" : "small",
+         tU = (0, dU.f)(uU, FU),
+         WU = (0, nU.g)(tU),
+         KU = void 0 !== WU.blurhash;
+       return (0, oU.jsxs)("div", {
+         className: "SchematicImageContainer",
+         children: [WU.isLoading && !KU && (0, oU.jsx)(pU.d, {
+           loaderType: "Secondary"
+         }), !WU.failed && (null !== WU.src || KU) && (0, oU.jsx)("div", {
+           className: aU()("SchematicImage", AU.f, {
+             SchematicImageFadeIn: WU.fadeIn && !KU
+           }),
+           style: (0, AU.d)(WU),
+           children: (0, oU.jsx)(AU.c, {
+             image: WU
+           })
+ ... (6 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L32-L34` → after: `L47-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/127.js#L47-L49) · [Before (L32-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/127.js#L32-L34)

```diff
-   39361: (UU, oU, yU) => {
-     yU.r(oU), yU.d(oU, {
-       showFirstWorldSetupPopup: () => mU
+   6650: (UU, uU, FU) => {
+     FU.d(uU, {
+       b: () => eU
```

#### 8. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L36-L47` → after: `L51-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L51-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/127.js#L51-L62) · [Before (L36-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/127.js#L36-L47)

```diff
-     yU(6409), yU(39050);
-     var qU = yU(5995),
-       RU = yU(68),
-       DU = yU(5962),
-       VU = yU(1440),
-       kU = yU(1687),
-       MU = yU(39072),
-       ZU = yU(6412),
-       nU = yU(1799),
-       TU = yU(2695),
-       hU = yU(39064),
-       PU = yU(5989),
+     var tU = FU(55),
+       aU = FU(1331),
+       gU = FU.n(aU),
+       pU = FU(6583),
+       nU = FU(1811),
+       NU = FU(1424),
+       dU = FU(5147),
+       AU = FU(5307),
+       oU = FU(1712),
+       WU = FU(5154),
+       KU = FU(6653),
+       xU = FU(6655),
```

#### 9. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L70-L75` → after: `L67-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L67-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/127.js#L67-L71) · [Before (L70-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/127.js#L70-L75)

```diff
-         flow: oU,
-         close: yU,
-         onCreating: kU,
-         onCreated: mU,
-         onFailedClosed: CU,
-         join: wU
+         folderName: uU,
+         onTexturePackUpdated: aU,
+         disabled: eU = !1,
+         maxFileSizeMb: bU,
+         packOwner: qU
```

#### 10. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L79-L95` → after: `L75-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L75-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/127.js#L75-L111) · [Before (L79-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/127.js#L79-L95)

```diff
-       } = (0, VU.J)(), [FU, eU] = (0, RU.useState)(qU.u), [lU, sU] = (0, RU.useState)(!1), [rU, aU] = (0, RU.useState)(""), OU = (0, TU.e)();
-       (0, RU.useEffect)((() => {
-         (0, PU.l)()
-       }), []);
-       const JU = UU => ({
-         isEnabled: () => FU.plugins[UU],
-         KJ: oU => {
-           (0, PU.h)({
-             plugin: UU,
-             enabled: oU
-           }), eU({
-             ...FU,
-             plugins: {
-               ...FU.plugins,
-               [UU]: oU
-             }
- ... (1 more removed lines; see GitHub link above)
+       } = (0, NU.C)(), [vU, iU] = (0, tU.useState)(!1), [sU, GU] = (0, tU.useState)(null), [PU, hU] = (0, tU.useState)(null), EU = (0, tU.useRef)(null);
+       async function yU(UU) {
+         iU(!0);
+         try {
+           const uU = await (0, dU.p)(UU);
+           if ("customGame" === qU && (0, AU.j)(uU)) return void GU(CU(AU.d));
+           if (void 0 !== bU) {
+             const UU = JSON.stringify(uU).length / 1048576;
+             if (UU > bU) return void GU(CU("customTexturePack:packTooBig", {
+               size: UU.toFixed(1),
+               max: bU
+             }))
+           }
+           GU(null), hU(null), aU(uU), EU.current = uU,
+             function(UU, uU) {
+               const tU = UU.modelOverrides;
+ ... (21 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L99-L142` → after: `L127-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L127-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/127.js#L127-L164) · [Before (L99-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/127.js#L99-L142)

```diff
-         className: "CreateCustomLobby",
-         children: [(0, pU.jsx)("div", {
-           className: "CreateCustomLobbyTitleContainer",
-           children: (0, pU.jsx)("div", {
-             className: "CreateCustomLobbyTitle",
-             children: KU("homePage:myWorld")
-           })
-         }), (0, pU.jsx)(MU.d, {
-           locked: lU,
-           children: (0, pU.jsxs)("div", {
-             className: "CreateCustomLobbyFields",
-             children: [(0, pU.jsx)(hU.b, {
-               value: FU.defaultGamemode,
-               onChange: UU => {
-                 (0, qU.y)(UU) && UU !== FU.defaultGamemode && ((0, PU.h)({
-                   defaultGamemode: UU
- ... (28 more removed lines; see GitHub link above)
+         className: "CustomTexturePackContainer",
+         children: [(0, LU.jsxs)("div", {
+           className: "CustomTextureWarning",
+           children: [CU("settingsMenu:customTextureWarning"), ".", (0, LU.jsx)("br", {}), CU("settingsMenu:viewDocumentation"), ":", " ", (0, LU.jsx)("a", {
+             href: "https://github.com/Bloxdy/texturePacks",
+             target: "_blank",
+             rel: "noreferrer",
+             children: "github.com/Bloxdy/texturePacks"
+           })]
+         }), sU && (0, LU.jsxs)("div", {
+           className: "CustomTextureError",
+           children: [CU("general:error"), ": ", sU]
+         }), PU && (0, LU.jsx)("div", {
+           className: "CustomTextureError",
+           children: PU
+         }), (0, LU.jsxs)("div", {
+ ... (22 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L144-L164` → after: `L166-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L166-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/127.js#L166-L181) · [Before (L144-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/127.js#L144-L164)

```diff
-           })
-         }), (0, pU.jsxs)("div", {
-           className: "CreateCustomLobbyFooter",
-           children: [(0, pU.jsx)(nU.l, {
-             className: "CreateCustomLobbyButton",
-             padDefaultFocus: !0,
-             loading: lU,
-             onClick: () => {
-               oU.requested = !0, sU(!0), kU(!0), aU(""), (0, PU.k)(FU), DU.d.createPersonalWorld(FU).then((UU => {
-                 kU(!1);
-                 const qU = mU(UU);
-                 !oU.closed && OU.current ? (yU(), wU(UU)) : qU || (0, PU.g)()
-               }), (UU => {
-                 if (console.error("Failed to create personal world:", UU), kU(!1), oU.requested = !1, oU.closed || !OU.current) return (0, PU.g)(), void CU(UU);
-                 aU(UU.message), sU(!1)
-               }))
- ... (5 more removed lines; see GitHub link above)
+           }), !vU && (JU || !uU) && (0, LU.jsxs)(LU.Fragment, {
+             children: [(0, LU.jsx)("div", {
+               className: "CustomTextureFolderUploadIcon",
+               children: (0, LU.jsx)(oU.c, {
+                 name: "up-from-bracket"
+               })
+             }), (0, LU.jsx)("div", {
+               className: "CustomTextureFolderUploadInstructions",
+               children: CU((0, xU.g)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
+             })]
+           }), !vU && (0, LU.jsx)(xU.e, {
+             disabled: eU,
+             openFolderPicker: SU,
+             onFiles: UU => {
+               yU(UU)
+             }
```

#### 13. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L170` → after: `L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/127.js#L187) · [Before (L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/127.js#L170)

```diff
-   6412: (UU, oU, yU) => {
+   6655: (UU, uU, FU) => {
```

#### 14. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L172` → after: `L189-L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L189-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/127.js#L189-L190) · [Before (L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/127.js#L172)

```diff
-       c: () => ZU
+       e: () => AU,
+       g: () => dU
```

#### 15. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L174-L177` → after: `L192-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L192-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/127.js#L192-L196) · [Before (L174-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/127.js#L174-L177)

```diff
-     var qU = yU(1350),
-       RU = yU.n(qU),
-       DU = yU(5995),
-       VU = yU(1440),
+     var tU = FU(55),
+       aU = FU(1796),
+       gU = FU(1424),
+       pU = FU(101),
+       nU = FU(5112),
```

#### 16. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L179-L182` → after: `L198-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L198-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/127.js#L198-L204) · [Before (L179-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/127.js#L179-L182)

```diff
-     const MU = [...DU.l, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];
- 
-     function ZU(UU) {
-       const {
+ 
+     function dU() {
+       return !(0, pU.isMobile)()
+     }
+ 
+     function AU(UU) {
+       let {
```

#### 17. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L184-L216` → after: `L206-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L206-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/127.js#L206-L207) · [Before (L184-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/127.js#L184-L216)

```diff
-         hideWrapper: yU
-       } = UU, {
-         t: qU
-       } = (0, VU.J)(), ZU = UU.advancedMode ? MU.map((oU => [oU, UU.callbacks[oU]])) : DU.l.map((oU => [oU, UU.callbacks[oU]])), TU = (0, kU.jsx)("div", {
-         className: RU()("PluginsGrid", {
-           SectionBody: !yU
-         }),
-         children: ZU.map((UU => {
-           let [yU, qU] = UU;
-           return (0, kU.jsx)(nU, {
-             plugin: yU,
-             callbacks: qU,
-             disabled: oU
-           }, yU)
-         }))
-       });
- ... (17 more removed lines; see GitHub link above)
+         openFolderPicker: FU,
+         onFiles: pU
```

#### 18. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L220` → after: `L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/127.js#L211) · [Before (L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/127.js#L220)

```diff
-       } = (0, VU.J)(), ZU = yU();
+       } = (0, gU.C)(), oU = (0, tU.useRef)(null);
```

#### 19. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L222-L224` → after: `L213-L272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L213-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/127.js#L213-L272) · [Before (L222-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/127.js#L222-L224)

```diff
-         className: RU()("PluginCard", {
-           PluginCardEnabled: ZU,
-           PluginCardDisabledForm: DU
+         className: "PackPickButtons",
+         "data-pad-mouse-only": !0,
+         children: [(0, NU.jsx)("input", {
+           ref: oU,
+           type: "file",
+           accept: ".zip,application/zip",
+           hidden: !0,
+           onChange: function(UU) {
+             const uU = Array.from(UU.target.files);
+             UU.target.value = "", pU(uU)
+           }
+         }), dU() && (0, NU.jsx)(aU.f, {
+           disabled: uU,
+           onClick: FU,
+           children: AU("general:chooseFolder")
+         }), (0, NU.jsx)(aU.f, {
+ ... (44 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L231-L244` → after: `L277-L295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L277-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/127.js#L277-L295) · [Before (L231-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/127.js#L231-L244)

```diff
-         children: [(0, kU.jsx)("div", {
-           className: "PluginCardIcon",
-           children: (0, kU.jsx)("img", {
-             src: `/textures/games/classic/customGames/${oU}.png`,
-             alt: oU
-           })
-         }), (0, kU.jsxs)("div", {
-           className: "PluginCardBody",
-           children: [(0, kU.jsx)("div", {
-             className: "PluginCardTitle",
-             children: MU(TU[oU])
-           }), (0, kU.jsx)("div", {
-             className: "PluginCardDescription",
-             children: MU(hU[oU])
+         children: [(0, KU.jsxs)("div", {
+           className: "CheckboxInputAndText",
+           children: [(0, KU.jsx)("label", {
+             className: "CheckboxClickableLabel",
+             children: (0, KU.jsx)(gU.d, {
+               className: "SettingsCheckbox",
+               checked: tU,
+               disabled: NU,
+               onChange: () => {}
+             })
+           }), (0, KU.jsxs)("div", {
+             className: "CheckboxText",
+             children: [uU, aU && (0, KU.jsx)("span", {
+               onClick: UU => UU.stopPropagation(),
+               children: (0, KU.jsx)(pU.b, {
+                 className: "SettingsTextInputCircleInfo",
+ ... (3 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L246-L248` → after: `L297-L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L297-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/127.js#L297-L299) · [Before (L246-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/127.js#L246-L248)

```diff
-         }), (0, kU.jsx)("span", {
-           className: "PluginCardToggleLabel",
-           children: MU(ZU ? "general:on" : "general:off")
+         }), AU && (0, KU.jsx)("div", {
+           className: "SettingNote",
+           children: AU
```

#### 22. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L252-L259` → after: `L303-L728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L303-L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/127.js#L303-L728) · [Before (L252-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/127.js#L252-L259)

```diff
-     const TU = {
-         fallDamage: "classic:enableFallDamage",
-         tpRequests: "classic:enableTpRequests",
-         spawnProtection: "classic:enableSpawnProtection",
-         spawnReset: "classic:enableSpawnReset",
-         smpMarketplace: "classic:enableSmpMarketplace",
-         survivalGuns: "classic:enableSurvivalGuns",
-         dayNight: "classic:enableDayNight"
+ 
+     function LU(UU) {
+       let {
+         name: uU,
+         onChange: FU,
+         min: aU,
+         max: gU,
+         step: nU,
+         initValue: NU,
+         circleInfoText: AU,
+         format: oU,
+         className: WU,
+         padStep: xU,
+         disabled: LU = !1,
+         selectableMax: eU,
+         cappedNote: bU,
+ ... (410 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L261-L268` → after: `L730-L746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L730-L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/127.js#L730-L746) · [Before (L261-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/127.js#L261-L268)

```diff
-       hU = {
-         fallDamage: "classic:enableFallDamageDescription",
-         tpRequests: "classic:enableTpRequestsDescription",
-         spawnProtection: "classic:enableSpawnProtectionDescription",
-         spawnReset: "classic:enableSpawnResetDescription",
-         smpMarketplace: "classic:enableSmpMarketplaceDescription",
-         survivalGuns: "classic:enableSurvivalGunsDescription",
-         dayNight: "classic:enableDayNightDescription"
+       pU = (UU, uU) => {
+         const FU = (0, tU.useRef)(uU);
+         FU.current = uU, (0, tU.useEffect)((() => {
+           if (UU.current) return ((UU, uU) => (aU.set(UU, uU), () => {
+             aU.get(UU) === uU && aU.delete(UU)
+           }))(UU.current, {
+             adjust: UU => {
+               FU.current.adjust(UU)
+             },
+             setFraction: UU => {
+               FU.current.setFraction(UU)
+             },
+             endDrag: () => {
+               FU.current.endDrag()
+             }
+           })
+ ... (1 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L271` → after: `L749-L779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L749-L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/127.js#L749-L779) · [Before (L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/127.js#L271)

```diff
-   39064: (UU, oU, yU) => {
+   6665: (UU, uU, FU) => {
+     function tU(UU, uU) {
+       return pU(UU, uU)
+     }
+ 
+     function aU(UU, uU) {
+       return pU(gU(UU), gU(uU))
+     }
+ 
+     function gU(UU) {
+       var uU, FU, tU, aU, gU;
+       return {
+         textureOverrides: null !== (uU = UU.textureOverrides) && void 0 !== uU ? uU : {},
+         modelOverrides: null !== (FU = UU.modelOverrides) && void 0 !== FU ? FU : {},
+         skyBoxes: null !== (tU = UU.skyBoxes) && void 0 !== tU ? tU : {},
+         customCss: null !== (aU = UU.customCss) && void 0 !== aU ? aU : {
+ ... (15 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L273` → after: `L781-L787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L781-L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/127.js#L781-L787) · [Before (L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/127.js#L273)

```diff
-       b: () => ZU,
+       d: () => aU,
+       e: () => tU
+     })
+   },
+   6661: (UU, uU, FU) => {
+     FU.d(uU, {
+       e: () => pU,
```

#### 26. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L276-L361` → after: `L790-L803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L790-L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/127.js#L790-L803) · [Before (L276-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/127.js#L276-L361)

```diff
-     yU(68);
-     var qU = yU(1350),
-       RU = yU.n(qU),
-       DU = yU(5995),
-       VU = yU(390),
-       kU = yU(1440),
-       MU = yU(1548);
- 
-     function ZU(UU) {
-       let {
-         value: oU,
-         onChange: yU,
-         showAll: qU,
-         disabled: ZU = !1
-       } = UU;
-       const {
- ... (70 more removed lines; see GitHub link above)
+     var tU = FU(2769),
+       aU = FU(6665);
+     let gU = null;
+ 
+     function pU(UU) {
+       gU = {
+         pack: UU.metaData.id === tU.c ? null : UU
+       }
+     }
+ 
+     function nU(UU) {
+       return !(null === gU || !(0, aU.e)(gU.pack, UU)) && (gU = null, !0)
+     }
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/128.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/128.js` (55 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf)

#### 1. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L4-L19` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/128.js#L4) · [Before (L4-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/128.js#L4-L19)

```diff
-   6466: (UU, oU) => {
-     oU.d = function(UU, oU) {
-       if (UU && oU) {
-         var yU = Array.isArray(oU) ? oU : oU.split(","),
-           qU = UU.name || "",
-           RU = (UU.type || "").toLowerCase(),
-           DU = RU.replace(/\/.*$/, "");
-         return yU.some((function(UU) {
-           var oU = UU.trim().toLowerCase();
-           return "." === oU.charAt(0) ? qU.toLowerCase().endsWith(oU) : oU.endsWith("/*") ? DU === oU.replace(/\/.*$/, "") : RU === oU
-         }))
-       }
-       return !0
-     }
-   },
-   6440: (UU, oU, yU) => {
+   6548: (UU, uU, FU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L21` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/128.js#L6-L8) · [Before (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/128.js#L21)

```diff
-       e: () => Po
+       c: () => oU,
+       f: () => AU,
+       j: () => WU
```

#### 3. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L23-L25` → after: `L10-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L10-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/128.js#L10-L17) · [Before (L23-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/128.js#L23-L25)

```diff
-     var qU = yU(68),
-       RU = yU(6446),
-       DU = yU.n(RU);
+     FU(6551);
+     var tU = FU(1424),
+       aU = FU(1331),
+       gU = FU.n(aU),
+       pU = FU(1679),
+       nU = (FU(55), FU(5834)),
+       NU = FU(1712),
+       dU = FU(1548);
```

#### 4. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L27-L52` → after: `L19-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L19-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/128.js#L19-L51) · [Before (L27-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/128.js#L27-L52)

```diff
-     function VU(UU, oU, yU, qU) {
-       return new(yU || (yU = Promise))((function(RU, DU) {
-         function VU(UU) {
-           try {
-             MU(qU.next(UU))
-           } catch (oU) {
-             DU(oU)
-           }
-         }
- 
-         function kU(UU) {
-           try {
-             MU(qU.throw(UU))
-           } catch (oU) {
-             DU(oU)
-           }
- ... (10 more removed lines; see GitHub link above)
+     function AU(UU) {
+       let {
+         children: uU,
+         label: FU,
+         className: aU,
+         circleInfoText: nU,
+         disabled: AU,
+         onLabelClick: oU
+       } = UU;
+       const {
+         t: WU
+       } = (0, tU.C)(), KU = (0, dU.jsxs)("div", {
+         className: gU()("Label", {
+           ClickableLabel: void 0 !== oU
+         }),
+         onClick: oU,
+ ... (17 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L55-L60` → after: `L54-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L54-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/128.js#L54-L65) · [Before (L55-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/128.js#L55-L60)

```diff
-     function kU(UU, oU) {
-       var yU, qU, RU, DU, VU = {
-         label: 0,
-         sent: function() {
-           if (1 & RU[0]) throw RU[1];
-           return RU[1]
+     function oU(UU) {
+       let {
+         checked: uU,
+         setChecked: FU,
+         disabled: tU = !1
+       } = UU;
+       return (0, dU.jsx)("div", {
+         className: "OtherInput ClickableOtherInput",
+         "data-pad-focusable": !0,
+         "aria-disabled": tU || void 0,
+         onClick: UU => {
+           tU || FU(!uU)
```

#### 6. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L62-L128` → after: `L67-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L67-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/128.js#L67-L74) · [Before (L62-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/128.js#L62-L128)

```diff
-         trys: [],
-         ops: []
-       };
-       return DU = {
-         next: kU(0),
-         throw: kU(1),
-         return: kU(2)
-       }, "function" === typeof Symbol && (DU[Symbol.iterator] = function() {
-         return this
-       }), DU;
- 
-       function kU(kU) {
-         return function(MU) {
-           return function(kU) {
-             if (yU) throw new TypeError("Generator is already executing.");
-             for (; DU && (DU = 0, kU[0] && (VU = 0)), VU;) try {
- ... (51 more removed lines; see GitHub link above)
+         children: (0, dU.jsx)(nU.d, {
+           checked: uU,
+           onChange: UU => {
+             FU(UU.target.checked)
+           },
+           disabled: tU
+         })
+       })
```

#### 7. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L132-L151` → after: `L77-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L77-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/128.js#L77-L98) · [Before (L132-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/128.js#L132-L151)

```diff
-     function MU(UU, oU) {
-       var yU = "function" === typeof Symbol && UU[Symbol.iterator];
-       if (!yU) return UU;
-       var qU, RU, DU = yU.call(UU),
-         VU = [];
-       try {
-         for (;
-           (void 0 === oU || oU-- > 0) && !(qU = DU.next()).done;) VU.push(qU.value)
-       } catch (kU) {
-         RU = {
-           error: kU
-         }
-       } finally {
-         try {
-           qU && !qU.done && (yU = DU.return) && yU.call(DU)
-         } finally {
- ... (4 more removed lines; see GitHub link above)
+     function WU(UU) {
+       let {
+         checked: uU,
+         setChecked: FU,
+         disabled: tU
+       } = UU;
+       return (0, dU.jsx)("div", {
+         className: gU()("SwitchContainer", {
+           SwitchContainerDisabled: tU
+         }),
+         onClick: () => {
+           tU || FU(!uU)
+         },
+         children: (0, dU.jsx)(nU.d, {
+           className: "SwitchCheckbox",
+           checked: uU,
+ ... (6 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L154-L157` → after: `L112-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L112-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/128.js#L112-L137) · [Before (L154-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/128.js#L154-L157)

```diff
-     function ZU(UU, oU, yU) {
-       if (yU || 2 === arguments.length)
-         for (var qU, RU = 0, DU = oU.length; RU < DU; RU++) !qU && RU in oU || (qU || (qU = Array.prototype.slice.call(oU, 0, RU)), qU[RU] = oU[RU]);
-       return UU.concat(qU || Array.prototype.slice.call(oU))
+     function dU(UU) {
+       const {
+         disabled: uU,
+         hideWrapper: FU
+       } = UU, {
+         t: tU
+       } = (0, pU.C)(), dU = UU.advancedMode ? NU.map((uU => [uU, UU.callbacks[uU]])) : gU.j.map((uU => [uU, UU.callbacks[uU]])), oU = (0, nU.jsx)("div", {
+         className: aU()("PluginsGrid", {
+           SectionBody: !FU
+         }),
+         children: dU.map((UU => {
+           let [FU, tU] = UU;
+           return (0, nU.jsx)(AU, {
+             plugin: FU,
+             callbacks: tU,
+             disabled: uU
+ ... (10 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L244-L254` → after: `L140-L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L140-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/128.js#L140-L166) · [Before (L244-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/128.js#L244-L254)

```diff
-     function TU(UU, oU) {
-       var yU = function(UU) {
-         var oU = UU.name;
-         if (oU && -1 !== oU.lastIndexOf(".") && !UU.type) {
-           var yU = oU.split(".").pop().toLowerCase(),
-             qU = nU.get(yU);
-           qU && Object.defineProperty(UU, "type", {
-             value: qU,
-             writable: !1,
-             configurable: !1,
-             enumerable: !0
+     function AU(UU) {
+       let {
+         plugin: uU,
+         callbacks: {
+           isEnabled: FU,
+           QG: tU
+         },
+         disabled: gU
+       } = UU;
+       const {
+         t: NU
+       } = (0, pU.C)(), dU = FU();
+       return (0, nU.jsxs)("div", {
+         className: aU()("PluginCard", {
+           PluginCardEnabled: dU,
+           PluginCardDisabledForm: gU
+ ... (11 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L256-L268` → after: `L168-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L168-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/128.js#L168-L181) · [Before (L256-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/128.js#L256-L268)

```diff
-         }
-         return UU
-       }(UU);
-       if ("string" !== typeof yU.path) {
-         var qU = UU.webkitRelativePath;
-         Object.defineProperty(yU, "path", {
-           value: "string" === typeof oU ? oU : "string" === typeof qU && qU.length > 0 ? qU : UU.name,
-           writable: !1,
-           configurable: !1,
-           enumerable: !0
-         })
-       }
-       return yU
+         }), (0, nU.jsxs)("div", {
+           className: "PluginCardBody",
+           children: [(0, nU.jsx)("div", {
+             className: "PluginCardTitle",
+             children: NU(oU[uU])
+           }), (0, nU.jsx)("div", {
+             className: "PluginCardDescription",
+             children: NU(WU[uU])
+           })]
+         }), (0, nU.jsx)("span", {
+           className: "PluginCardToggleLabel",
+           children: NU(dU ? "general:on" : "general:off")
+         })]
+       })
```

#### 11. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L270` → after: `L183-L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L183-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/128.js#L183-L210) · [Before (L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/128.js#L270)

```diff
-     var hU = [".DS_Store", "Thumbs.db"];
+     const oU = {
+         fallDamage: "classic:enableFallDamage",
+         tpRequests: "classic:enableTpRequests",
+         spawnProtection: "classic:enableSpawnProtection",
+         spawnReset: "classic:enableSpawnReset",
+         smpMarketplace: "classic:enableSmpMarketplace",
+         survivalGuns: "classic:enableSurvivalGuns",
+         dayNight: "classic:enableDayNight"
+       },
+       WU = {
+         fallDamage: "classic:enableFallDamageDescription",
+         tpRequests: "classic:enableTpRequestsDescription",
+         spawnProtection: "classic:enableSpawnProtectionDescription",
+         spawnReset: "classic:enableSpawnResetDescription",
+         smpMarketplace: "classic:enableSmpMarketplaceDescription",
+         survivalGuns: "classic:enableSurvivalGunsDescription",
+ ... (12 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L273` → after: `L213-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L213-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/128.js#L213-L227) · [Before (L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/128.js#L273)

```diff
-       return "object" === typeof UU && null !== UU
+       let {
+         textKey: uU,
+         allowed: FU
+       } = UU;
+       const {
+         t: tU
+       } = (0, gU.C)();
+       return (0, nU.jsxs)("li", {
+         className: aU()("PolicyListItem", FU ? "Allowed" : "NotAllowed"),
+         children: [(0, nU.jsx)(pU.c, {
+           name: FU ? "check" : "x"
+         }), (0, nU.jsx)("span", {
+           children: tU(uU)
+         })]
+       })
```

#### 13. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L277-L279` → after: `L231-L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L231-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/128.js#L231-L244) · [Before (L277-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/128.js#L277-L279)

```diff
-       return KU(UU.target.files).map((function(UU) {
-         return TU(UU)
-       }))
+       let {
+         allowed: uU,
+         notAllowed: FU
+       } = UU;
+       return (0, nU.jsxs)("ul", {
+         className: "PolicyList",
+         children: [uU.map((UU => (0, nU.jsx)(NU, {
+           textKey: UU,
+           allowed: !0
+         }, UU))), FU.map((UU => (0, nU.jsx)(NU, {
+           textKey: UU,
+           allowed: !1
+         }, UU)))]
+       })
```

#### 14. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L283-L296` → after: `L267-L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L267-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/128.js#L267-L269) · [Before (L283-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/128.js#L283-L296)

```diff
-       return VU(this, void 0, void 0, (function() {
-         return kU(this, (function(oU) {
-           switch (oU.label) {
-             case 0:
-               return [4, Promise.all(UU.map((function(UU) {
-                 return UU.getFile()
-               })))];
-             case 1:
-               return [2, oU.sent().map((function(UU) {
-                 return TU(UU)
-               }))]
-           }
-         }))
-       }))
+       return (0, pU.createPortal)((0, LU.jsx)(oU.d, {
+         ...UU
+       }), document.body)
```

#### 15. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L299-L316` → after: `L274-L295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L274-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/128.js#L274-L295) · [Before (L299-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/128.js#L299-L316)

```diff
-     function CU(UU, oU) {
-       return VU(this, void 0, void 0, (function() {
-         var yU;
-         return kU(this, (function(qU) {
-           switch (qU.label) {
-             case 0:
-               return UU.items ? (yU = KU(UU.items).filter((function(UU) {
-                 return "file" === UU.kind
-               })), "drop" !== oU ? [2, yU] : [4, Promise.all(yU.map(FU))]) : [3, 2];
-             case 1:
-               return [2, wU(eU(qU.sent()))];
-             case 2:
-               return [2, wU(KU(UU.files).map((function(UU) {
-                 return TU(UU)
-               })))]
-           }
- ... (2 more removed lines; see GitHub link above)
+     function CU(UU) {
+       let {
+         onScrolledToEnd: uU
+       } = UU;
+       const FU = (0, tU.useRef)(null),
+         {
+           after: aU
+         } = (0, KU.f)(FU, "y");
+       return (0, tU.useEffect)((() => {
+         aU || null === uU || void 0 === uU || uU()
+       }), [aU, uU]), (0, LU.jsx)("div", {
+         ref: FU,
+         className: gU()("PublishingPolicyRows", {
+           PublishingPolicyRowsMoreBelow: aU
+         }),
+         tabIndex: 0,
+ ... (6 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L320-L322` → after: `L299-L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L299-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/128.js#L299-L343) · [Before (L320-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/128.js#L320-L322)

```diff
-       return UU.filter((function(UU) {
-         return -1 === hU.indexOf(UU.name)
-       }))
+       let {
+         onAnswer: uU
+       } = UU;
+       const [FU, aU] = (0, tU.useState)(!1), [gU, pU] = (0, tU.useState)(!1), nU = (0, tU.useCallback)((() => {
+         pU(!0)
+       }), []);
+       return (0, LU.jsx)(eU, {
+         close: () => {
+           uU(!1)
+         },
+         disableExitButton: !0,
+         body: (0, LU.jsxs)(oU.j, {
+           className: "PublishingPolicyPopup",
+           title: "worldBuilder:publishingPolicy",
+           padStartsOn: "content",
+           confirm: {
+ ... (29 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L325-L331` → after: `L346-L369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L346-L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/128.js#L346-L369) · [Before (L325-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/128.js#L325-L331)

```diff
-     function KU(UU) {
-       if (null === UU) return [];
-       for (var oU = [], yU = 0; yU < UU.length; yU++) {
-         var qU = UU[yU];
-         oU.push(qU)
-       }
-       return oU
+     function iU() {
+       const {
+         t: UU
+       } = (0, NU.C)(), [uU, FU] = (0, tU.useState)(!1);
+       return (0, LU.jsxs)(LU.Fragment, {
+         children: [(0, LU.jsxs)(WU.bb, {
+           className: "PublishingPolicyLink",
+           onClick: () => {
+             FU(!0)
+           },
+           children: [(0, LU.jsx)(AU.c, {
+             name: "shield-halved"
+           }), " ", UU("worldBuilder:publishingPolicy")]
+         }), uU && (0, LU.jsx)(eU, {
+           close: () => {
+             FU(!1)
+ ... (8 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L335-L337` → after: `L399-L428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L399-L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/128.js#L399-L428) · [Before (L335-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/128.js#L335-L337)

```diff
-       if ("function" !== typeof UU.webkitGetAsEntry) return lU(UU);
-       var oU = UU.webkitGetAsEntry();
-       return oU && oU.isDirectory ? rU(oU) : lU(UU)
+       let {
+         icon: uU,
+         title: FU,
+         disabled: tU,
+         children: aU
+       } = UU;
+       return (0, vU.jsxs)("div", {
+         className: KU()("ManageCard", {
+           ManageCardDisabled: tU
+         }),
+         children: [(0, vU.jsxs)("div", {
+           className: "ManageCardHead",
+           children: [(0, vU.jsx)("div", {
+             className: "ManageCardIcon",
+             children: (0, vU.jsx)(AU.c, {
+               name: uU
+ ... (14 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L341-L343` → after: `L432-L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L432-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/128.js#L432-L446) · [Before (L341-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/128.js#L341-L343)

```diff
-       return UU.reduce((function(UU, oU) {
-         return ZU(ZU([], MU(UU), !1), MU(Array.isArray(oU) ? eU(oU) : [oU]), !1)
-       }), [])
+       let {
+         label: uU,
+         caption: FU,
+         children: tU
+       } = UU;
+       return (0, vU.jsxs)("div", {
+         className: "ManageStackedField",
+         children: [(0, vU.jsx)("div", {
+           className: "ManageStackedFieldLabel",
+           children: uU
+         }), tU, FU && (0, vU.jsx)("div", {
+           className: "ManageStackedFieldCaption",
+           children: FU
+         })]
+       })
```

#### 20. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L347-L350` → after: `L450-L473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L450-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/128.js#L450-L473) · [Before (L347-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/128.js#L347-L350)

```diff
-       var oU = UU.getAsFile();
-       if (!oU) return Promise.reject("".concat(UU, " is not a File"));
-       var yU = TU(oU);
-       return Promise.resolve(yU)
+       let {
+         label: uU,
+         caption: FU,
+         disabled: tU,
+         children: aU
+       } = UU;
+       return (0, vU.jsxs)("div", {
+         className: KU()("ManageField", {
+           ManageFieldDisabled: tU
+         }),
+         children: [(0, vU.jsxs)("div", {
+           className: "ManageFieldText",
+           children: [(0, vU.jsx)("div", {
+             className: "ManageFieldLabel",
+             children: uU
+           }), (0, vU.jsx)("div", {
+ ... (8 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L354-L356` → after: `L477-L674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L477-L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/128.js#L477-L674) · [Before (L354-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/128.js#L354-L356)

```diff
-       return VU(this, void 0, void 0, (function() {
-         return kU(this, (function(oU) {
-           return [2, UU.isDirectory ? rU(UU) : aU(UU)]
+       var uU, FU;
+       let {
+         schematicData: tU,
+         updateSchematicData: aU,
+         publishFormEnabled: gU,
+         formEnabled: pU
+       } = UU;
+       const {
+         t: NU
+       } = (0, nU.C)(), dU = !gU, AU = {
+         tpRequests: {
+           isEnabled: () => !tU.disableTpRequests,
+           QG: UU => aU("disableTpRequests", !UU)
+         },
+         spawnProtection: {
+           isEnabled: () => !tU.disableSpawnProtection,
+ ... (182 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L358` → after: `L676-L703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L676-L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/128.js#L676-L703) · [Before (L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/128.js#L358)

```diff
-       }))
+       }(UU), FU = await
+       function(UU) {
+         return new Promise(((uU, FU) => {
+           const tU = new Image;
+           tU.onload = () => uU(tU), tU.onerror = () => FU(new Error("Failed to load image")), tU.src = UU
+         }))
+       }(uU);
+       if (FU.naturalHeight > FU.naturalWidth) throw new BU;
+       const tU = 1024 * rU,
+         {
+           dataUrl: aU,
+           finalQuality: gU
+         } = function(UU, uU) {
+           const FU = document.createElement("canvas");
+           FU.width = UU.naturalWidth, FU.height = UU.naturalHeight, FU.getContext("2d").drawImage(UU, 0, 0);
+           let tU = .92,
+ ... (12 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L362-L390` → after: `L709-L811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L709-L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/128.js#L709-L811) · [Before (L362-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/128.js#L362-L390)

```diff
-       var oU = UU.createReader();
-       return new Promise((function(UU, yU) {
-         var qU = [];
-         ! function RU() {
-           var DU = this;
-           oU.readEntries((function(oU) {
-             return VU(DU, void 0, void 0, (function() {
-               var DU, VU, MU;
-               return kU(this, (function(kU) {
-                 switch (kU.label) {
-                   case 0:
-                     if (oU.length) return [3, 5];
-                     kU.label = 1;
-                   case 1:
-                     return kU.trys.push([1, 3, , 4]), [4, Promise.all(qU)];
-                   case 2:
- ... (13 more removed lines; see GitHub link above)
+       var uU;
+       let {
+         schematicId: FU,
+         hasReadUploadPolicy: aU,
+         onPolicyValidationError: NU,
+         onThumbnailReady: dU
+       } = UU;
+       const {
+         t: WU
+       } = (0, nU.C)(), [xU, LU] = (0, tU.useState)(null), [eU, bU] = (0, tU.useState)(""), [qU, CU] = (0, tU.useState)(""), [iU, sU] = (0, tU.useState)(!0), [GU, PU] = (0, tU.useState)(!1), hU = (0, tU.useRef)(!1), [EU, yU] = (0, tU.useState)(null), [cU, zU] = (0, tU.useState)(!1 … [truncated]
+         getRootProps: QU,
+         getInputProps: rU,
+         isDragActive: IU
+       } = (0, SU.e)({
+         accept: {
+           "image/*": [".png", ".jpg", ".jpeg", ".webp", ".gif", ".bmp"]
+ ... (87 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L392-L394` → after: `L813-L853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L813-L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/128.js#L813-L853) · [Before (L392-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/128.js#L392-L394)

```diff
-           }))
-         }()
-       }))
+           },
+           maxLength: oU.j
+         }), TU && (0, vU.jsx)("div", {
+           className: "ThumbnailUploadError",
+           children: WU("thumbnail:nameRequired", {
+             min: oU.k,
+             max: oU.j
+           })
+         }), (0, vU.jsxs)("label", {
+           className: "ThumbnailUploadCheckbox",
+           children: [(0, vU.jsx)("input", {
+             type: "checkbox",
+             checked: iU,
+             onChange: UU => {
+               sU(UU.target.checked)
+             }
+ ... (25 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L398-L409` → after: `L858-L960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L858-L960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/128.js#L858-L960) · [Before (L398-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/128.js#L398-L409)

```diff
-       return VU(this, void 0, void 0, (function() {
-         return kU(this, (function(oU) {
-           return [2, new Promise((function(oU, yU) {
-             UU.file((function(yU) {
-               var qU = TU(yU, UU.fullPath);
-               oU(qU)
-             }), (function(UU) {
-               yU(UU)
-             }))
-           }))]
-         }))
-       }))
+       let {
+         schematicId: uU,
+         ownedThumbnailCount: FU,
+         onClose: aU,
+         onThumbnailReady: gU
+       } = UU;
+       const {
+         t: pU
+       } = (0, nU.C)(), {
+         userContext: dU
+       } = (0, zU.b)(), [WU, xU] = (0, tU.useState)(!1), [LU, eU] = (0, tU.useState)(!1), [bU, qU] = (0, tU.useState)(!1), CU = (0, tU.useRef)(), {
+         loading: iU,
+         eligibility: sU
+       } = (0, jU.c)(), GU = (0, jU.f)();
+       (0, tU.useEffect)((() => () => {
+         clearTimeout(CU.current)
+ ... (87 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L414-L420` → after: `L964-L1004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L964-L1004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/128.js#L964-L1004) · [Before (L414-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/128.js#L414-L420)

```diff
-       return function(UU) {
-         if (Array.isArray(UU)) return bU(UU)
-       }(UU) || function(UU) {
-         if ("undefined" !== typeof Symbol && null != UU[Symbol.iterator] || null != UU["@@iterator"]) return Array.from(UU)
-       }(UU) || HU(UU) || function() {
-         throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
-       }()
+       let {
+         imageUrl: uU,
+         thumbnailName: FU,
+         onClose: tU
+       } = UU;
+       const {
+         t: aU
+       } = (0, nU.C)();
+       return (0, vU.jsxs)("div", {
+         className: "ThumbnailDeleteConfirm",
+         children: [(0, vU.jsx)("div", {
+           className: "ThumbnailDeleteConfirmTitle",
+           children: aU("thumbnail:deleteThumbnail")
+         }), (0, vU.jsxs)("div", {
+           className: "ThumbnailDeleteConfirmImageContainer",
+           children: [null !== uU && (0, vU.jsx)("img", {
+ ... (25 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L423-L431` → after: `L1046-L1068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1046-L1068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/128.js#L1046-L1068) · [Before (L423-L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/128.js#L423-L431)

```diff
-     function GU(UU, oU) {
-       var yU = Object.keys(UU);
-       if (Object.getOwnPropertySymbols) {
-         var qU = Object.getOwnPropertySymbols(UU);
-         oU && (qU = qU.filter((function(oU) {
-           return Object.getOwnPropertyDescriptor(UU, oU).enumerable
-         }))), yU.push.apply(yU, qU)
-       }
-       return yU
+     function mU(UU) {
+       let {
+         rejectedThumbnails: uU,
+         isAcknowledging: FU,
+         onAcknowledge: tU
+       } = UU;
+       const {
+         t: aU
+       } = (0, nU.C)();
+       return (0, vU.jsxs)("div", {
+         className: "ManageWarningBanner ThumbnailRejectionNotice",
+         children: [(0, vU.jsx)("div", {
+           className: "ThumbnailRejectionNoticeTitle",
+           children: aU("thumbnail:rejectedByModerators")
+         }), uU.map((UU => (0, vU.jsx)(wU, {
+           rejected: UU
+ ... (7 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L435-L443` → after: `L1072-L1119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1072-L1119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/128.js#L1072-L1119) · [Before (L435-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/128.js#L435-L443)

```diff
-       for (var oU = 1; oU < arguments.length; oU++) {
-         var yU = null != arguments[oU] ? arguments[oU] : {};
-         oU % 2 ? GU(Object(yU), !0).forEach((function(oU) {
-           QU(UU, oU, yU[oU])
-         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(yU)) : GU(Object(yU)).forEach((function(oU) {
-           Object.defineProperty(UU, oU, Object.getOwnPropertyDescriptor(yU, oU))
-         }))
-       }
-       return UU
+       var uU;
+       let {
+         rejected: {
+           thumbnail: FU,
+           rejection: tU
+         }
+       } = UU;
+       const {
+         t: aU
+       } = (0, nU.C)(), gU = null !== (uU = (0, OU.b)(HU, tU.policyId)) && void 0 !== uU ? uU : HU["custom-game-bad-thumbnail"], pU = new Date(tU.at).toLocaleDateString();
+       return (0, vU.jsxs)("div", {
+         className: "RejectedThumbnail",
+         children: [(0, vU.jsxs)("div", {
+           className: "RejectedThumbnailImage",
+           children: [null !== FU.preview && (0, vU.jsx)("img", {
+             src: FU.preview,
+ ... (32 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L446-L452` → after: `L1123-L1124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1123-L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/128.js#L1123-L1124) · [Before (L446-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/128.js#L446-L452)

```diff
-     function QU(UU, oU, yU) {
-       return oU in UU ? Object.defineProperty(UU, oU, {
-         value: yU,
-         enumerable: !0,
-         configurable: !0,
-         writable: !0
-       }) : UU[oU] = yU, UU
+     function VU(UU) {
+       return null !== UU.preview ? UU.preview : UU.approved ? `${YU.clientSideServerUrls.s3Url}/${(0,EU.g)(UU.id)}` : null
```

#### 30. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L455-L478` → after: `L1127-L1132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1127-L1132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/128.js#L1127-L1132) · [Before (L455-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/128.js#L455-L478)

```diff
-     function AU(UU, oU) {
-       return function(UU) {
-         if (Array.isArray(UU)) return UU
-       }(UU) || function(UU, oU) {
-         var yU = null == UU ? null : "undefined" !== typeof Symbol && UU[Symbol.iterator] || UU["@@iterator"];
-         if (null == yU) return;
-         var qU, RU, DU = [],
-           VU = !0,
-           kU = !1;
-         try {
-           for (yU = yU.call(UU); !(VU = (qU = yU.next()).done) && (DU.push(qU.value), !oU || DU.length !== oU); VU = !0);
-         } catch (MU) {
-           kU = !0, RU = MU
-         } finally {
-           try {
-             VU || null == yU.return || yU.return()
- ... (8 more removed lines; see GitHub link above)
+     function DU(UU) {
+       return null !== UU.pendingKey ? {
+         pendingKey: UU.pendingKey
+       } : {
+         thumbnailId: UU.id
+       }
```

#### 31. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L481-L485` → after: `L1135-L1182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1135-L1182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/128.js#L1135-L1182) · [Before (L481-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/128.js#L481-L485)

```diff
-     function HU(UU, oU) {
-       if (UU) {
-         if ("string" === typeof UU) return bU(UU, oU);
-         var yU = Object.prototype.toString.call(UU).slice(8, -1);
-         return "Object" === yU && UU.constructor && (yU = UU.constructor.name), "Map" === yU || "Set" === yU ? Array.from(UU) : "Arguments" === yU || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(yU) ? bU(UU, oU) : void 0
+     function Uu(UU) {
+       var uU, FU;
+       let {
+         schematicData: pU,
+         updateSchematicData: dU,
+         publishFormEnabled: oU,
+         onClose: WU
+       } = UU;
+       const {
+         t: xU
+       } = (0, nU.C)(), {
+         userContext: LU,
+         isUserContextUpdating: eU
+       } = (0, zU.b)(), bU = (0, cU.c)(), [qU, CU] = (0, tU.useState)([]), [iU, sU] = (0, tU.useState)([]), [GU, PU] = (0, tU.useState)(!0), [hU, EU] = (0, tU.useState)(!1), [SU, ZU] = (0, tU.useState)(null !== (uU = pU.customThumbnailId) && void 0 !== uU ? uU : null), [jU, QU] =  … [truncated]
+ 
+       function RU(UU, uU) {
+ ... (32 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L489-L521` → after: `L1185-L1202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1185-L1202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/128.js#L1185-L1202) · [Before (L489-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/128.js#L489-L521)

```diff
-     function bU(UU, oU) {
-       (null == oU || oU > UU.length) && (oU = UU.length);
-       for (var yU = 0, qU = new Array(oU); yU < oU; yU++) qU[yU] = UU[yU];
-       return qU
-     }
-     var xU = "file-invalid-type",
-       NU = "file-too-large",
-       zU = "file-too-small",
-       vU = "too-many-files",
-       tU = function(UU) {
-         UU = Array.isArray(UU) && 1 === UU.length ? UU[0] : UU;
-         var oU = Array.isArray(UU) ? "one of ".concat(UU.join(", ")) : UU;
-         return {
-           code: xU,
-           message: "File type must be ".concat(oU)
-         }
- ... (17 more removed lines; see GitHub link above)
+       function HU() {
+         IU.current = Date.now(), BU.current = null;
+         const UU = kU.current;
+         kU.current = null, RU({
+           text: xU("thumbnail:settingThumbnail"),
+           type: "info"
+         }, !1), yU.e.setSchematicThumbnail(LU, pU.schematicId, UU).then((() => {
+           bU.current && (RU({
+             text: xU("thumbnail:thumbnailUpdated"),
+             type: "success"
+           }, !0), rU.current = UU, dU("customThumbnailId", UU), dU("customThumbnailBlurhash", void 0), dU("customThumbnailVariants", void 0))
+         })).catch((UU => {
+           bU.current && (RU({
+             text: UU.errorMessageForUser ? xU(UU.errorMessageForUser, UU.errorMessageTranslationParams) : xU("thumbnail:failedToSetThumbnail"),
+             type: "error"
+           }, !0), ZU(rU.current))
+ ... (2 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L523-L525` → after: `L1204-L1361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1204-L1361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/128.js#L1204-L1361) · [Before (L523-L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/128.js#L523-L525)

```diff
-     function BU(UU, oU) {
-       var yU = "application/x-moz-file" === UU.type || (0, OU.d)(UU, oU);
-       return [yU, yU ? null : tU(oU)]
+       function wU(UU) {
+         ZU(UU), kU.current = UU;
+         const uU = Date.now() - IU.current;
+         uU >= 1e3 ? HU() : (RU({
+           text: xU("thumbnail:settingThumbnail"),
+           type: "info"
+         }, !1), BU.current || (BU.current = setTimeout((() => {
+           HU()
+         }), 1e3 - uU)))
+       }
+       return (0, tU.useEffect)((() => {
+         !1 === eU && OU()
+       }), [eU, OU]), (0, vU.jsxs)("div", {
+         className: "BloxdForm ThumbnailSection",
+         children: [(0, vU.jsxs)("div", {
+           className: "SectionTitle",
+ ... (142 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L528-L536` → after: `L1379-L1424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1379-L1424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/128.js#L1379-L1424) · [Before (L528-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/128.js#L528-L536)

```diff
-     function jU(UU, oU, yU) {
-       if (SU(UU.size))
-         if (SU(oU) && SU(yU)) {
-           if (UU.size > yU) return [!1, gU(yU)];
-           if (UU.size < oU) return [!1, LU(oU)]
-         } else {
-           if (SU(oU) && UU.size < oU) return [!1, LU(oU)];
-           if (SU(yU) && UU.size > yU) return [!1, gU(yU)]
-         } return [!0, null]
+       function qU(UU) {
+         var uU;
+         dU(UU.metaData.id), oU(null !== (uU = UU.metaData.fromFolderName) && void 0 !== uU ? uU : null), (UU.metaData.id !== uu.o.CUSTOM || UU.metaData.fromFolderName) && FU(UU)
+       }
+       return (0, tU.useEffect)((() => {
+         bU && (xU(!0), (0, Fu.c)(bU).then((UU => {
+           var uU;
+           LU.current && (UU ? (dU(UU.metaData.id), oU(null !== (uU = UU.metaData.fromFolderName) && void 0 !== uU ? uU : null), aU(UU)) : console.error(`No texture pack at ${bU}`))
+         })).catch((UU => {
+           console.error("Error fetching texture pack: ", UU)
+         })).finally((() => {
+           xU(!1)
+         })))
+       }), [bU, aU, LU]), (0, vU.jsxs)("div", {
+         className: "BloxdForm TexturePackSection",
+         children: [(0, vU.jsx)("div", {
+ ... (30 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L540` → after: `L1429-L1467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1429-L1467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/128.js#L1429-L1467) · [Before (L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/128.js#L540)

```diff
-       return void 0 !== UU && null !== UU
+       var uU;
+       let {
+         gameCategory: FU,
+         setGameCategory: tU,
+         disabled: aU
+       } = UU;
+       const pU = null !== (uU = (0, xU.wb)(FU)) && void 0 !== uU ? uU : "other";
+       return (0, vU.jsxs)("div", {
+         className: "GameCategoryPicker",
+         children: [(0, vU.jsx)(bU.f, {
+           label: "worldBuilder:gameCategoryGroup",
+           className: "GameCategoryGroup",
+           disabled: aU,
+           children: (0, vU.jsx)(qU.c, {
+             options: xU.lb.map((UU => ({
+               value: UU,
+ ... (23 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L544` → after: `L1472-L1537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1472-L1537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/128.js#L1472-L1537) · [Before (L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/128.js#L544)

```diff
-       return "function" === typeof UU.isPropagationStopped ? UU.isPropagationStopped() : "undefined" !== typeof UU.cancelBubble && UU.cancelBubble
+       let {
+         editor: uU,
+         onClose: FU
+       } = UU;
+       const {
+         t: tU
+       } = (0, nU.C)(), {
+         schematicData: aU,
+         updateSchematicData: gU,
+         publishFormEnabled: NU,
+         formEnabled: dU
+       } = uU;
+       return (0, vU.jsxs)(vU.Fragment, {
+         children: [(0, vU.jsxs)(iU, {
+           icon: "pen-to-square",
+           title: tU("worldBuilder:basicsSection"),
+ ... (50 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L548-L550` → after: `L1541-L1579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1541-L1579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/128.js#L1541-L1579) · [Before (L548-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/128.js#L548-L550)

```diff
-       return UU.dataTransfer ? Array.prototype.some.call(UU.dataTransfer.types, (function(UU) {
-         return "Files" === UU || "application/x-moz-file" === UU
-       })) : !!UU.target && !!UU.target.files
+       let {
+         editor: uU
+       } = UU;
+       const {
+         t: FU
+       } = (0, nU.C)(), {
+         schematicData: tU,
+         formEnabled: aU,
+         hasUnsavedChanges: pU,
+         publishSuspendedUntil: oU
+       } = uU, WU = (0, jU.j)(), KU = !0 === tU.gamePublished ? oU : null, xU = aU && pU && null === KU;
+       return (0, vU.jsxs)("footer", {
+         className: "SchematicPageFooter",
+         children: [null !== KU && (0, vU.jsx)("div", {
+           className: "SchematicPageFooterNotice",
+           children: WU(KU)
+ ... (23 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L554-L555` → after: `L1583-L1592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1583-L1592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/128.js#L1583-L1592) · [Before (L554-L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/128.js#L554-L555)

```diff
-       UU.preventDefault()
-     }
+       let {
+         schematic: uU,
+         onSchematicUpdate: FU,
+         onClose: aU,
+         inSourceWorld: pU,
+         presetGameCategory: NU
+       } = UU;
+       const {
+         t: dU
+       } = (0, nU.C)();
```

#### 39. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L557-L563` → after: `L1594-L1595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1594-L1595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/128.js#L1594-L1595) · [Before (L557-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/128.js#L557-L563)

```diff
-     function EU() {
-       for (var UU = arguments.length, oU = new Array(UU), yU = 0; yU < UU; yU++) oU[yU] = arguments[yU];
-       return function(UU) {
-         for (var yU = arguments.length, qU = new Array(yU > 1 ? yU - 1 : 0), RU = 1; RU < yU; RU++) qU[RU - 1] = arguments[RU];
-         return oU.some((function(oU) {
-           return !dU(UU) && oU && oU.apply(void 0, [UU].concat(qU)), dU(UU)
-         }))
+       function AU() {
+         null === aU || void 0 === aU || aU()
```

#### 40. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L568` → after: `L1629-L1647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1629-L1647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/128.js#L1629-L1647) · [Before (L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/128.js#L568)

```diff
-       return "audio/*" === UU || "video/*" === UU || "image/*" === UU || "text/*" === UU || /\w+\/[-+.\w]+/g.test(UU)
+       let {
+         schematic: uU,
+         onSchematicUpdate: FU,
+         onClose: tU,
+         inSourceWorld: gU,
+         presetGameCategory: pU
+       } = UU;
+       aU.NotificationProvider.showCustomPopup({
+         body: UU => (0, vU.jsx)(ou, {
+           schematic: uU,
+           onSchematicUpdate: FU,
+           onClose: UU,
+           inSourceWorld: gU,
+           presetGameCategory: pU
+         }),
+         middleScreenPopupClassName: "SchematicPopup",
+ ... (3 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L572` → after: `L1666-L1731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1666-L1731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/128.js#L1666-L1731) · [Before (L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/128.js#L572)

```diff
-       return /^.*\.[\w]+$/.test(UU)
+       let {
+         editor: uU,
+         className: FU,
+         publishRefusal: tU = null
+       } = UU;
+       const {
+         t: KU
+       } = (0, gU.C)(), {
+         schematicData: xU,
+         formEnabled: LU,
+         publishFormEnabled: eU,
+         publishSuspendedUntil: bU
+       } = uU, qU = !LU || !eU, CU = (0, oU.j)();
+       return (0, WU.jsxs)("div", {
+         className: aU()("PublishButtonContainer", FU),
+         children: [uU.canEditSourceWorld && (0, WU.jsxs)(nU.f, {
+ ... (50 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L574-L586` → after: `L1733-L1757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1733-L1757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/128.js#L1733-L1757) · [Before (L574-L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/128.js#L574-L586)

```diff
-     var iU = ["children"],
-       fU = ["open"],
-       Uo = ["refKey", "role", "onKeyDown", "onFocus", "onBlur", "onClick", "onDragEnter", "onDragOver", "onDragLeave", "onDrop"],
-       oo = ["refKey", "onChange", "onClick"];
- 
-     function yo(UU) {
-       return function(UU) {
-         if (Array.isArray(UU)) return Do(UU)
-       }(UU) || function(UU) {
-         if ("undefined" !== typeof Symbol && null != UU[Symbol.iterator] || null != UU["@@iterator"]) return Array.from(UU)
-       }(UU) || Ro(UU) || function() {
-         throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
-       }()
+   },
+   6609: (UU, uU, FU) => {
+     FU.d(uU, {
+       c: () => pU,
+       f: () => gU
+     });
+     var tU = FU(1437),
+       aU = FU(1849);
+     async function gU(UU, uU) {
+       try {
+         return await aU.e.getGame(UU, uU, !0)
+       } catch (FU) {
+         if ((0, aU.g)(FU)) throw FU;
+         return console.error("Failed to get game, asking again", FU), await aU.e.getGame(UU, uU, !0)
+       }
+     }
+ ... (9 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L589-L606` → after: `L1771-L1796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1771-L1796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/128.js#L1771-L1796) · [Before (L589-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/128.js#L589-L606)

```diff
-     function qo(UU, oU) {
-       return function(UU) {
-         if (Array.isArray(UU)) return UU
-       }(UU) || function(UU, oU) {
-         var yU = null == UU ? null : "undefined" !== typeof Symbol && UU[Symbol.iterator] || UU["@@iterator"];
-         if (null == yU) return;
-         var qU, RU, DU = [],
-           VU = !0,
-           kU = !1;
-         try {
-           for (yU = yU.call(UU); !(VU = (qU = yU.next()).done) && (DU.push(qU.value), !oU || DU.length !== oU); VU = !0);
-         } catch (MU) {
-           kU = !0, RU = MU
-         } finally {
-           try {
-             VU || null == yU.return || yU.return()
- ... (2 more removed lines; see GitHub link above)
+     function nU() {
+       let UU = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+       const {
+         userContext: uU
+       } = (0, pU.b)(), [FU, gU] = (0, tU.useState)((() => ({
+         loading: UU && uU.isLoggedIn(),
+         eligibility: null
+       })));
+       if ((0, tU.useEffect)((() => {
+           if (!UU || !uU.isLoggedIn()) return void gU({
+             loading: !1,
+             eligibility: null
+           });
+           let FU = !1;
+           return aU.e.getCreatorEligibility(uU).then((UU => {
+             FU || gU({
+ ... (10 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L609-L612` → after: `L1810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/128.js#L1810) · [Before (L609-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/128.js#L609-L612)

```diff
-         return DU
-       }(UU, oU) || Ro(UU, oU) || function() {
-         throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
-       }()
+       }
```

#### 45. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L615-L620` → after: `L1813-L1823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1813-L1823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/128.js#L1813-L1823) · [Before (L615-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/128.js#L615-L620)

```diff
-     function Ro(UU, oU) {
-       if (UU) {
-         if ("string" === typeof UU) return Do(UU, oU);
-         var yU = Object.prototype.toString.call(UU).slice(8, -1);
-         return "Object" === yU && UU.constructor && (yU = UU.constructor.name), "Map" === yU || "Set" === yU ? Array.from(UU) : "Arguments" === yU || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(yU) ? Do(UU, oU) : void 0
-       }
+     function NU() {
+       const {
+         t: UU,
+         selectedLanguage: uU
+       } = (0, gU.C)();
+       return (FU, tU) => UU(FU, {
+         date: (0, gU.e)(uU.code, FU, tU, {
+           dateStyle: "medium",
+           timeStyle: "short"
+         })
+       })
```

#### 46. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L623-L626` → after: `L1826-L1840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1826-L1840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/128.js#L1826-L1840) · [Before (L623-L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/128.js#L623-L626)

```diff
-     function Do(UU, oU) {
-       (null == oU || oU > UU.length) && (oU = UU.length);
-       for (var yU = 0, qU = new Array(oU); yU < oU; yU++) qU[yU] = UU[yU];
-       return qU
+     function dU() {
+       const {
+         t: UU,
+         selectedLanguage: uU
+       } = (0, gU.C)();
+       return FU => {
+         const tU = "worldBuilder:publishSuspended";
+         return UU(tU, {
+           date: (0, gU.e)(uU.code, tU, FU, {
+             dateStyle: "medium",
+             timeStyle: "short",
+             timeZone: "UTC"
+           })
+         })
+       }
```

#### 47. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L630-L635` → after: `L1864-L1885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1864-L1885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/128.js#L1864-L1885) · [Before (L630-L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/128.js#L630-L635)

```diff
-       var yU = Object.keys(UU);
-       if (Object.getOwnPropertySymbols) {
-         var qU = Object.getOwnPropertySymbols(UU);
-         oU && (qU = qU.filter((function(oU) {
-           return Object.getOwnPropertyDescriptor(UU, oU).enumerable
-         }))), yU.push.apply(yU, qU)
+       return {
+         schematicId: UU.schematicId,
+         name: UU.name,
+         description: UU.description,
+         gamePublished: uU,
+         gameCategory: UU.gameCategory,
+         defaultGamemode: UU.defaultGamemode,
+         voidDeathHeight: UU.voidDeathHeight,
+         disableKeepInventory: UU.disableKeepInventory,
+         disableTpRequests: UU.disableTpRequests,
+         disableLobbySpawn: UU.disableLobbySpawn,
+         disableMobs: UU.disableMobs,
+         disableSpawnProtection: UU.disableSpawnProtection,
+         disableFallDamage: UU.disableFallDamage,
+         worldBorder: UU.worldBorder,
+         hideLobbyCode: UU.hideLobbyCode,
+ ... (6 more added lines; see GitHub link above)
```

#### 48. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L641-L650` → after: `L1890-L1902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1890-L1902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/128.js#L1890-L1902) · [Before (L641-L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/128.js#L641-L650)

```diff
-       for (var oU = 1; oU < arguments.length; oU++) {
-         var yU = null != arguments[oU] ? arguments[oU] : {};
-         oU % 2 ? Vo(Object(yU), !0).forEach((function(oU) {
-           Mo(UU, oU, yU[oU])
-         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(yU)) : Vo(Object(yU)).forEach((function(oU) {
-           Object.defineProperty(UU, oU, Object.getOwnPropertyDescriptor(yU, oU))
-         }))
-       }
-       return UU
-     }
+       var uU, FU;
+       let {
+         onNavigateAway: CU,
+         inSourceWorld: vU = !1,
+         canManage: iU = !0,
+         presetGameCategory: sU = null
+       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+       const {
+         userContext: GU
+       } = (0, LU.b)(), PU = (0, eU.useNavigatePreserveSearch)(), [hU, EU] = (0, tU.useState)({
+         ...UU,
+         gameCategory: null !== sU && void 0 !== sU ? sU : UU.gameCategory
+       }), [yU, cU] = (0, tU.useState)("Enter"), [zU, JU] = (0, tU.useState)(void 0), [SU, ZU] = (0, tU.useState)(!1), jU = (0, tU.useRef)(qU(UU, UU.gamePublished)), QU = (0, tU.useRef)(void 0), rU = "Enter" === yU, IU = null !== (uU = null === (FU = (0, bU.c)(iU).eligibility) ||  … [truncated]
```

#### 49. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L652-L659` → after: `L1904-L1912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1904-L1912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/128.js#L1904-L1912) · [Before (L652-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/128.js#L652-L659)

```diff
-     function Mo(UU, oU, yU) {
-       return oU in UU ? Object.defineProperty(UU, oU, {
-         value: yU,
-         enumerable: !0,
-         configurable: !0,
-         writable: !0
-       }) : UU[oU] = yU, UU
-     }
+       function MU(UU, uU) {
+         EU((FU => ({
+           ...FU,
+           [UU]: uU
+         })))
+       }
+       const XU = (0, tU.useCallback)((UU => {
+         QU.current = UU, JU(UU)
+       }), []);
```

#### 50. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L661-L672` → after: `L1914-L1915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1914-L1915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/128.js#L1914-L1915) · [Before (L661-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/128.js#L661-L672)

```diff
-     function Zo(UU, oU) {
-       if (null == UU) return {};
-       var yU, qU, RU = function(UU, oU) {
-         if (null == UU) return {};
-         var yU, qU, RU = {},
-           DU = Object.keys(UU);
-         for (qU = 0; qU < DU.length; qU++) yU = DU[qU], oU.indexOf(yU) >= 0 || (RU[yU] = UU[yU]);
-         return RU
-       }(UU, oU);
-       if (Object.getOwnPropertySymbols) {
-         var DU = Object.getOwnPropertySymbols(UU);
-         for (qU = 0; qU < DU.length; qU++) yU = DU[qU], oU.indexOf(yU) >= 0 || Object.prototype.propertyIsEnumerable.call(UU, yU) && (RU[yU] = UU[yU])
+       function RU() {
+         return (0, NU.A)((0, gU.t)(hU.schematicId), hU)
```

#### 51. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L753-L889` → after: `L1918-L1967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1918-L1967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/128.js#L1918-L1967) · [Before (L753-L889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/128.js#L753-L889)

```diff
-     function Po() {
-       var UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
-         oU = ko(ko({}, To), UU),
-         yU = oU.accept,
-         RU = oU.disabled,
-         DU = oU.getFilesFromEvent,
-         VU = oU.maxSize,
-         kU = oU.minSize,
-         MU = oU.multiple,
-         ZU = oU.maxFiles,
-         nU = oU.onDragEnter,
-         TU = oU.onDragLeave,
-         hU = oU.onDragOver,
-         PU = oU.onDrop,
-         pU = oU.onDropAccepted,
-         mU = oU.onDropRejected,
- ... (121 more removed lines; see GitHub link above)
+       function fU(UU, uU) {
+         cU("Loading");
+         const FU = qU(hU, UU),
+           tU = zU !== QU.current ? zU : void 0;
+         oU.e.updateSchematic(GU, FU, tU, uU).then((uU => {
+           let {
+             customTexturePackKey: tU
+           } = uU;
+           cU("Success"), MU("customTexturePackKey", tU), jU.current = FU, QU.current = void 0, JU(void 0), !UU || hU.gamePublished || CU || xU.i.showGamePublished(hU.name, RU()), setTimeout((() => {
+             MU("gamePublished", UU), cU("Enter")
+           }), 1e3)
+         })).catch((UU => {
+           if (UU instanceof pU.c && UU.errorMessageForUser === nU.I && void 0 === uU) return cU("Enter"), void ZU(!0);
+           var FU;
+           (console.error("Failed to save schematic:", UU), cU("Error"), UU instanceof pU.c && UU.errorMessageForUser) && KU.NotificationProvider.showAlertPopup({
+             title: "worldBuilder:changesNotSaved",
+ ... (34 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L1006-L1007` → after: `L1970-L1972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1970-L1972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/128.js#L1970-L1972) · [Before (L1006-L1007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/128.js#L1006-L1007)

```diff
-         Yo = function(UU) {
-           return sU ? null : Go(UU)
+         askingPublishingPolicy: SU,
+         answerPublishingPolicy: function(UU) {
+           ZU(!1), UU && fU(!0, nU.J)
```

#### 53. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L1009-L1013` → after: `L1974-L1983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1974-L1983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/128.js#L1974-L1983) · [Before (L1009-L1013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/128.js#L1009-L1013)

```diff
-         Qo = function(UU) {
-           return rU ? null : Go(UU)
-         },
-         Ao = function(UU) {
-           aU && UU.stopPropagation()
+         editSourceWorld: function() {
+           cU("Loading"), WU.d.getSourceWorld(hU.schematicId).then((UU => {
+             AU.gameBridge.send("leaveGame", {
+               reloadPath: "/"
+             }), (0, dU.k)("other"), PU((0, aU.c)("classic", UU)), null === CU || void 0 === CU || CU()
+           })).catch((UU => {
+             console.error("Failed to get source world:", UU), cU("Error"), setTimeout((() => {
+               cU("Enter")
+             }), 1e3)
+           }))
```

#### 54. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L1015-L1111` → after: `L1985-L1989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1985-L1989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/128.js#L1985-L1989) · [Before (L1015-L1111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/128.js#L1015-L1111)

```diff
-         Ho = (0, qU.useMemo)((function() {
-           return function() {
-             var UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
-               oU = UU.refKey,
-               yU = void 0 === oU ? "ref" : oU,
-               qU = UU.role,
-               DU = UU.onKeyDown,
-               VU = UU.onFocus,
-               kU = UU.onBlur,
-               MU = UU.onClick,
-               ZU = UU.onDragEnter,
-               nU = UU.onDragOver,
-               TU = UU.onDragLeave,
-               hU = UU.onDrop,
-               PU = Zo(UU, Uo);
-             return ko(ko(Mo({
- ... (81 more removed lines; see GitHub link above)
+         playGame: function() {
+           AU.gameBridge.send("leaveGame", {
+             reloadPath: "/"
+           }), PU(RU()), null === CU || void 0 === CU || CU()
+         }
```

#### 55. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L1114-L1116` → after: `L1992-L1993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1992-L1993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/128.js#L1992-L1993) · [Before (L1114-L1116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/128.js#L1114-L1116)

```diff
- 
-     function mo() {}
-   }
+   },
+   6551: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/129.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/129.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15)

#### 1. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L4-L34` → after: `L4-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L4-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/129.js#L4-L11) · [Before (L4-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/129.js#L4-L34)

```diff
-   6491: (UU, oU, yU) => {
-     function qU(UU) {
-       return qU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
-         return typeof UU
-       } : function(UU) {
-         return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
-       }, qU(UU)
-     }
-     Object.defineProperty(oU, "__esModule", {
-       value: !0
-     }), oU.default = void 0;
-     var RU = TU(yU(1350)),
-       DU = function(UU, oU) {
-         if (!oU && UU && UU.__esModule) return UU;
-         if (null === UU || "object" !== qU(UU) && "function" !== typeof UU) return {
-           default: UU
- ... (15 more removed lines; see GitHub link above)
+   39487: (UU, uU, FU) => {
+     FU.d(uU, {
+       d: () => NU
+     });
+     var tU = FU(1331),
+       aU = FU.n(tU),
+       gU = FU(55),
+       pU = FU(6094),
```

#### 2. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L38-L80` → after: `L15-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L15-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/129.js#L15-L63) · [Before (L38-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/129.js#L38-L80)

```diff
-       if ("function" !== typeof WeakMap) return null;
-       var oU = new WeakMap,
-         yU = new WeakMap;
-       return (nU = function(UU) {
-         return UU ? yU : oU
-       })(UU)
-     }
- 
-     function TU(UU) {
-       return UU && UU.__esModule ? UU : {
-         default: UU
-       }
-     }
- 
-     function hU(UU, oU) {
-       var yU = "undefined" !== typeof Symbol && UU[Symbol.iterator] || UU["@@iterator"];
- ... (27 more removed lines; see GitHub link above)
+       let {
+         locked: uU,
+         children: FU
+       } = UU;
+       const tU = (0, gU.useRef)(null),
+         NU = (0, pU.f)(tU, "y");
+       return (0, nU.jsx)("div", {
+         ref: tU,
+         className: aU()("CreateCustomLobbyBody", {
+           CreateCustomLobbyBodyMoreAbove: NU.before,
+           CreateCustomLobbyBodyMoreBelow: NU.after
+         }),
+         "data-pad-ignore": uU || void 0,
+         children: FU
+       })
+     }
+ ... (33 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L82-L218` → after: `L65-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L65-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/129.js#L65-L93) · [Before (L82-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/129.js#L82-L218)

```diff
-         throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
-       }
-       var DU, VU = !0,
-         kU = !1;
-       return {
-         s: function() {
-           yU = yU.call(UU)
-         },
-         n: function() {
-           var UU = yU.next();
-           return VU = UU.done, UU
-         },
-         e: function(UU) {
-           kU = !0, DU = UU
-         },
-         f: function() {
- ... (121 more removed lines; see GitHub link above)
+       })
+     }
+ 
+     function eU(UU) {
+       let {
+         flow: uU,
+         close: FU,
+         onCreating: nU,
+         onCreated: LU,
+         onFailedClosed: eU,
+         join: bU
+       } = UU;
+       const {
+         t: qU
+       } = (0, pU.C)(), [CU, vU] = (0, aU.useState)(tU.x), [iU, sU] = (0, aU.useState)(!1), [GU, PU] = (0, aU.useState)(""), hU = (0, oU.c)();
+       (0, aU.useEffect)((() => {
+ ... (13 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L644` → after: `L97-L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L97-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/129.js#L97-L259) · [Before (L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/129.js#L644)

```diff
-         return UU
+       });
+       return (0, xU.jsxs)("div", {
+         className: "CreateCustomLobby",
+         children: [(0, xU.jsx)("div", {
+           className: "CreateCustomLobbyTitleContainer",
+           children: (0, xU.jsx)("div", {
+             className: "CreateCustomLobbyTitle",
+             children: qU("homePage:myWorld")
+           })
+         }), (0, xU.jsx)(NU.d, {
+           locked: iU,
+           children: (0, xU.jsxs)("div", {
+             className: "CreateCustomLobbyFields",
+             children: [(0, xU.jsx)(WU.d, {
+               value: CU.defaultGamemode,
+               onChange: UU => {
+ ... (147 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L646-L684` → after: `L261-L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L261-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/129.js#L261-L268) · [Before (L646-L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/129.js#L646-L684)

```diff
-       TU = function(UU) {
-         return UU && UU.ownerDocument && UU.ownerDocument.defaultView || DU
-       },
-       hU = KU(0, 0, 0, 0);
- 
-     function PU(UU) {
-       return parseFloat(UU) || 0
-     }
- 
-     function pU(UU) {
-       for (var oU = [], yU = 1; yU < arguments.length; yU++) oU[yU - 1] = arguments[yU];
-       return oU.reduce((function(oU, yU) {
-         return oU + PU(UU["border-" + yU + "-width"])
-       }), 0)
-     }
- 
- ... (23 more removed lines; see GitHub link above)
+       WU = {
+         fallDamage: "classic:enableFallDamageDescription",
+         tpRequests: "classic:enableTpRequestsDescription",
+         spawnProtection: "classic:enableSpawnProtectionDescription",
+         spawnReset: "classic:enableSpawnResetDescription",
+         smpMarketplace: "classic:enableSmpMarketplaceDescription",
+         survivalGuns: "classic:enableSurvivalGunsDescription",
+         dayNight: "classic:enableDayNightDescription"
```

#### 6. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L686-L800` → after: `L270-L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L270-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/129.js#L270-L361) · [Before (L686-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/129.js#L686-L800)

```diff
-       return KU(RU.left, RU.top, kU, MU)
-     }
-     var CU = "undefined" !== typeof SVGGraphicsElement ? function(UU) {
-       return UU instanceof TU(UU).SVGGraphicsElement
-     } : function(UU) {
-       return UU instanceof TU(UU).SVGElement && "function" === typeof UU.getBBox
-     };
- 
-     function wU(UU) {
-       return RU ? CU(UU) ? function(UU) {
-         var oU = UU.getBBox();
-         return KU(0, 0, oU.width, oU.height)
-       }(UU) : mU(UU) : hU
-     }
- 
-     function KU(UU, oU, yU, qU) {
- ... (99 more removed lines; see GitHub link above)
+   },
+   39480: (UU, uU, FU) => {
+     FU.d(uU, {
+       d: () => dU,
+       e: () => AU
+     });
+     FU(55);
+     var tU = FU(1331),
+       aU = FU.n(tU),
+       gU = FU(6136),
+       pU = FU(371),
+       nU = FU(1424),
+       NU = FU(1548);
+ 
+     function dU(UU) {
+       let {
+ ... (76 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/130.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/130.js` (23 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a)

#### 1. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/130.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/130.js#L2)

```diff
- export const ids = [130, 135];
+ export const ids = [130];
```

#### 2. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L4-L5` → after: `L4-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/130.js#L4-L25) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/130.js#L4-L5)

```diff
-   6454: (UU, oU, yU) => {
-     var qU = yU(6458);
+   6602: (UU, uU) => {
+     uU.c = function(UU, uU) {
+       if (UU && uU) {
+         var FU = Array.isArray(uU) ? uU : uU.split(","),
+           tU = UU.name || "",
+           aU = (UU.type || "").toLowerCase(),
+           gU = aU.replace(/\/.*$/, "");
+         return FU.some((function(UU) {
+           var uU = UU.trim().toLowerCase();
+           return "." === uU.charAt(0) ? tU.toLowerCase().endsWith(uU) : uU.endsWith("/*") ? gU === uU.replace(/\/.*$/, "") : aU === uU
+         }))
+       }
+       return !0
+     }
+   },
+   6583: (UU, uU, FU) => {
+ ... (6 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L7` → after: `L27-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L27-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/130.js#L27-L35) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/130.js#L7)

```diff
-     function RU() {}
+     function pU(UU, uU, FU, tU) {
+       return new(FU || (FU = Promise))((function(aU, gU) {
+         function pU(UU) {
+           try {
+             NU(tU.next(UU))
+           } catch (uU) {
+             gU(uU)
+           }
+         }
```

#### 4. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L9-L14` → after: `L37-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L37-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/130.js#L37-L126) · [Before (L9-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/130.js#L9-L14)

```diff
-     function DU() {}
-     DU.resetWarningCache = RU, UU.exports = function() {
-       function UU(UU, oU, yU, RU, DU, VU) {
-         if (VU !== qU) {
-           var kU = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
-           throw kU.name = "Invariant Violation", kU
+         function nU(UU) {
+           try {
+             NU(tU.throw(UU))
+           } catch (uU) {
+             gU(uU)
+           }
+         }
+ 
+         function NU(UU) {
+           var uU;
+           UU.done ? aU(UU.value) : (uU = UU.value, uU instanceof FU ? uU : new FU((function(UU) {
+             UU(uU)
+           }))).then(pU, nU)
+         }
+         NU((tU = tU.apply(UU, uU || [])).next())
+       }))
+ ... (74 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L18` → after: `L132-L256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L132-L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/130.js#L132-L256) · [Before (L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/130.js#L18)

```diff
-       function oU() {
+     function NU(UU, uU) {
+       var FU = "function" === typeof Symbol && UU[Symbol.iterator];
+       if (!FU) return UU;
+       var tU, aU, gU = FU.call(UU),
+         pU = [];
+       try {
+         for (;
+           (void 0 === uU || uU-- > 0) && !(tU = gU.next()).done;) pU.push(tU.value)
+       } catch (nU) {
+         aU = {
+           error: nU
+         }
+       } finally {
+         try {
+           tU && !tU.done && (FU = gU.return) && FU.call(gU)
+         } finally {
+ ... (109 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L21-L45` → after: `L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/130.js#L268) · [Before (L21-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/130.js#L21-L45)

```diff
-       UU.isRequired = UU;
-       var yU = {
-         array: UU,
-         bigint: UU,
-         bool: UU,
-         func: UU,
-         number: UU,
-         object: UU,
-         string: UU,
-         symbol: UU,
-         any: UU,
-         arrayOf: oU,
-         element: UU,
-         elementType: UU,
-         instanceOf: oU,
-         node: UU,
- ... (9 more removed lines; see GitHub link above)
+       return FU
```

#### 7. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L47-L64` → after: `L270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/130.js#L270) · [Before (L47-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/130.js#L47-L64)

```diff
-   },
-   6446: (UU, oU, yU) => {
-     UU.exports = yU(6454)()
-   },
-   6458: UU => {
-     UU.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
-   },
-   6527: (UU, oU, yU) => {
-     yU.d(oU, {
-       c: () => nU,
-       e: () => ZU
-     });
-     var qU = yU(68),
-       RU = yU(1799),
-       DU = yU(1440),
-       VU = yU(99),
- ... (2 more removed lines; see GitHub link above)
+     var WU = [".DS_Store", "Thumbs.db"];
```

#### 8. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L66-L67` → after: `L272-L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L272-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/130.js#L272-L279) · [Before (L66-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/130.js#L66-L67)

```diff
-     function ZU() {
-       return !(0, VU.isMobile)()
+     function KU(UU) {
+       return "object" === typeof UU && null !== UU
+     }
+ 
+     function xU(UU) {
+       return qU(UU.target.files).map((function(UU) {
+         return oU(UU)
+       }))
```

#### 9. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L71-L89` → after: `L283-L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L283-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/130.js#L283-L293) · [Before (L71-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/130.js#L71-L89)

```diff
-       let {
-         disabled: oU,
-         openFolderPicker: yU,
-         onFiles: VU
-       } = UU;
-       const {
-         t: nU
-       } = (0, DU.J)(), TU = (0, qU.useRef)(null);
-       return (0, MU.jsxs)("div", {
-         className: "PackPickButtons",
-         "data-pad-mouse-only": !0,
-         children: [(0, MU.jsx)("input", {
-           ref: TU,
-           type: "file",
-           accept: ".zip,application/zip",
-           hidden: !0,
- ... (3 more removed lines; see GitHub link above)
+       return pU(this, void 0, void 0, (function() {
+         return nU(this, (function(uU) {
+           switch (uU.label) {
+             case 0:
+               return [4, Promise.all(UU.map((function(UU) {
+                 return UU.getFile()
+               })))];
+             case 1:
+               return [2, uU.sent().map((function(UU) {
+                 return oU(UU)
+               }))]
```

#### 10. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L91-L102` → after: `L295-L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L295-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/130.js#L295-L296) · [Before (L91-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/130.js#L91-L102)

```diff
-         }), ZU() && (0, MU.jsx)(RU.e, {
-           disabled: oU,
-           onClick: yU,
-           children: nU("general:chooseFolder")
-         }), (0, MU.jsx)(RU.e, {
-           disabled: oU,
-           onClick: () => {
-             (0, kU.f)(TU.current)
-           },
-           children: nU("general:chooseZip")
-         })]
-       })
+         }))
+       }))
```

#### 11. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L115-L118` → after: `L300-L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L300-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/130.js#L300-L316) · [Before (L115-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/130.js#L115-L118)

```diff
-       let yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-       const qU = {};
-       for (const RU in yU) qU[RU] = `\0${RU}\0`;
-       return UU(oU, qU).replace(/\0(\w+)\0/g, ((UU, oU) => yU[oU]))
+       return pU(this, void 0, void 0, (function() {
+         var FU;
+         return nU(this, (function(tU) {
+           switch (tU.label) {
+             case 0:
+               return UU.items ? (FU = qU(UU.items).filter((function(UU) {
+                 return "file" === UU.kind
+               })), "drop" !== uU ? [2, FU] : [4, Promise.all(FU.map(CU))]) : [3, 2];
+             case 1:
+               return [2, bU(vU(tU.sent()))];
+             case 2:
+               return [2, bU(qU(UU.files).map((function(UU) {
+                 return oU(UU)
+               })))]
+           }
+         }))
+ ... (1 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L122` → after: `L320-L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L320-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/130.js#L320-L322) · [Before (L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/130.js#L122)

```diff
-       return null === UU.file ? null : UU.line > 0 ? `${UU.file}:${UU.line}` : UU.file
+       return UU.filter((function(UU) {
+         return -1 === WU.indexOf(UU.name)
+       }))
```

#### 13. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L126-L129` → after: `L326-L331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L326-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/130.js#L326-L331) · [Before (L126-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/130.js#L126-L129)

```diff
-       const oU = new Map(UU.map((UU => [MU(UU).join("."), UU])));
-       if (0 === oU.size) return [];
-       const yU = nU([...oU.values()]);
-       return 0 === yU[0].length ? [] : yU
+       if (null === UU) return [];
+       for (var uU = [], FU = 0; FU < UU.length; FU++) {
+         var tU = UU[FU];
+         uU.push(tU)
+       }
+       return uU
```

#### 14. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L133` → after: `L335-L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L335-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/130.js#L335-L394) · [Before (L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/130.js#L133)

```diff
-       return RU.map((oU => oU(UU)))
+       if ("function" !== typeof UU.webkitGetAsEntry) return iU(UU);
+       var uU = UU.webkitGetAsEntry();
+       return uU && uU.isDirectory ? GU(uU) : iU(UU)
+     }
+ 
+     function vU(UU) {
+       return UU.reduce((function(UU, uU) {
+         return dU(dU([], NU(UU), !1), NU(Array.isArray(uU) ? vU(uU) : [uU]), !1)
+       }), [])
+     }
+ 
+     function iU(UU) {
+       var uU = UU.getAsFile();
+       if (!uU) return Promise.reject("".concat(UU, " is not a File"));
+       var FU = oU(uU);
+       return Promise.resolve(FU)
+ ... (44 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L138-L146` → after: `L398-L441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L398-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/130.js#L398-L441) · [Before (L138-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/130.js#L138-L146)

```diff
-       const oU = RU.map((oU => new Set(UU.map(oU)))),
-         yU = oU.reduce(((UU, oU) => UU * oU.size), 1),
-         qU = oU.every(((UU, oU) => 1 === UU.size || UU.size === ZU[oU]));
-       if (yU === UU.length && qU) return [RU.filter(((UU, yU) => 1 === oU[yU].size)).map((oU => oU(UU[0])))];
-       let DU = null;
-       for (let VU = 0; VU < RU.length; VU++) {
-         if (1 === oU[VU].size) continue;
-         const yU = TU(UU, RU[VU]).flatMap(nU);
-         (null === DU || yU.length < DU.length) && (DU = yU)
+       return pU(this, void 0, void 0, (function() {
+         return nU(this, (function(uU) {
+           return [2, new Promise((function(uU, FU) {
+             UU.file((function(FU) {
+               var tU = oU(FU, UU.fullPath);
+               uU(tU)
+             }), (function(UU) {
+               FU(UU)
+             }))
+           }))]
+         }))
+       }))
+     }
+     var hU = FU(6602);
+ 
+     function EU(UU) {
+ ... (28 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L152-L156` → after: `L456-L485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L456-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/130.js#L456-L485) · [Before (L152-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/130.js#L152-L156)

```diff
-       const yU = new Map;
-       for (const RU of UU) {
-         var qU;
-         const UU = oU(RU);
-         yU.set(UU, [...null !== (qU = yU.get(UU)) && void 0 !== qU ? qU : [], RU])
+       return function(UU) {
+         if (Array.isArray(UU)) return UU
+       }(UU) || function(UU, uU) {
+         var FU = null == UU ? null : "undefined" !== typeof Symbol && UU[Symbol.iterator] || UU["@@iterator"];
+         if (null == FU) return;
+         var tU, aU, gU = [],
+           pU = !0,
+           nU = !1;
+         try {
+           for (FU = FU.call(UU); !(pU = (tU = FU.next()).done) && (gU.push(tU.value), !uU || gU.length !== uU); pU = !0);
+         } catch (NU) {
+           nU = !0, aU = NU
+         } finally {
+           try {
+             pU || null == FU.return || FU.return()
+           } finally {
+ ... (14 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L182-L213` → after: `L489-L503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L489-L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/130.js#L489-L503) · [Before (L182-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/130.js#L182-L213)

```diff
-     function FU(UU) {
-       var oU, yU, TU;
-       let {
-         existing: FU,
-         onPublished: lU
-       } = UU;
-       const {
-         t: rU
-       } = (0, pU.J)(), {
-         userContext: aU,
-         isUserContextUpdating: OU
-       } = (0, nU.c)(), [JU, GU] = (0, qU.useState)(null), [YU, QU] = (0, qU.useState)(0), [AU, HU] = (0, qU.useState)(null !== (oU = null === FU || void 0 === FU ? void 0 : FU.name) && void 0 !== oU ? oU : ""), bU = (0, qU.useRef)(AU), xU = (0, qU.useRef)(""), NU = UU => {
-         bU.current = UU, HU(UU)
-       }, [zU, vU] = (0, qU.useState)(null !== (yU = null === FU || void 0 === FU ? void 0 : FU.description) && void 0 !== yU ? yU : ""), tU = (0, qU.useRef)(zU), gU = (0, qU.useRef)(""), LU = UU => {
-         tU.current = UU, vU(UU)
-       }, [IU, BU] = (0, qU.useState)(!1), {
- ... (16 more removed lines; see GitHub link above)
+     function ZU(UU, uU) {
+       (null == uU || uU > UU.length) && (uU = UU.length);
+       for (var FU = 0, tU = new Array(uU); FU < uU; FU++) tU[FU] = UU[FU];
+       return tU
+     }
+     var jU = "file-invalid-type",
+       QU = "file-too-large",
+       rU = "file-too-small",
+       IU = "too-many-files",
+       kU = function(UU) {
+         UU = Array.isArray(UU) && 1 === UU.length ? UU[0] : UU;
+         var uU = Array.isArray(UU) ? "one of ".concat(UU.join(", ")) : UU;
+         return {
+           code: jU,
+           message: "File type must be ".concat(uU)
```

#### 18. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L215-L319` → after: `L505-L536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L505-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/130.js#L505-L536) · [Before (L215-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/130.js#L215-L319)

```diff
-       })), XU = !OU && !aU.isLoggedIn() && !DU.e.offlineMode, EU = AU.trim(), WU = EU.length < RU.E, cU = null !== JU && !1 !== (null === (TU = JU.validation) || void 0 === TU ? void 0 : TU.ok) && !jU && !WU && !XU && !OU;
-       return (0, KU.jsxs)("div", {
-         className: "ShaderPackPublishForm",
-         children: [(0, KU.jsx)("p", {
-           className: "ShaderPackPublishIntro",
-           children: FU ? rU("shaderPackListing:uploadIntro", {
-             minutes: String(RU.I / 6e4)
-           }) : rU("shaderPackListing:publishIntro")
-         }), (0, KU.jsx)(sU, {}), XU && (0, KU.jsx)("div", {
-           className: "ShaderPackPublishNote Warning",
-           children: rU("shaderPackListing:publishNeedsLogin")
-         }), (0, KU.jsx)(hU.b, {
-           busy: jU,
-           disabled: jU || IU,
-           onFiles: UU => {
-             GU(null), uU(UU)
- ... (89 more removed lines; see GitHub link above)
+       },
+       BU = function(UU) {
+         return {
+           code: QU,
+           message: "File is larger than ".concat(UU, " ").concat(1 === UU ? "byte" : "bytes")
+         }
+       },
+       MU = function(UU) {
+         return {
+           code: rU,
+           message: "File is smaller than ".concat(UU, " ").concat(1 === UU ? "byte" : "bytes")
+         }
+       },
+       XU = {
+         code: IU,
+         message: "Too many files"
+ ... (16 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L323-L362` → after: `L540-L554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L540-L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/130.js#L540-L554) · [Before (L323-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/130.js#L323-L362)

```diff
-       let {
-         picked: oU
-       } = UU;
-       const {
-         t: yU
-       } = (0, pU.J)(), {
-         validation: qU
-       } = oU;
-       return null === qU ? (0, KU.jsx)("div", {
-         className: "ShaderPackPublishNote",
-         children: yU("shaderPackListing:publishUnchecked")
-       }) : qU.ok ? (0, KU.jsxs)(KU.Fragment, {
-         children: [(0, KU.jsxs)("div", {
-           className: "ShaderPackPublishNote Ready",
-           children: [(0, KU.jsx)(kU.c, {
-             name: "circle-check"
- ... (24 more removed lines; see GitHub link above)
+       return void 0 !== UU && null !== UU
+     }
+ 
+     function OU(UU) {
+       return "function" === typeof UU.isPropagationStopped ? UU.isPropagationStopped() : "undefined" !== typeof UU.cancelBubble && UU.cancelBubble
+     }
+ 
+     function TU(UU) {
+       return UU.dataTransfer ? Array.prototype.some.call(UU.dataTransfer.types, (function(UU) {
+         return "Files" === UU || "application/x-moz-file" === UU
+       })) : !!UU.target && !!UU.target.files
+     }
+ 
+     function HU(UU) {
+       UU.preventDefault()
```

#### 20. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L367-L381` → after: `L558-L620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L558-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/130.js#L558-L620) · [Before (L367-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/130.js#L367-L381)

```diff
-       const {
-         t: UU
-       } = (0, pU.J)(), [oU, yU] = UU("shaderPackListing:bloxdhubHelp", {
-         site: lU
-       }).split(lU);
-       return (0, KU.jsxs)("p", {
-         className: "ShaderPackPublishIntro",
-         children: [oU, (0, KU.jsx)("a", {
-           className: "ShaderPackPublishLink",
-           href: RU.g,
-           target: "_blank",
-           rel: "noopener noreferrer",
-           children: RU.c
-         }), yU]
-       })
+       for (var UU = arguments.length, uU = new Array(UU), FU = 0; FU < UU; FU++) uU[FU] = arguments[FU];
+       return function(UU) {
+         for (var FU = arguments.length, tU = new Array(FU > 1 ? FU - 1 : 0), aU = 1; aU < FU; aU++) tU[aU - 1] = arguments[aU];
+         return uU.some((function(uU) {
+           return !OU(UU) && uU && uU.apply(void 0, [UU].concat(tU)), OU(UU)
+         }))
+       }
+     }
+ 
+     function wU(UU) {
+       return "audio/*" === UU || "video/*" === UU || "image/*" === UU || "text/*" === UU || /\w+\/[-+.\w]+/g.test(UU)
+     }
+ 
+     function YU(UU) {
+       return /^.*\.[\w]+$/.test(UU)
+     }
+ ... (47 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L383-L394` → after: `L622-L751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L622-L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/130.js#L622-L751) · [Before (L383-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/130.js#L383-L394)

```diff
-   },
-   8085: (UU, oU, yU) => {
-     yU.r(oU), yU.d(oU, {
-       default: () => nU
-     });
-     var qU = yU(1870),
-       RU = yU(1799),
-       DU = yU(1440),
-       VU = yU(8089),
-       kU = yU(8066),
-       MU = yU(8055),
-       ZU = yU(1548);
+ 
+     function gu(UU, uU) {
+       (null == uU || uU > UU.length) && (uU = UU.length);
+       for (var FU = 0, tU = new Array(uU); FU < uU; FU++) tU[FU] = UU[FU];
+       return tU
+     }
+ 
+     function pu(UU, uU) {
+       var FU = Object.keys(UU);
+       if (Object.getOwnPropertySymbols) {
+         var tU = Object.getOwnPropertySymbols(UU);
+         uU && (tU = tU.filter((function(uU) {
+           return Object.getOwnPropertyDescriptor(UU, uU).enumerable
+         }))), FU.push.apply(FU, tU)
+       }
+       return FU
+ ... (114 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L397-L417` → after: `L754-L936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L754-L936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/130.js#L754-L936) · [Before (L397-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/130.js#L397-L417)

```diff
-       const {
-         t: UU
-       } = (0, DU.J)(), oU = (0, qU.useNavigatePreserveSearch)();
-       return (0, kU.e)(), (0, ZU.jsxs)("div", {
-         className: "ShaderPackPublishPage AnimFadeIn",
-         children: [(0, ZU.jsx)("div", {
-           className: "ShaderPackPublishBack",
-           children: (0, ZU.jsx)(RU.c, {
-             onClick: () => {
-               oU(MU.Q)
-             },
-             children: UU("shaderPackListing:backToPacks")
-           })
-         }), (0, ZU.jsx)("h1", {
-           className: "ShaderPackPublishTitle",
-           children: UU("shaderPackListing:publishTitle")
- ... (5 more removed lines; see GitHub link above)
+       var UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
+         uU = nu(nu({}, ou), UU),
+         FU = uU.accept,
+         aU = uU.disabled,
+         gU = uU.getFilesFromEvent,
+         pU = uU.maxSize,
+         nU = uU.minSize,
+         NU = uU.multiple,
+         dU = uU.maxFiles,
+         AU = uU.onDragEnter,
+         oU = uU.onDragLeave,
+         WU = uU.onDragOver,
+         KU = uU.onDrop,
+         xU = uU.onDropAccepted,
+         LU = uU.onDropRejected,
+         eU = uU.onFileDialogCancel,
+ ... (167 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L420` → after: `L1068-L1075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR1068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L1068-L1075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/130.js#L1068-L1075) · [Before (L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/130.js#L420)

```diff
-         })]
+         }), [IU, FU, NU, vu, aU]);
+       return nu(nu({}, BU), {}, {
+         UH: VU && !aU,
+         getRootProps: Ju,
+         getInputProps: Zu,
+         rootRef: rU,
+         inputRef: IU,
+         open: Eu(iu)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/131.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/131.js` (48 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430)

#### 1. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/131.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/131.js#L2)

```diff
- export const ids = [131, 190];
+ export const ids = [131];
```

#### 2. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L4-L90` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/131.js#L4) · [Before (L4-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/131.js#L4-L90)

```diff
-   10695: (UU, oU, yU) => {
-     yU.r(oU), yU.d(oU, {
-       default: () => jo
-     });
-     var qU = yU(1877),
-       RU = yU(21),
-       DU = yU(6069),
-       VU = yU(68),
-       kU = yU(1793);
-     var MU = yU(2335),
-       ZU = yU(1870),
-       nU = yU(1687),
-       TU = yU(1440),
-       hU = yU(10700),
-       PU = yU(10705),
-       pU = yU(5962),
- ... (71 more removed lines; see GitHub link above)
+   6627: (UU, uU, FU) => {
```

#### 3. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L92-L120` → after: `L6-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L6-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/131.js#L6-L19) · [Before (L92-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/131.js#L92-L120)

```diff
-       let {
-         onRetry: oU,
-         onSkip: yU
-       } = UU;
-       return EU(), (0, XU.jsx)(IU.g, {
-         icon: "face-worried",
-         title: "customTexturePack:errorTitle",
-         subtitle: "customTexturePack:checkFailed",
-         confirm: {
-           text: "general:tryAgain",
-           onClick: oU
-         },
-         cancel: {
-           text: "customTexturePack:skip",
-           onClick: yU
-         }
- ... (13 more removed lines; see GitHub link above)
+       return tU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
+         return typeof UU
+       } : function(UU) {
+         return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
+       }, tU(UU)
+     }
+     Object.defineProperty(uU, "__esModule", {
+       value: !0
+     }), uU.default = void 0;
+     var aU = oU(FU(1331)),
+       gU = function(UU, uU) {
+         if (!uU && UU && UU.__esModule) return UU;
+         if (null === UU || "object" !== tU(UU) && "function" !== typeof UU) return {
+           default: UU
```

#### 4. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L122-L125` → after: `L21-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L21-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/131.js#L21-L35) · [Before (L122-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/131.js#L122-L125)

```diff
-       return null === oU || void 0 === oU || oU.addEventListener("abort", RU, {
-         once: !0
-       }), await qU.getResult(), null === oU || void 0 === oU || oU.removeEventListener("abort", RU), yU && !(null !== oU && void 0 !== oU && oU.aborted)
-     }
+         var FU = AU(uU);
+         if (FU && FU.has(UU)) return FU.get(UU);
+         var aU = {},
+           gU = Object.defineProperty && Object.getOwnPropertyDescriptor;
+         for (var pU in UU)
+           if ("default" !== pU && Object.prototype.hasOwnProperty.call(UU, pU)) {
+             var nU = gU ? Object.getOwnPropertyDescriptor(UU, pU) : null;
+             nU && (nU.get || nU.set) ? Object.defineProperty(aU, pU, nU) : aU[pU] = UU[pU]
+           } aU.default = UU, FU && FU.set(UU, aU);
+         return aU
+       }(FU(55)),
+       pU = oU(FU(6586)),
+       nU = oU(FU(6631)),
+       NU = FU(6639),
+       dU = FU(1548);
```

#### 5. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L128-L138` → after: `L38-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L38-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/131.js#L38-L43) · [Before (L128-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/131.js#L128-L138)

```diff
-       return iU(((UU, oU) => (0, XU.jsx)(cU, {
-         onRetry: UU,
-         onSkip: oU
-       })), UU)
-     }
- 
-     function Uo() {
-       return iU(((UU, oU) => (0, XU.jsx)(WU, {
-         onApply: UU,
-         onSkip: oU
-       })))
+       if ("function" !== typeof WeakMap) return null;
+       var uU = new WeakMap,
+         FU = new WeakMap;
+       return (AU = function(UU) {
+         return UU ? FU : uU
+       })(UU)
```

#### 6. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L147-L167` → after: `L47-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L47-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/131.js#L47-L48) · [Before (L147-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/131.js#L147-L167)

```diff
-       UU.setGamePackConfirm(Uo), yo = UU
-     }
-     var Ro = yU(2695),
-       Do = yU(38),
-       Vo = yU(5101),
-       ko = yU(6537);
-     const Mo = 1e4;
-     async function Zo(UU, oU) {
-       const yU = await (0, jU.c)(oU);
-       if (yU) return {
-         pack: yU,
-         key: oU
-       };
-       const qU = await CU.userContextManager.getCurrentUserContext(),
-         RU = (await SU.b.getGame(qU, UU, !0)).customTexturePackKey;
-       if (!RU) return null;
- ... (5 more removed lines; see GitHub link above)
+       return UU && UU.__esModule ? UU : {
+         default: UU
```

#### 7. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L171-L216` → after: `L52-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L52-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/131.js#L52-L79) · [Before (L171-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/131.js#L171-L216)

```diff
-     function no(UU) {
-       let {
-         schematicId: oU,
-         texturePackKey: yU,
-         fetched: qU,
-         onClose: RU
-       } = UU;
-       const [DU, kU] = (0, VU.useState)("prompt"), [MU, ZU] = (0, VU.useState)(null), nU = (0, Ro.e)();
- 
-       function TU() {
-         RU()
-       }
-       return "prompt" === DU ? (0, XU.jsx)(WU, {
-         onApply: async function() {
-           kU("downloading");
-           try {
- ... (30 more removed lines; see GitHub link above)
+     function WU(UU, uU) {
+       var FU = "undefined" !== typeof Symbol && UU[Symbol.iterator] || UU["@@iterator"];
+       if (!FU) {
+         if (Array.isArray(UU) || (FU = function(UU, uU) {
+             if (!UU) return;
+             if ("string" === typeof UU) return KU(UU, uU);
+             var FU = Object.prototype.toString.call(UU).slice(8, -1);
+             "Object" === FU && UU.constructor && (FU = UU.constructor.name);
+             if ("Map" === FU || "Set" === FU) return Array.from(UU);
+             if ("Arguments" === FU || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(FU)) return KU(UU, uU)
+           }(UU)) || uU && UU && "number" === typeof UU.length) {
+           FU && (UU = FU);
+           var tU = 0,
+             aU = function() {};
+           return {
+             s: aU,
+ ... (12 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L231-L241` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/131.js#L82) · [Before (L231-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/131.js#L231-L241)

```diff
-       }) : null
-     }
-     async function To(UU, oU) {
-       await LU.d.indexedDbValuesAreLoaded();
-       const yU = await CU.userContextManager.getCurrentUserContext(),
-         qU = (0, NU.q)(UU);
-       let RU;
-       try {
-         RU = await (0, jU.d)(yU, qU)
-       } catch (ZU) {
-         return console.error("Failed to get game", ZU), void(null !== oU && void 0 !== oU && oU.aborted || (0, SU.d)(ZU) || LU.d.isUsingCustomGameTexturePack(qU) || !await fU(oU) || await To(UU, oU))
+         throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
```

#### 9. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L243-L257` → after: `L84-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L84-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/131.js#L84-L102) · [Before (L243-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/131.js#L243-L257)

```diff
-       if (null !== oU && void 0 !== oU && oU.aborted) return;
-       const DU = RU.customTexturePackKey;
-       if (!DU) return void(LU.d.isUsingTemporaryTexturePack() && ((0, eU.reloadBloxd)(), await new Promise((() => {}))));
-       if (LU.d.isUsingTemporaryTexturePack() && LU.d.getTemporaryTexturePackSource() === DU) return;
-       let VU;
-       if (!LU.d.isUsingTemporaryTexturePack() && LU.d.getId() === gU.r.CUSTOM) {
-         let UU, yU;
-         try {
-           UU = await Promise.race([Zo(qU, DU), new Promise((UU => {
-             yU = window.setTimeout(UU, Mo)
-           }))])
-         } catch (ZU) {
-           console.error("Failed to fetch the game's texture pack to compare", ZU)
-         } finally {
-           window.clearTimeout(yU)
+       var gU, pU = !0,
+         nU = !1;
+       return {
+         s: function() {
+           FU = FU.call(UU)
+         },
+         n: function() {
+           var UU = FU.next();
+           return pU = UU.done, UU
+         },
+         e: function(UU) {
+           nU = !0, gU = UU
+         },
+         f: function() {
+           try {
+             pU || null == FU.return || FU.return()
+ ... (3 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L280-L292` → after: `L106-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L106-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/131.js#L106-L110) · [Before (L280-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/131.js#L280-L292)

```diff
-     var ho = yU(10748),
-       Po = yU(5588),
-       po = yU(2181),
-       mo = yU(10742),
-       Co = yU(2150),
-       wo = yU(10757),
-       Ko = yU(2705),
-       Fo = yU(10766),
-       eo = yU(5372);
-     class so extends Error {
-       constructor() {
-         super("A later join started before matchmaking ahead could")
-       }
+ 
+     function KU(UU, uU) {
+       (null == uU || uU > UU.length) && (uU = UU.length);
+       for (var FU = 0, tU = new Array(uU); FU < uU; FU++) tU[FU] = UU[FU];
+       return tU
```

#### 11. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L306-L307` → after: `L113-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L113-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/131.js#L113-L117) · [Before (L306-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/131.js#L306-L307)

```diff
-     function No() {
-       !(0, xo.h)("portrait_fov_v1") && (0, Ho.i)() && ((0, xo.m)("portrait_fov_v1"), (0, bo.reportAbTestClick)("portrait_fov_v1", "portrait_fov.start"), (0, Ao.flushClientAnalyticsEvents)())
+     function xU(UU, uU) {
+       for (var FU = 0; FU < uU.length; FU++) {
+         var tU = uU[FU];
+         tU.enumerable = tU.enumerable || !1, tU.configurable = !0, "value" in tU && (tU.writable = !0), Object.defineProperty(UU, tU.key, tU)
+       }
```

#### 12. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L312-L313` → after: `L121-L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L121-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/131.js#L121-L123) · [Before (L312-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/131.js#L312-L313)

```diff
-       let yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, HU.i)();
-       return (0, HU.g)((0, AU.d)(UU, oU), yU)
+       return LU = Object.setPrototypeOf || function(UU, uU) {
+         return UU.__proto__ = uU, UU
+       }, LU(UU, uU)
```

#### 13. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L316-L318` → after: `L126-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L126-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/131.js#L126-L148) · [Before (L316-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/131.js#L316-L318)

```diff
-     function to() {
-       const UU = RU.e.get("clientEscMenuOptions");
-       MU.gameBridge.send("setLookSensitivity", RU.e.get("isTouchScreen") ? (0, Qo.D)(UU) : UU.mouseSensitivity)
+     function eU(UU) {
+       var uU = function() {
+         if ("undefined" === typeof Reflect || !Reflect.construct) return !1;
+         if (Reflect.construct.sham) return !1;
+         if ("function" === typeof Proxy) return !0;
+         try {
+           return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {}))), !0
+         } catch (UU) {
+           return !1
+         }
+       }();
+       return function() {
+         var FU, aU = qU(UU);
+         if (uU) {
+           var gU = qU(this).constructor;
+           FU = Reflect.construct(aU, arguments, gU)
+ ... (7 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L323-L325` → after: `L152-L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L152-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/131.js#L152-L153) · [Before (L323-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/131.js#L323-L325)

```diff
-       if (null === UU || void 0 === UU || !UU.isError()) return !1;
-       const oU = UU.asError();
-       return oU.code === mU.h.REQUEST_TO_MATCHMAKING && !(0, Jo.e)(oU.debugResult.error)
+       if (void 0 === UU) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
+       return UU
```

#### 15. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L329` → after: `L157-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L157-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/131.js#L157-L159) · [Before (L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/131.js#L329)

```diff
-       return !0 === (null === UU || void 0 === UU ? void 0 : UU.isError()) && !0 === UU.asError().debugResult.serverWaitEnded
+       return qU = Object.setPrototypeOf ? Object.getPrototypeOf : function(UU) {
+         return UU.__proto__ || Object.getPrototypeOf(UU)
+       }, qU(UU)
```

#### 16. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L331-L384` → after: `L161-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L161-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/131.js#L161-L182) · [Before (L331-L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/131.js#L331-L384)

```diff
-     async function Bo(UU, oU, yU, qU) {
-       const VU = (0, ro.G)(oU);
-       async function kU(UU, oU, yU, kU) {
-         if (kU.aborted) return null;
-         null === RU.e.get("gameEntrySource") && (0, RU.m)("directPlayUrl"), Go.L && (0, dU.loadWasmPlay)().catch((() => {})), RU.e.set({
-           gameState: "findingLobby"
-         }), KU.m.MT("loadingScreenState", "loadingPage:findingLobby");
-         const ZU = await CU.userContextManager.getCurrentUserContext();
-         MU.gameBridge.send("setRequestedGame", {
-           gameNameWithVariation: oU,
-           discordContext: UU instanceof xU.f ? UU.getSerialisableParams() : null
-         });
-         const nU = uU.g.playInputAt();
-         (0, po.e)(null !== nU && void 0 !== nU ? nU : performance.now()), qU.fromTap = null !== nU, qU.mark("phase_join_started");
-         const TU = await async function(UU, oU, yU, qU, RU, VU, kU) {
-           try {
- ... (38 more removed lines; see GitHub link above)
+ 
+     function CU(UU, uU, FU) {
+       return uU in UU ? Object.defineProperty(UU, uU, {
+         value: FU,
+         enumerable: !0,
+         configurable: !0,
+         writable: !0
+       }) : UU[uU] = FU, UU
+     }
+     var vU = {
+         orientation: {
+           horizontal: {
+             dimension: "width",
+             direction: "left",
+             reverseDirection: "right",
+             coordinate: "x"
+ ... (6 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L395-L405` → after: `L185-L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L185-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/131.js#L185-L200) · [Before (L395-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/131.js#L395-L405)

```diff
-       }), (async UU => {
-         var yU;
-         if (VU) return;
-         const qU = (0, sU.C)();
-         null !== qU && (await qU, UU.aborted) || (null !== (yU = bU.c[oU]) && void 0 !== yU && yU.playAdBeforeMatchmaking ? (uU.g.skipPlayWait(), await new Promise((UU => {
-           (0, sU.cb)((() => {
-             UU(!0)
-           }), "video_start")
-         }))) : (0, sU.cb)((() => {}), "video_start"))
-       }))
-     }
+       },
+       iU = function(UU) {
+         ! function(UU, uU) {
+           if ("function" !== typeof uU && null !== uU) throw new TypeError("Super expression must either be null or a function");
+           Object.defineProperty(UU, "prototype", {
+             value: Object.create(uU && uU.prototype, {
+               constructor: {
+                 value: UU,
+                 writable: !0,
+                 configurable: !0
+               }
+             }),
+             writable: !1
+           }), uU && LU(UU, uU)
+         }(pU, UU);
+         var uU, FU, tU, gU = eU(pU);
```

#### 18. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L407-L434` → after: `L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/131.js#L202) · [Before (L407-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/131.js#L407-L434)

```diff
-     function jo() {
-       const {
-         t: UU
-       } = (0, TU.J)(), oU = (0, ZU.useNavigatePreserveSearch)(), yU = (0, qU.s)(), wU = (0, qU.x)(), AU = (0, VU.useRef)({
-         t: UU,
-         navigate: oU
-       });
-       AU.current = {
-         t: UU,
-         navigate: oU
-       };
-       const xU = (0, VU.useRef)("");
-       xU.current = yU.pathname + yU.search;
-       const {
-         gameState: zU,
-         clientEscMenuOptions: tU
- ... (12 more removed lines; see GitHub link above)
+         function pU(UU, uU) {
```

#### 19. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L436-L536` → after: `L204-L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L204-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/131.js#L204-L312) · [Before (L436-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/131.js#L436-L536)

```diff
-           UU = !1, oo.wanted = !1, null === (oU = yo) || void 0 === oU || oU.setGamePackConfirm(null), yo = null
-         }
-       }), [SU]), (0, VU.useEffect)((() => {
-         var UU, oU, qU;
-         (0, DU.needGameClientNow)();
-         const VU = IU.current;
-         IU.current = !1;
-         const {
-           t: kU,
-           navigate: TU
-         } = AU.current, rU = (0, ho.d)(wU, yU.search);
-         if (wU.lobbyName && !new URLSearchParams(yU.search).has("lobby")) return void TU(vo(rU.gameNameWithVariation, rU.lobbyName), {
-           replace: !0
-         });
-         let aU = Promise.resolve({
-           shouldMatchmake: !0
- ... (85 more removed lines; see GitHub link above)
+           return function(UU, uU) {
+             if (!(UU instanceof uU)) throw new TypeError("Cannot call a class as a function")
+           }(this, pU), CU(bU(FU = gU.call(this, UU, uU)), "handleFormat", (function(UU) {
+             var uU = FU.props.format;
+             return uU ? uU(UU) : UU
+           })), CU(bU(FU), "handleUpdate", (function() {
+             if (FU.slider) {
+               var UU = FU.props.orientation,
+                 uU = (0, NU.capitalize)(vU.orientation[UU].dimension),
+                 tU = FU.slider["offset".concat(uU)],
+                 aU = FU.handle["offset".concat(uU)];
+               FU.setState({
+                 limit: tU - aU,
+                 grab: aU / 2
+               })
+             }
+ ... (93 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L538-L606` → after: `L314-L367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L314-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/131.js#L314-L367) · [Before (L538-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/131.js#L538-L606)

```diff
-           }(iU.lobbyName, iU.game, SU, ko)
-         };
-         var Uo;
-         const yo = null !== gU.current;
-         gU.current = null, (0, Ko.h)(null);
-         const Ro = () => {
-           BU ? (0, ZU.navigateToHomePage)() : (LU.current = yo, TU(-1))
-         };
-         let Do = !1;
-         const Vo = yU.pathname + yU.search,
-           ko = () => !Do && xU.current === Vo;
-         return (0, Fo.d)(aU, fU, (UU => {
-           let {
-             shouldMatchmake: oU,
-             discordContext: yU
-           } = UU;
- ... (53 more removed lines; see GitHub link above)
+           })), FU.state = {
+             active: !1,
+             limit: 0,
+             grab: 0
+           }, FU
+         }
+         return uU = pU, (FU = [{
+           key: "componentDidMount",
+           value: function() {
+             this.handleUpdate(), new nU.default(this.handleUpdate).observe(this.slider)
+           }
+         }, {
+           key: "render",
+           value: function() {
+             var UU = this,
+               uU = this.props,
+ ... (38 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L608-L629` → after: `L369-L372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L369-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/131.js#L369-L372) · [Before (L608-L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/131.js#L608-L629)

```diff
-                 wU.then((UU => {
-                   if (UU) {
-                     (0, RU.m)(VU);
-                     const UU = vo(rU.gameNameWithVariation, rU.lobbyName, ZU);
-                     "low" === DU ? TU(UU) : (0, eU.reloadBloxd)(UU)
-                   }
-                 })), MU.gameBridge.send("leaveGame", {
-                   reloadPath: "/"
-                 }), Ro()
-               } else {
-                 const {
-                   gameNameWithVariation: oU,
-                   lobbyName: yU
-                 } = UU.getValue();
-                 gU.current = {
-                   gameNameWithVariation: oU,
- ... (6 more removed lines; see GitHub link above)
+               } catch (ZU) {
+                 yU.e(ZU)
+               } finally {
+                 yU.f()
```

#### 22. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L631-L645` → after: `L374-L406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L374-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/131.js#L374-L406) · [Before (L631-L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/131.js#L631-L645)

```diff
-           })).catch((UU => {
-             if (!ko()) return;
-             KU.m.MT("joinFailed", {
-               step: null,
-               severity: "unexpected"
-             });
-             const oU = (0, HU.i)();
-             nU.NotificationProvider.showPromptPopup({
-               icon: "face-dizzy",
-               title: "Unexpected Error",
-               subtitle: (0, XU.jsxs)(XU.Fragment, {
-                 children: [kU("homePage:pleaseCopyError"), (0, XU.jsx)("div", {
-                   style: {
-                     fontSize: "0.9rem",
-                     paddingTop: "1rem"
+             }
+             return (0, dU.jsxs)("div", {
+               ref: function(uU) {
+                 UU.slider = uU
+               },
+               className: (0, aU.default)("rangeslider", "rangeslider-".concat(tU), {
+                 "rangeslider-reverse": nU
+               }, gU),
+               onMouseDown: this.handleDrag,
+               onMouseUp: this.handleEnd,
+               onTouchStart: this.handleStart,
+               onTouchEnd: this.handleEnd,
+               "aria-valuemin": AU,
+               "aria-valuemax": oU,
+               "aria-valuenow": FU,
+               "aria-orientation": tU,
+ ... (17 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L647-L648` → after: `L408-L410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L408-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/131.js#L408-L410) · [Before (L647-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/131.js#L647-L648)

```diff
-                   children: (0, XU.jsx)(OU.b, {
-                     errorString: UU.stack
+                   className: "rangeslider__handle-tooltip",
+                   children: (0, dU.jsx)("span", {
+                     children: this.handleFormat(FU)
```

#### 24. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L651-L708` → after: `L416-L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L416-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/131.js#L416-L446) · [Before (L651-L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/131.js#L651-L708)

```diff
-               }),
-               confirmText: kU("general:tryAgain"),
-               cancelText: kU("general:cancel")
-             }).getResult().then((UU => {
-               !0 === UU && (0, eU.reloadBloxd)(vo(rU.gameNameWithVariation, rU.lobbyName, oU))
-             })), Ro()
-           })) : TU(-1))
-         }), ko), () => {
-           Do = !0, zU.abort()
-         }
-       }), [wU, yU.search, yU.pathname, BU]), (0, VU.useEffect)((() => {
-         const UU = "inGame" === zU && (0, aU.o)();
-         tU.disableFullscreen && (0, rU.f)() ? (0, rU.i)() : tU.disableFullscreen || !(0, rU.h)() || UU || (0, rU.t)({
-           automatic: !0
-         })
-       }), [zU, tU]), (0, VU.useEffect)((() => {
- ... (42 more removed lines; see GitHub link above)
+               }), NU && this.renderLabels(PU)]
+             })
+           }
+         }]) && xU(uU.prototype, FU), tU && xU(uU, tU), Object.defineProperty(uU, "prototype", {
+           writable: !1
+         }), pU
+       }(gU.Component);
+     CU(iU, "propTypes", {
+       min: pU.default.number,
+       max: pU.default.number,
+       step: pU.default.number,
+       value: pU.default.number,
+       orientation: pU.default.string,
+       tooltip: pU.default.bool,
+       reverse: pU.default.bool,
+       labels: pU.default.object,
+ ... (15 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L710-L729` → after: `L448-L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L448-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/131.js#L448-L449) · [Before (L710-L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/131.js#L710-L729)

```diff
-     var qU = yU(1449),
-       RU = yU(1860);
-     async function DU(UU, oU) {
-       try {
-         return await RU.b.getGame(UU, oU, !0)
-       } catch (yU) {
-         if ((0, RU.d)(yU)) throw yU;
-         return console.error("Failed to get game, asking again", yU), await RU.b.getGame(UU, oU, !0)
-       }
-     }
-     async function VU(UU) {
-       const oU = await fetch(`${qU.clientSideServerUrls.s3Url}/${UU}`, {
-         headers: {
-           Accept: "application/json"
-         }
-       });
- ... (4 more removed lines; see GitHub link above)
+     var sU = iU;
+     uU.default = sU
```

#### 26. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L731-L817` → after: `L451-L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L451-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/131.js#L451-L457) · [Before (L731-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/131.js#L731-L817)

```diff
-   10705: (UU, oU, yU) => {
-     yU.d(oU, {
-       b: () => CU,
-       f: () => wU
-     });
-     var qU = yU(183),
-       RU = yU(224),
-       DU = yU(1320),
-       VU = yU(1331),
-       kU = yU(1477),
-       MU = yU(2335),
-       ZU = yU(3667),
-       nU = yU(1860),
-       TU = yU(1687),
-       hU = yU(1377),
-       PU = yU(10710),
- ... (71 more removed lines; see GitHub link above)
+   6621: (UU, uU, FU) => {
+     var tU;
+     uU.e = void 0;
+     var aU = ((tU = FU(6627)) && tU.__esModule ? tU : {
+       default: tU
+     }).default;
+     uU.e = aU
```

#### 27. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L819-L849` → after: `L459-L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L459-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/131.js#L459-L465) · [Before (L819-L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/131.js#L819-L849)

```diff
-   10748: (UU, oU, yU) => {
-     yU.d(oU, {
-       d: () => VU
-     });
-     var qU = yU(1683),
-       RU = yU(1477),
-       DU = yU(734);
- 
-     function VU(UU) {
-       return UU = function(UU, oU) {
-         var yU;
-         const qU = new URLSearchParams(oU),
-           RU = qU.get("lobby"),
-           DU = qU.get("vm"),
-           VU = null !== (yU = RU) && void 0 !== yU ? yU : UU.lobbyName,
-           kU = null !== DU && void 0 !== DU ? DU : UU.directJoinVmUrl;
- ... (15 more removed lines; see GitHub link above)
+   6639: (UU, uU) => {
+     Object.defineProperty(uU, "__esModule", {
+       value: !0
+     }), uU.capitalize = function(UU) {
+       return UU.charAt(0).toUpperCase() + UU.substr(1)
+     }, uU.clamp = function(UU, uU, FU) {
+       return Math.min(Math.max(UU, uU), FU)
```

#### 28. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L852-L876` → after: `L468-L469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L468-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/131.js#L468-L469) · [Before (L852-L876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/131.js#L852-L876)

```diff
-   10742: (UU, oU, yU) => {
-     yU.d(oU, {
-       e: () => RU,
-       f: () => VU
-     });
-     var qU = yU(213);
-     class RU {
-       constructor() {
-         this.marks = new Map, this.fromTap = !1
-       }
-       mark(UU) {
-         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
-         this.marks.has(UU) || this.marks.set(UU, oU)
-       }
-       marked() {
-         return qU.L.flatMap((UU => {
- ... (9 more removed lines; see GitHub link above)
+   6590: (UU, uU, FU) => {
+     var tU = FU(6593);
```

#### 29. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L878-L899` → after: `L471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/131.js#L471) · [Before (L878-L899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/131.js#L878-L899)

```diff
-     function VU(UU) {
-       DU.mark(UU)
-     }
-   },
-   10718: (UU, oU, yU) => {
-     yU.d(oU, {
-       d: () => mU,
-       g: () => pU,
-       i: () => PU,
-       l: () => hU
-     });
-     const qU = {
-       reason: "matchNotKept"
-     };
-     const RU = "replays/m/",
-       DU = "A-Za-z0-9_",
- ... (6 more removed lines; see GitHub link above)
+     function aU() {}
```

#### 30. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L901-L925` → after: `L473-L478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L473-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/131.js#L473-L478) · [Before (L901-L925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/131.js#L901-L925)

```diff
-     function hU() {
-       const UU = ZU.currentUrl.getSearchParam(ZU.MATCH_REPLAY_PARAM);
-       return null === UU ? null : (ZU.currentUrl.removeSearchParam(ZU.MATCH_REPLAY_PARAM), function(UU) {
-         return "string" === typeof UU && VU.test(UU)
-       }(UU) ? UU : null)
-     }
- 
-     function PU() {
-       return ZU.currentUrl.getSearchParam(ZU.MATCH_REPLAY_PARAM)
-     }
- 
-     function pU(UU) {
-       let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : PU();
-       if (null === oU) return UU;
-       const yU = new URL(UU, window.location.origin);
-       return yU.searchParams.set(ZU.MATCH_REPLAY_PARAM, oU), yU.pathname + yU.search + yU.hash
- ... (9 more removed lines; see GitHub link above)
+     function gU() {}
+     gU.resetWarningCache = aU, UU.exports = function() {
+       function UU(UU, uU, FU, aU, gU, pU) {
+         if (pU !== tU) {
+           var nU = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
+           throw nU.name = "Invariant Violation", nU
```

#### 31. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1084-L1123` → after: `L482-L507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L482-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/131.js#L482-L507) · [Before (L1084-L1123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/131.js#L1084-L1123)

```diff
-     function RU(UU) {
-       qU = UU
-     }
- 
-     function DU() {
-       return qU
-     }
-   },
-   10766: (UU, oU, yU) => {
-     yU.d(oU, {
-       d: () => ZU,
-       f: () => DU,
-       h: () => kU,
-       j: () => VU,
-       n: () => MU
-     });
- ... (24 more removed lines; see GitHub link above)
+       function uU() {
+         return UU
+       }
+       UU.isRequired = UU;
+       var FU = {
+         array: UU,
+         bigint: UU,
+         bool: UU,
+         func: UU,
+         number: UU,
+         object: UU,
+         string: UU,
+         symbol: UU,
+         any: UU,
+         arrayOf: uU,
+         element: UU,
+ ... (10 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1125-L1127` → after: `L509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/131.js#L509) · [Before (L1125-L1127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/131.js#L1125-L1127)

```diff
-       null !== oU && setTimeout(DU, 0), UU.then((UU => {
-         DU(), yU(UU)
-       }))
+       return FU.PropTypes = FU, FU
```

#### 33. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1130-L1181` → after: `L512-L513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L512-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/131.js#L512-L513) · [Before (L1130-L1181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/131.js#L1130-L1181)

```diff
-   10733: (UU, oU, yU) => {
-     yU.r(oU), yU.d(oU, {
-       importClientLoad: () => TU,
-       loadWasmPlay: () => pU,
-       loadWasmPlayAhead: () => mU,
-       loadWasmPreviews: () => CU
-     });
-     var qU = yU(5001),
-       RU = yU(3403),
-       DU = yU(2708),
-       VU = yU(6039),
-       kU = yU(5414),
-       MU = yU(6078),
-       ZU = yU(10742);
-     let nU = null;
- 
- ... (36 more removed lines; see GitHub link above)
+   6586: (UU, uU, FU) => {
+     UU.exports = FU(6590)()
```

#### 34. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1183-L1249` → after: `L515-L516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L515-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/131.js#L515-L516) · [Before (L1183-L1249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/131.js#L1183-L1249)

```diff
-   10757: (UU, oU, yU) => {
-     yU.d(oU, {
-       e: () => ZU,
-       h: () => nU
-     });
-     var qU = yU(183),
-       RU = yU(2150),
-       DU = yU(5093),
-       VU = yU(5590),
-       kU = yU(2098);
-     const MU = new WeakSet;
- 
-     function ZU(UU) {
-       return !0 !== UU.MD && !(0, kU.e)(UU.error)
-     }
- 
- ... (51 more removed lines; see GitHub link above)
+   6593: UU => {
+     UU.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
```

#### 35. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1251-L1254` → after: `L518-L520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L518-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/131.js#L518-L520) · [Before (L1251-L1254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/131.js#L1251-L1254)

```diff
-   10700: (UU, oU, yU) => {
-     yU.d(oU, {
-       e: () => ZU,
-       h: () => MU
+   6631: (UU, uU, FU) => {
+     FU.r(uU), FU.d(uU, {
+       default: () => PU
```

#### 36. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1256-L1279` → after: `L522-L583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L522-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/131.js#L522-L583) · [Before (L1256-L1279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/131.js#L1256-L1279)

```diff
-     var qU = yU(411);
- 
-     function RU(UU) {
-       if (!UU.startsWith("{")) return UU;
-       let oU;
-       try {
-         oU = JSON.parse(UU)
-       } catch {
-         return UU
-       }
-       return function(UU) {
-         if (null === (0, qU.Xe)(UU)) return !1;
-         const {
-           params: oU
-         } = UU;
-         return void 0 === oU || "object" === typeof oU && null !== oU && Object.values(oU).every((UU => "string" === typeof UU))
- ... (8 more removed lines; see GitHub link above)
+     var tU = function() {
+         if ("undefined" !== typeof Map) return Map;
+ 
+         function UU(UU, uU) {
+           var FU = -1;
+           return UU.some((function(UU, tU) {
+             return UU[0] === uU && (FU = tU, !0)
+           })), FU
+         }
+         return function() {
+           function uU() {
+             this.__entries__ = []
+           }
+           return Object.defineProperty(uU.prototype, "size", {
+             get: function() {
+               return this.__entries__.length
+ ... (46 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1281-L1284` → after: `L585-L587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L585-L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/131.js#L585-L587) · [Before (L1281-L1284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/131.js#L1281-L1284)

```diff
-     function MU(UU) {
-       const oU = RU(UU);
-       return "string" === typeof oU ? oU : kU(oU)
-     }
+             function nU() {
+               pU(gU)
+             }
```

#### 38. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1286-L1291` → after: `L589-L598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L589-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/131.js#L589-L598) · [Before (L1286-L1291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/131.js#L1286-L1291)

```diff
-     function ZU(UU) {
-       const oU = RU(UU);
-       return "string" === typeof oU ? oU : kU({
-         translationKey: "moderation:kicked",
-         params: {
-           reason: kU(oU)
+             function NU() {
+               var UU = Date.now();
+               if (FU) {
+                 if (UU - aU < 2) return;
+                 tU = !0
+               } else FU = !0, tU = !1, setTimeout(nU, uU);
+               aU = UU
+             }
+             return NU
+           }(this.refresh.bind(this), 20)
```

#### 39. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1293-L1307` → after: `L600-L649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L600-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/131.js#L600-L649) · [Before (L1293-L1307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/131.js#L1293-L1307)

```diff
-       })
-     }
-   },
-   10770: (UU, oU, yU) => {
-     yU.d(oU, {
-       e: () => hU,
-       g: () => MU,
-       k: () => ZU,
-       n: () => TU,
-       r: () => PU
-     });
-     var qU = yU(183),
-       RU = yU(1502),
-       DU = yU(2204);
-     const VU = 5e3;
+         return UU.prototype.addObserver = function(UU) {
+           ~this.observers_.indexOf(UU) || this.observers_.push(UU), this.connected_ || this.connect_()
+         }, UU.prototype.removeObserver = function(UU) {
+           var uU = this.observers_,
+             FU = uU.indexOf(UU);
+           ~FU && uU.splice(FU, 1), !uU.length && this.connected_ && this.disconnect_()
+         }, UU.prototype.refresh = function() {
+           this.updateObservers_() && this.refresh()
+         }, UU.prototype.updateObservers_ = function() {
+           var UU = this.observers_.filter((function(UU) {
+             return UU.gatherActive(), UU.hasActive()
+           }));
+           return UU.forEach((function(UU) {
+             return UU.broadcastActive()
+           })), UU.length > 0
+         }, UU.prototype.connect_ = function() {
+ ... (34 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1310-L1319` → after: `L652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/131.js#L652) · [Before (L1310-L1319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/131.js#L1310-L1319)

```diff
-       return UU.code !== qU.h.REQUEST_TO_MATCHMAKING || !0 === UU.debugResult.MD ? null : void 0 !== UU.debugResult.error ? (0, DU.e)(UU.debugResult.error) ? "unreachable" : null : UU.message === qU.l ? "noServer" : null
-     }
- 
-     function MU(UU, oU) {
-       return RU.d.errorWithCode(UU, qU.h.REQUEST_TO_MATCHMAKING, {
-         severity: "low",
-         ...void 0 !== oU && Number.isFinite(oU) ? {
-           retryAfterMs: oU
-         } : {}
-       })
+       return parseFloat(UU) || 0
```

#### 41. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1323-L1326` → after: `L656-L659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L656-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/131.js#L656-L659) · [Before (L1323-L1326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/131.js#L1323-L1326)

```diff
-       return RU.d.errorWithCode(String(UU), qU.h.REQUEST_TO_MATCHMAKING, {
-         error: UU,
-         severity: "medium"
-       })
+       for (var uU = [], FU = 1; FU < arguments.length; FU++) uU[FU - 1] = arguments[FU];
+       return uU.reduce((function(uU, FU) {
+         return uU + KU(UU["border-" + FU + "-width"])
+       }), 0)
```

#### 42. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1331-L1390` → after: `L663-L671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L663-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/131.js#L663-L671) · [Before (L1331-L1390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/131.js#L1331-L1390)

```diff
-       nU.add(UU)
-     }
-     class hU {
-       constructor(UU, oU) {
-         this.joinSignal = UU, this.onWaiting = oU, this.deadline = null, this.transientDeadline = null, this.restartWaits = 0, this.transientWaits = 0, this.shownWaiting = !1, nU.has(UU) && (this.deadline = performance.now(), this.transientDeadline = this.deadline)
-       }
-       async waitToAskAgain(UU) {
-         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-         if (this.joinSignal.aborted) return "left";
-         const yU = function(UU, oU) {
-             let yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
-             const qU = Math.min(Math.max(UU * 2 ** oU, 2e3), 15e3);
-             return Math.round(qU * (.75 + .5 * yU()))
-           }(UU, null === oU ? this.restartWaits : this.transientWaits),
-           qU = performance.now();
-         let RU;
- ... (44 more removed lines; see GitHub link above)
+       var uU = UU.clientWidth,
+         FU = UU.clientHeight;
+       if (!uU && !FU) return WU;
+       var tU = oU(UU).getComputedStyle(UU),
+         aU = function(UU) {
+           for (var uU = {}, FU = 0, tU = ["top", "right", "bottom", "left"]; FU < tU.length; FU++) {
+             var aU = tU[FU],
+               gU = UU["padding-" + aU];
+             uU[aU] = KU(gU)
```

#### 43. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1392-L1393` → after: `L673-L684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L673-L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/131.js#L673-L684) · [Before (L1392-L1393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/131.js#L1392-L1393)

```diff
-         }
-         DU ||= null !== TU, qU = await oU("unreachable" === TU)
+           return uU
+         }(tU),
+         gU = aU.left + aU.right,
+         pU = aU.top + aU.bottom,
+         nU = KU(tU.width),
+         NU = KU(tU.height);
+       if ("border-box" === tU.boxSizing && (Math.round(nU + gU) !== uU && (nU -= xU(tU, "left", "right") + gU), Math.round(NU + pU) !== FU && (NU -= xU(tU, "top", "bottom") + pU)), ! function(UU) {
+           return UU === oU(UU).document.documentElement
+         }(UU)) {
+         var dU = Math.round(nU + gU) - uU,
+           AU = Math.round(NU + pU) - FU;
+         1 !== Math.abs(dU) && (nU -= dU), 1 !== Math.abs(AU) && (NU -= AU)
```

#### 44. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1396-L1400` → after: `L688-L692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L688-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/131.js#L688-L692) · [Before (L1396-L1400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/131.js#L1396-L1400)

```diff
-   },
-   6537: (UU, oU, yU) => {
-     function qU(UU, oU) {
-       return VU(UU, oU)
-     }
+     var eU = "undefined" !== typeof SVGGraphicsElement ? function(UU) {
+       return UU instanceof oU(UU).SVGGraphicsElement
+     } : function(UU) {
+       return UU instanceof oU(UU).SVGElement && "function" === typeof UU.getBBox
+     };
```

#### 45. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1402-L1403` → after: `L694-L698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L694-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/131.js#L694-L698) · [Before (L1402-L1403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/131.js#L1402-L1403)

```diff
-     function RU(UU, oU) {
-       return VU(DU(UU), DU(oU))
+     function bU(UU) {
+       return aU ? eU(UU) ? function(UU) {
+         var uU = UU.getBBox();
+         return qU(0, 0, uU.width, uU.height)
+       }(UU) : LU(UU) : WU
```

#### 46. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1406-L1407` → after: `L701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/131.js#L701) · [Before (L1406-L1407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/131.js#L1406-L1407)

```diff
-     function DU(UU) {
-       var oU, yU, qU, RU, DU;
+     function qU(UU, uU, FU, tU) {
```

#### 47. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1409-L1416` → after: `L703-L706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L703-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/131.js#L703-L706) · [Before (L1409-L1416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/131.js#L1409-L1416)

```diff
-         textureOverrides: null !== (oU = UU.textureOverrides) && void 0 !== oU ? oU : {},
-         modelOverrides: null !== (yU = UU.modelOverrides) && void 0 !== yU ? yU : {},
-         skyBoxes: null !== (qU = UU.skyBoxes) && void 0 !== qU ? qU : {},
-         customCss: null !== (RU = UU.customCss) && void 0 !== RU ? RU : {
-           fontFaces: [],
-           classStyles: {}
-         },
-         animations: null !== (DU = UU.animations) && void 0 !== DU ? DU : {}
+         x: UU,
+         y: uU,
+         width: FU,
+         height: tU
```

#### 48. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1419-L1431` → after: `L709-L799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L709-L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/131.js#L709-L799) · [Before (L1419-L1431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/131.js#L1419-L1431)

```diff
- 
-     function VU(UU, oU) {
-       if (UU === oU) return !0;
-       if ("object" !== typeof UU || "object" !== typeof oU || null === UU || null === oU || Array.isArray(UU) !== Array.isArray(oU)) return !1;
-       const yU = UU,
-         qU = oU,
-         RU = Object.keys(yU);
-       return RU.length === Object.keys(qU).length && RU.every((UU => Object.prototype.hasOwnProperty.call(qU, UU) && VU(yU[UU], qU[UU])))
-     }
-     yU.d(oU, {
-       b: () => RU,
-       e: () => qU
-     })
+     var CU = function() {
+         function UU(UU) {
+           this.broadcastWidth = 0, this.broadcastHeight = 0, this.contentRect_ = qU(0, 0, 0, 0), this.target = UU
+         }
+         return UU.prototype.isActive = function() {
+           var UU = bU(this.target);
+           return this.contentRect_ = UU, UU.width !== this.broadcastWidth || UU.height !== this.broadcastHeight
+         }, UU.prototype.broadcastRect = function() {
+           var UU = this.contentRect_;
+           return this.broadcastWidth = UU.width, this.broadcastHeight = UU.height, UU
+         }, UU
+       }(),
+       vU = function(UU, uU) {
+         var FU = function(UU) {
+           var uU = UU.x,
+             FU = UU.y,
+ ... (75 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/132.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/132.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f)

#### 1. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/132.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/132.js#L2)

```diff
- export const ids = [132, 133];
+ export const ids = [132, 137];
```

#### 2. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L4-L16` → after: `L4-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L4-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/132.js#L4-L15) · [Before (L4-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/132.js#L4-L16)

```diff
-   6475: (UU, oU, yU) => {
-     yU.d(oU, {
-       c: () => VU,
-       d: () => DU
-     });
-     var qU = yU(1449),
-       RU = yU(1860);
-     async function DU(UU, oU) {
-       try {
-         return await RU.b.getGame(UU, oU, !0)
-       } catch (yU) {
-         if ((0, RU.d)(yU)) throw yU;
-         return console.error("Failed to get game, asking again", yU), await RU.b.getGame(UU, oU, !0)
+   6590: (UU, uU, FU) => {
+     var tU = FU(6593);
+ 
+     function aU() {}
+ 
+     function gU() {}
+     gU.resetWarningCache = aU, UU.exports = function() {
+       function UU(UU, uU, FU, aU, gU, pU) {
+         if (pU !== tU) {
+           var nU = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
+           throw nU.name = "Invariant Violation", nU
+         }
```

#### 3. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L18-L30` → after: `L17-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L17-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/132.js#L17-L54) · [Before (L18-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/132.js#L18-L30)

```diff
-     }
-     async function VU(UU) {
-       const oU = await fetch(`${qU.clientSideServerUrls.s3Url}/${UU}`, {
-         headers: {
-           Accept: "application/json"
-         }
-       });
-       if (404 === oU.status || 403 === oU.status) return null;
-       if (!oU.ok) throw new Error(`Failed to download the texture pack (${oU.status})`);
-       return await oU.json()
-     }
-   },
-   10770: (UU, oU, yU) => {
+ 
+       function uU() {
+         return UU
+       }
+       UU.isRequired = UU;
+       var FU = {
+         array: UU,
+         bigint: UU,
+         bool: UU,
+         func: UU,
+         number: UU,
+         object: UU,
+         string: UU,
+         symbol: UU,
+         any: UU,
+         arrayOf: uU,
+ ... (22 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L33-L36` → after: `L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/132.js#L57) · [Before (L33-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/132.js#L33-L36)

```diff
-       g: () => MU,
-       k: () => ZU,
-       n: () => TU,
-       r: () => PU
+       g: () => dU
```

#### 5. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L38-L57` → after: `L59-L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L59-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/132.js#L59-L226) · [Before (L38-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/132.js#L38-L57)

```diff
-     var qU = yU(183),
-       RU = yU(1502),
-       DU = yU(2204);
-     const VU = 5e3;
- 
-     function kU(UU) {
-       return UU.code !== qU.h.REQUEST_TO_MATCHMAKING || !0 === UU.debugResult.MD ? null : void 0 !== UU.debugResult.error ? (0, DU.e)(UU.debugResult.error) ? "unreachable" : null : UU.message === qU.l ? "noServer" : null
-     }
- 
-     function MU(UU, oU) {
-       return RU.d.errorWithCode(UU, qU.h.REQUEST_TO_MATCHMAKING, {
-         severity: "low",
-         ...void 0 !== oU && Number.isFinite(oU) ? {
-           retryAfterMs: oU
-         } : {}
-       })
- ... (4 more removed lines; see GitHub link above)
+     var tU = FU(55),
+       aU = FU(1796),
+       gU = FU(1424),
+       pU = FU(101),
+       nU = FU(5112),
+       NU = FU(1548);
+ 
+     function dU() {
+       return !(0, pU.isMobile)()
+     }
+ 
+     function AU(UU) {
+       let {
+         disabled: uU,
+         openFolderPicker: FU,
+         onFiles: pU
+ ... (152 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L59-L124` → after: `L228-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L228-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/132.js#L228-L238) · [Before (L59-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/132.js#L59-L124)

```diff
-         severity: "medium"
-       })
-     }
-     const nU = new WeakSet;
- 
-     function TU(UU) {
-       nU.add(UU)
-     }
-     class hU {
-       constructor(UU, oU) {
-         this.joinSignal = UU, this.onWaiting = oU, this.deadline = null, this.transientDeadline = null, this.restartWaits = 0, this.transientWaits = 0, this.shownWaiting = !1, nU.has(UU) && (this.deadline = performance.now(), this.transientDeadline = this.deadline)
-       }
-       async waitToAskAgain(UU) {
-         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-         if (this.joinSignal.aborted) return "left";
-         const yU = function(UU, oU) {
- ... (50 more removed lines; see GitHub link above)
+         setError: pU,
+         onFiles: async function(FU) {
+           if (!nU.current) {
+             nU.current = !0, aU(!0), pU(null);
+             try {
+               await UU(await (0, AU.e)(FU))
+             } catch (tU) {
+               tU instanceof oU.d ? pU((0, WU.j)(uU, tU.translationKey, tU.params)) : (console.error("Failed to load the shader pack", tU), pU(uU("shaderPack:unexpectedError")))
+             } finally {
+               nU.current = !1, aU(!1)
+             }
```

#### 7. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L131` → after: `L244-L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L244-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/132.js#L244-L300) · [Before (L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/132.js#L131)

```diff
-   44258: (UU, oU, yU) => {
+   6653: (UU, uU, FU) => {
+     FU.d(uU, {
+       e: () => nU,
+       h: () => pU,
+       j: () => gU
+     });
+     var tU = FU(4600);
+     const aU = [UU => UU.strict ? "strict" : "nonStrict", UU => UU.program];
+ 
+     function gU(UU, uU) {
+       let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+       const tU = {};
+       for (const aU in FU) tU[aU] = `\0${aU}\0`;
+       return UU(uU, tU).replace(/\0(\w+)\0/g, ((UU, uU) => FU[uU]))
+     }
+ 
+ ... (41 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L133` → after: `L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/132.js#L302) · [Before (L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/132.js#L133)

```diff
-       gamePackSource: () => RU
+       ShaderPackPublishForm: () => CU
```

#### 9. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L135-L144` → after: `L304-L523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L304-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/132.js#L304-L523) · [Before (L135-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/132.js#L135-L144)

```diff
-     var qU = yU(6475);
- 
-     function RU(UU) {
-       return {
-         packKey: async oU => (await (0, qU.d)(UU, oU)).customTexturePackKey,
-         fetchPack: qU.c
-       }
-     }
-   },
-   57019: (UU, oU, yU) => {
+     var tU = FU(55),
+       aU = FU(8242),
+       gU = FU(225),
+       pU = FU(4605),
+       nU = FU(1712),
+       NU = FU(1796),
+       dU = FU(2075),
+       AU = FU(1342),
+       oU = FU(8276),
+       WU = FU(8278),
+       KU = FU(1849),
+       xU = FU(1424),
+       LU = FU(8287),
+       eU = FU(8314),
+       bU = FU(8237),
+       qU = FU(1548);
+ ... (204 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L146-L150` → after: `L525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/132.js#L525) · [Before (L146-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/132.js#L146-L150)

```diff
-       fetchGuestContext: () => pU,
-       guestJoinTarget: () => lU,
-       guestJoinWithPack: () => CU,
-       guestPackForGame: () => mU,
-       invalidateGuestTrafficCode: () => eU
+       default: () => AU
```

#### 11. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L152-L161` → after: `L527-L533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L527-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/132.js#L527-L533) · [Before (L152-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/132.js#L152-L161)

```diff
-     var qU = yU(1502),
-       RU = yU(1449),
-       DU = yU(1860),
-       VU = yU(99),
-       kU = yU(39385),
-       MU = yU(10770),
-       ZU = yU(1377),
-       nU = yU(38884),
-       TU = yU(44258),
-       hU = yU(44073);
+     var tU = FU(1862),
+       aU = FU(1796),
+       gU = FU(1424),
+       pU = FU(8270),
+       nU = FU(8253),
+       NU = FU(8237),
+       dU = FU(1548);
```

#### 12. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L164-L211` → after: `L536-L557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L536-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/132.js#L536-L557) · [Before (L164-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/132.js#L164-L211)

```diff
-       if (VU.featureFlags.useTurnstile) throw new nU.TurnstilePageError
-     }
- 
-     function pU() {
-       return (0, ZU.fetchAnonymousUserContext)(!0).catch((UU => (console.warn("the guest context didn't load", UU), null)))
-     }
-     async function mU(UU, oU, yU, qU) {
-       try {
-         const RU = await yU;
-         if (null === RU) return void console.warn(`the texture pack step for ${UU} has no guest context: the pack in play stays`);
-         await oU.packForGame(UU, (0, TU.gamePackSource)(RU), qU)
-       } catch (RU) {
-         console.warn(`the texture pack step for ${UU} failed: the pack in play stays`, RU)
-       }
-     }
-     async function CU(UU, oU, yU, qU) {
- ... (32 more removed lines; see GitHub link above)
+       const {
+         t: UU
+       } = (0, gU.C)(), uU = (0, tU.useNavigatePreserveSearch)();
+       return (0, nU.d)(), (0, dU.jsxs)("div", {
+         className: "ShaderPackPublishPage AnimFadeIn",
+         children: [(0, dU.jsx)("div", {
+           className: "ShaderPackPublishBack",
+           children: (0, dU.jsx)(aU.c, {
+             onClick: () => {
+               uU(NU.eb)
+             },
+             children: UU("shaderPackListing:backToPacks")
+           })
+         }), (0, dU.jsx)("h1", {
+           className: "ShaderPackPublishTitle",
+           children: UU("shaderPackListing:publishTitle")
+ ... (6 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L213-L241` → after: `L559-L560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L559-L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/132.js#L559-L560) · [Before (L213-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/132.js#L213-L241)

```diff
-           return {
-             result: ZU,
-             at: performance.now(),
-             askedAt: VU
-           }
-         }, VU = new MU.e((new AbortController).signal, (() => {})), ZU = await (0, MU.r)(await RU(!1), RU, VU);
-         if (!ZU.result.isError()) return ZU.result.getValue();
-         const nU = ZU.result.asError(),
-           {
-             error: TU
-           } = nU.debugResult;
-         if (TU instanceof Error) throw TU;
-         if (void 0 !== TU) throw new Error(nU.message);
-         throw new Error(`matchmaking refused: ${nU.message}`)
-       }(nU, oU, UU), pU = performance.now(), mU = RU.clientSideServerUrls.getServerWebSocketUrlFromServerUrl(TU.gameServerHost);
-       if (mU.isError()) throw new Error(`no socket URL for ${TU.gameServerHost}: ${mU.asError().message}`);
- ... (13 more removed lines; see GitHub link above)
+         })]
+       })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/133.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/133.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934)

#### 1. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/133.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/133.js#L2)

```diff
- export const ids = [133];
+ export const ids = [133, 192];
```

#### 2. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L4` → after: `L4-L705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L4-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/133.js#L4-L705) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/133.js#L4)

```diff
-   6475: (UU, oU, yU) => {
+   10934: (UU, uU, FU) => {
+     FU.r(uU), FU.d(uU, {
+       default: () => Ru
+     });
+     var tU = FU(1872),
+       aU = FU(22),
+       gU = FU(6197),
+       pU = FU(55),
+       nU = FU(1789);
+     var NU = FU(2400),
+       dU = FU(1862),
+       AU = FU(1667),
+       oU = FU(1424),
+       WU = FU(10942),
+       KU = FU(10947),
+       xU = FU(6102),
+ ... (686 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L7` → after: `L708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/133.js#L708) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/133.js#L7)

```diff
-       d: () => DU
+       f: () => gU
```

#### 4. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L9-L10` → after: `L710-L711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L710-L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/133.js#L710-L711) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/133.js#L9-L10)

```diff
-     var qU = yU(1449),
-       RU = yU(1860);
+     var tU = FU(1437),
+       aU = FU(1849);
```

#### 5. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L13` → after: `L714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/133.js#L714) · [Before (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/133.js#L13)

```diff
-         return await RU.b.getGame(UU, oU, !0)
+         return await aU.e.getGame(UU, uU, !0)
```

#### 6. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L15-L16` → after: `L716-L717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L716-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/133.js#L716-L717) · [Before (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/133.js#L15-L16)

```diff
-         if ((0, RU.d)(yU)) throw yU;
-         return console.error("Failed to get game, asking again", yU), await RU.b.getGame(UU, oU, !0)
+         if ((0, aU.g)(FU)) throw FU;
+         return console.error("Failed to get game, asking again", FU), await aU.e.getGame(UU, uU, !0)
```

#### 7. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L20` → after: `L721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/133.js#L721) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/133.js#L20)

```diff
-       const oU = await fetch(`${qU.clientSideServerUrls.s3Url}/${UU}`, {
+       const uU = await fetch(`${tU.clientSideServerUrls.s3Url}/${UU}`, {
```

#### 8. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L26` → after: `L727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/133.js#L727) · [Before (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/133.js#L26)

```diff
-       if (!oU.ok) throw new Error(`Failed to download the texture pack (${oU.status})`);
+       if (!uU.ok) throw new Error(`Failed to download the texture pack (${uU.status})`);
```

#### 9. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L30` → after: `L731-L1130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L731-L1130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/133.js#L731-L1130) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/133.js#L30)

```diff
-   44258: (UU, oU, yU) => {
+   10947: (UU, uU, FU) => {
+     FU.d(uU, {
+       c: () => eU,
+       g: () => bU
+     });
+     var tU = FU(177),
+       aU = FU(221),
+       gU = FU(1299),
+       pU = FU(1314),
+       nU = FU(1471),
+       NU = FU(2400),
+       dU = FU(3755),
+       AU = FU(1849),
+       oU = FU(1667),
+       WU = FU(1345),
+       KU = FU(10951),
+ ... (384 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L32` → after: `L1132-L1223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R1132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L1132-L1223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/133.js#L1132-L1223) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/133.js#L32)

```diff
-       gamePackSource: () => RU
+       importClientLoad: () => oU,
+       loadWasmPlay: () => xU,
+       loadWasmPlayAhead: () => LU,
+       loadWasmPreviews: () => eU
+     });
+     var tU = FU(5144),
+       aU = FU(3472),
+       gU = FU(2756),
+       pU = FU(6175),
+       nU = FU(5548),
+       NU = FU(6205),
+       dU = FU(10974);
+     let AU = null;
+ 
+     function oU() {
+       return Promise.all([FU.e(99), FU.e(116), FU.e(142), FU.e(266), FU.e(160), FU.e(159), FU.e(271), FU.e(78)]).then((() => FU(44477)))
+ ... (76 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L34` → after: `L1225-L1226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R1225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L1225-L1226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/133.js#L1225-L1226) · [Before (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/133.js#L34)

```diff
-     var qU = yU(6475);
+     var tU = FU(221),
+       aU = FU(6136);
```

#### 12. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L38-L39` → after: `L1409-L1416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R1409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L1409-L1416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/133.js#L1409-L1416) · [Before (L38-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/133.js#L38-L39)

```diff
-         packKey: async oU => (await (0, qU.d)(UU, oU)).customTexturePackKey,
-         fetchPack: qU.c
+         textureOverrides: null !== (uU = UU.textureOverrides) && void 0 !== uU ? uU : {},
+         modelOverrides: null !== (FU = UU.modelOverrides) && void 0 !== FU ? FU : {},
+         skyBoxes: null !== (tU = UU.skyBoxes) && void 0 !== tU ? tU : {},
+         customCss: null !== (aU = UU.customCss) && void 0 !== aU ? aU : {
+           fontFaces: [],
+           classStyles: {}
+         },
+         animations: null !== (gU = UU.animations) && void 0 !== gU ? gU : {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/134.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/134.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789)

#### 1. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/134.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/134.js#L2)

```diff
- export const ids = [134];
+ export const ids = [134, 135];
```

#### 2. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/134.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/134.js#L4)

```diff
-   6486: (UU, oU, yU) => {
+   6609: (UU, uU, FU) => {
```

#### 3. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L8-L41` → after: `L35-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L35-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/134.js#L35-L243) · [Before (L8-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/134.js#L8-L41)

```diff
-       g: () => mU,
-       k: () => FU
-     });
-     var qU = yU(68),
-       RU = yU(6488),
-       DU = yU(5675),
-       VU = yU(1695),
-       kU = yU(4802),
-       MU = yU(1350),
-       ZU = yU.n(MU),
-       nU = yU(1687),
-       TU = yU(2105),
-       hU = yU(6512),
-       PU = yU(1548);
- 
-     function pU(UU) {
- ... (18 more removed lines; see GitHub link above)
+       h: () => oU,
+       j: () => KU
+     });
+     var tU = FU(177),
+       aU = FU(1492),
+       gU = FU(2201);
+     const pU = 5e3;
+ 
+     function nU(UU) {
+       return UU.code !== tU.i.REQUEST_TO_MATCHMAKING || !0 === UU.debugResult.oU ? null : void 0 !== UU.debugResult.error ? (0, gU.b)(UU.debugResult.error) ? "unreachable" : null : UU.message === tU.j ? "noServer" : null
+     }
+ 
+     function NU(UU, uU) {
+       return aU.e.errorWithCode(UU, tU.i.REQUEST_TO_MATCHMAKING, {
+         severity: "low",
+         ...void 0 !== uU && Number.isFinite(uU) ? {
+ ... (193 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L43-L1139` → after: `L245-L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L245-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/134.js#L245-L248) · [Before (L43-L1139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/134.js#L43-L1139)

```diff
-         children: [(0, PU.jsxs)("div", {
-           className: "CheckboxInputAndText",
-           children: [(0, PU.jsx)("label", {
-             className: "CheckboxClickableLabel",
-             children: (0, PU.jsx)(DU.c, {
-               className: "SettingsCheckbox",
-               checked: qU,
-               disabled: MU,
-               onChange: () => {}
-             })
-           }), (0, PU.jsxs)("div", {
-             className: "CheckboxText",
-             children: [oU, RU && (0, PU.jsx)("span", {
-               onClick: UU => UU.stopPropagation(),
-               children: (0, PU.jsx)(VU.e, {
-                 className: "SettingsTextInputCircleInfo",
- ... (1081 more removed lines; see GitHub link above)
+         matchedAt: xU,
+         freshMs: WU.b
+       }
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/135.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/135.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13)

#### 1. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/135.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/135.js#L4)

```diff
-   6527: (UU, oU, yU) => {
+   6609: (UU, uU, FU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L7` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/135.js#L7) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/135.js#L7)

```diff
-       e: () => ZU
+       f: () => gU
```

#### 3. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L9-L17` → after: `L9-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L9-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/135.js#L9-L17) · [Before (L9-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/135.js#L9-L17)

```diff
-     var qU = yU(68),
-       RU = yU(1799),
-       DU = yU(1440),
-       VU = yU(99),
-       kU = yU(4972),
-       MU = yU(1548);
- 
-     function ZU() {
-       return !(0, VU.isMobile)()
+     var tU = FU(1437),
+       aU = FU(1849);
+     async function gU(UU, uU) {
+       try {
+         return await aU.e.getGame(UU, uU, !0)
+       } catch (FU) {
+         if ((0, aU.g)(FU)) throw FU;
+         return console.error("Failed to get game, asking again", FU), await aU.e.getGame(UU, uU, !0)
+       }
```

#### 4. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L21-L96` → after: `L37-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L37-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/135.js#L37-L39) · [Before (L21-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/135.js#L21-L96)

```diff
-       let {
-         disabled: oU,
-         openFolderPicker: yU,
-         onFiles: VU
-       } = UU;
-       const {
-         t: nU
-       } = (0, DU.J)(), TU = (0, qU.useRef)(null);
-       return (0, MU.jsxs)("div", {
-         className: "PackPickButtons",
-         "data-pad-mouse-only": !0,
-         children: [(0, MU.jsx)("input", {
-           ref: TU,
-           type: "file",
-           accept: ".zip,application/zip",
-           hidden: !0,
- ... (60 more removed lines; see GitHub link above)
+       return {
+         packKey: async uU => (await (0, tU.f)(UU, uU)).customTexturePackKey,
+         fetchPack: tU.c
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/136.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/136.js` (52 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036)

#### 1. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L5-L18349` → after: `L4-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L4-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/136.js#L4-L21) · [Before (L5-L18349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/136.js#L5-L18349)

```diff
-   7663: function(UU, oU, yU) {
-     var qU;
-     ! function() {
-       var RU, DU = 1e9,
-         VU = {
-           precision: 20,
-           rounding: 4,
-           toExpNeg: -7,
-           toExpPos: 21,
-           LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
-         },
-         kU = !0,
-         MU = "[DecimalError] ",
-         ZU = MU + "Invalid argument: ",
-         nU = MU + "Exponent out of range: ",
-         TU = Math.floor,
- ... (18329 more removed lines; see GitHub link above)
+   6617: (UU, uU, FU) => {
+     FU.d(uU, {
+       c: () => xU,
+       d: () => vU,
+       g: () => LU,
+       k: () => CU
+     });
+     var tU = FU(55),
+       aU = FU(6621),
+       gU = FU(5834),
+       pU = FU(1679),
+       nU = FU(4961),
+       NU = FU(1331),
+       dU = FU.n(NU),
+       AU = FU(1667),
+       oU = FU(2155),
+ ... (2 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L18352-L18398` → after: `L24-L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L24-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/136.js#L24-L66) · [Before (L18352-L18398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/136.js#L18352-L18398)

```diff
-       var oU = MV(UU, 2),
-         yU = oU[0],
-         qU = oU[1],
-         RU = yU,
-         DU = qU;
-       return yU > qU && (RU = qU, DU = yU), [RU, DU]
-     }
- 
-     function hV(UU, oU, yU) {
-       if (UU.lte(0)) return new(dD())(0);
-       var qU = VV.getDigitCount(UU.toNumber()),
-         RU = new(dD())(10).pow(qU),
-         DU = UU.div(RU),
-         VU = 1 !== qU ? .05 : .1,
-         kU = new(dD())(Math.ceil(DU.div(VU).toNumber())).add(yU).mul(VU).mul(RU);
-       return oU ? kU : new(dD())(Math.ceil(kU))
- ... (31 more removed lines; see GitHub link above)
+       let {
+         label: uU,
+         onClick: FU,
+         checked: tU,
+         circleInfoText: aU,
+         className: nU,
+         disabled: NU,
+         note: AU
+       } = UU;
+       return (0, KU.jsxs)("div", {
+         "aria-disabled": NU || void 0,
+         "data-pad-focusable": !0,
+         className: dU()("SettingBox CheckboxContainer", {
+           [nU]: nU,
+           SettingBoxDisabled: NU
+         }),
+ ... (27 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L18467-L18471` → after: `L71-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L71-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/136.js#L71-L138) · [Before (L18467-L18471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/136.js#L18467-L18471)

```diff
-       return lV = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
-         return typeof UU
-       } : function(UU) {
-         return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
-       }, lV(UU)
+       let {
+         name: uU,
+         onChange: FU,
+         min: aU,
+         max: gU,
+         step: nU,
+         initValue: NU,
+         circleInfoText: AU,
+         format: oU,
+         className: WU,
+         padStep: xU,
+         disabled: LU = !1,
+         selectableMax: eU,
+         cappedNote: bU,
+         note: CU,
+         onChangeComplete: vU,
+ ... (52 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L18475-L18505` → after: `L143-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L143-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/136.js#L143-L144) · [Before (L18475-L18505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/136.js#L18475-L18505)

```diff
-       return function(UU) {
-         if (Array.isArray(UU)) return rV(UU)
-       }(UU) || function(UU) {
-         if ("undefined" !== typeof Symbol && null != UU[Symbol.iterator] || null != UU["@@iterator"]) return Array.from(UU)
-       }(UU) || function(UU, oU) {
-         if (!UU) return;
-         if ("string" === typeof UU) return rV(UU, oU);
-         var yU = Object.prototype.toString.call(UU).slice(8, -1);
-         "Object" === yU && UU.constructor && (yU = UU.constructor.name);
-         if ("Map" === yU || "Set" === yU) return Array.from(UU);
-         if ("Arguments" === yU || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(yU)) return rV(UU, oU)
-       }(UU) || function() {
-         throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
-       }()
-     }
- 
- ... (15 more removed lines; see GitHub link above)
+       var uU;
+       return (null !== (uU = String(UU).split(".")[1]) && void 0 !== uU ? uU : "").length
```

#### 5. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L18509-L18533` → after: `L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/136.js#L148) · [Before (L18509-L18533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/136.js#L18509-L18533)

```diff
-       for (var oU = 1; oU < arguments.length; oU++) {
-         var yU = null != arguments[oU] ? arguments[oU] : {};
-         oU % 2 ? aV(Object(yU), !0).forEach((function(oU) {
-           JV(UU, oU, yU[oU])
-         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(yU)) : aV(Object(yU)).forEach((function(oU) {
-           Object.defineProperty(UU, oU, Object.getOwnPropertyDescriptor(yU, oU))
-         }))
-       }
-       return UU
-     }
- 
-     function JV(UU, oU, yU) {
-       return (oU = function(UU) {
-         var oU = function(UU, oU) {
-           if ("object" != lV(UU) || !UU) return UU;
-           var yU = UU[Symbol.toPrimitive];
- ... (9 more removed lines; see GitHub link above)
+       let {
```

#### 6. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L18535-L18927` → after: `L150-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L150-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/136.js#L150-L181) · [Before (L18535-L18927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/136.js#L18535-L18927)

```diff
-         enumerable: !0,
-         configurable: !0,
-         writable: !0
-       }) : UU[oU] = yU, UU
-     }
- 
-     function GV(UU, oU, yU) {
-       return JD()(UU) || JD()(oU) ? yU : (0, KV.v)(oU) ? bD()(UU, oU, yU) : YD()(oU) ? oU(UU) : yU
-     }
- 
-     function YV(UU, oU, yU, qU) {
-       var RU = ND()(UU, (function(UU) {
-         return GV(UU, oU)
-       }));
-       if ("number" === yU) {
-         var DU = RU.filter((function(UU) {
- ... (377 more removed lines; see GitHub link above)
+         min: FU,
+         max: gU,
+         step: pU,
+         onChange: nU,
+         orientation: NU,
+         reverse: dU,
+         setIsChanging: AU,
+         tooltip: oU,
+         labels: xU,
+         handleLabel: LU,
+         format: qU,
+         onChangeStart: CU,
+         onChangeComplete: vU,
+         padStep: iU,
+         disabled: sU = !1
+       } = UU;
+ ... (16 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L18929-L18937` → after: `L183-L225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L183-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/136.js#L183-L225) · [Before (L18929-L18937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/136.js#L18929-L18937)

```diff
-         none: mD,
-         silhouette: function(UU, oU) {
-           if ((yU = UU.length) > 0) {
-             for (var yU, qU = 0, RU = UU[oU[0]], DU = RU.length; qU < DU; ++qU) {
-               for (var VU = 0, kU = 0; VU < yU; ++VU) kU += UU[VU][qU][1] || 0;
-               RU[qU][1] += RU[qU][0] = -kU / 2
-             }
-             mD(UU, oU)
-           }
+         yU = (0, tU.useRef)(vU);
+       yU.current = vU, (0, tU.useEffect)((() => {
+         const UU = GU.current;
+         if (!UU) return;
+         const uU = UU => {
+           var uU;
+           eU.has(UU.key) && (null === (uU = yU.current) || void 0 === uU || uU.call(yU))
+         };
+         return UU.addEventListener("keyup", uU), () => {
+           UU.removeEventListener("keyup", uU)
+         }
+       }), []);
+       const cU = (0, tU.useRef)(null),
+         zU = (0, tU.useRef)((() => {}));
+       zU.current = () => {
+         null === AU || void 0 === AU || AU(!1), null === vU || void 0 === vU || vU()
+ ... (27 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L18939-L18952` → after: `L227-L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L227-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/136.js#L227-L230) · [Before (L18939-L18952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/136.js#L18939-L18952)

```diff
-         wiggle: function(UU, oU) {
-           if ((RU = UU.length) > 0 && (qU = (yU = UU[oU[0]]).length) > 0) {
-             for (var yU, qU, RU, DU = 0, VU = 1; VU < qU; ++VU) {
-               for (var kU = 0, MU = 0, ZU = 0; kU < RU; ++kU) {
-                 for (var nU = UU[oU[kU]], TU = nU[VU][1] || 0, hU = (TU - (nU[VU - 1][1] || 0)) / 2, PU = 0; PU < kU; ++PU) {
-                   var pU = UU[oU[PU]];
-                   hU += (pU[VU][1] || 0) - (pU[VU - 1][1] || 0)
-                 }
-                 MU += TU, ZU += hU * TU
-               }
-               yU[VU - 1][1] += yU[VU - 1][0] = DU, MU && (DU -= ZU / MU)
-             }
-             yU[VU - 1][1] += yU[VU - 1][0] = DU, mD(UU, oU)
-           }
+         setFraction: UU => {
+           if (sU) return;
+           const tU = EU(FU + (dU ? 1 - UU : UU) * (gU - FU));
+           tU !== uU && (JU.current || (JU.current = !0, null === CU || void 0 === CU || CU()), nU(tU))
```

#### 9. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L18954-L19147` → after: `L232-L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L232-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/136.js#L232-L233) · [Before (L18954-L19147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/136.js#L18954-L19147)

```diff
-         positive: function(UU) {
-           var oU = UU.length;
-           if (!(oU <= 0))
-             for (var yU = 0, qU = UU[0].length; yU < qU; ++yU)
-               for (var RU = 0, DU = 0; DU < oU; ++DU) {
-                 var VU = vD()(UU[DU][yU][1]) ? UU[DU][yU][0] : UU[DU][yU][1];
-                 VU >= 0 ? (UU[DU][yU][0] = RU, UU[DU][yU][1] = RU + VU, RU = UU[DU][yU][1]) : (UU[DU][yU][0] = 0, UU[DU][yU][1] = 0)
-               }
-         }
-       },
-       WV = function(UU, oU, yU) {
-         var qU = oU.map((function(UU) {
-             return UU.props.dataKey
-           })),
-           RU = EV[yU],
-           DU = function() {
- ... (178 more removed lines; see GitHub link above)
+         endDrag: () => {
+           JU.current && (JU.current = !1, null === vU || void 0 === vU || vU())
```

#### 10. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L19149-L19155` → after: `L235-L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L235-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/136.js#L235-L263) · [Before (L19149-L19155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/136.js#L19149-L19155)

```diff
-         if (UU && oU && oU.length >= 2) {
-           for (var RU = jD()(oU, (function(UU) {
-               return UU.coordinate
-             })), DU = 1 / 0, VU = 1, kU = RU.length; VU < kU; VU++) {
-             var MU = RU[VU],
-               ZU = RU[VU - 1];
-             DU = Math.min((MU.coordinate || 0) - (ZU.coordinate || 0), DU)
+       }), (0, KU.jsx)("div", {
+         ref: GU,
+         style: {
+           display: "contents"
+         },
+         children: (0, KU.jsx)(aU.e, {
+           ref: cU,
+           value: uU,
+           min: FU,
+           max: gU,
+           step: pU,
+           onChange: (UU, uU) => {
+             if ("keydown" !== uU.type) {
+               if ("mousemove" === uU.type && 0 === uU.buttons) return void cU.current.handleEnd();
+               if (cU.current.state.limit <= 0) return
+             }
+ ... (13 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L19185-L19629` → after: `L266-L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L266-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/136.js#L266-L277) · [Before (L19185-L19629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/136.js#L19185-L19629)

```diff
-       }
-   },
-   7604: (UU, oU, yU) => {
-     yU.d(oU, {
-       d: () => hU,
-       h: () => TU
-     });
-     var qU = yU(7456);
- 
-     function RU(UU) {
-       return RU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
-         return typeof UU
-       } : function(UU) {
-         return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
-       }, RU(UU)
-     }
- ... (429 more removed lines; see GitHub link above)
+       })
+     }
+     async function CU() {
+       const UU = AU.NotificationProvider.showPromptPopup({
+         title: "settingsMenu:reloadPagePopupTitle",
+         subtitle: "settingsMenu:reloadPagePopupSubtitle",
+         confirmText: "settingsMenu:reloadPagePopupConfirm",
+         confirmTooltip: "",
+         cancelText: "general:cancel",
+         cancelTooltip: ""
+       });
+       !0 === await UU.getResult() && (0, oU.reloadBloxd)()
```

#### 12. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L19633-L19637` → after: `L281-L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L281-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/136.js#L281-L302) · [Before (L19633-L19637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/136.js#L19633-L19637)

```diff
-       return lU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
-         return typeof UU
-       } : function(UU) {
-         return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
-       }, lU(UU)
+       let {
+         label: uU,
+         options: FU,
+         value: tU,
+         onChange: aU,
+         circleInfoText: gU
+       } = UU;
+       return (0, KU.jsxs)("div", {
+         className: "SettingBox SegmentedSettingRow",
+         children: [(0, KU.jsxs)("div", {
+           className: "SliderText",
+           children: [uU, gU && (0, KU.jsx)(pU.b, {
+             className: "SettingsTextInputCircleInfo",
+             hoverInfo: gU
+           })]
+         }), (0, KU.jsx)(nU.b, {
+ ... (6 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L19639-L19666` → after: `L304-L336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L304-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/136.js#L304-L336) · [Before (L19639-L19666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/136.js#L19639-L19666)

```diff
-     var sU = {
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
- ... (12 more removed lines; see GitHub link above)
+   },
+   8325: (UU, uU, FU) => {
+     FU.r(uU), FU.d(uU, {
+       default: () => VU
+     });
+     var tU = FU(55),
+       aU = FU(1872),
+       gU = FU(8242),
+       pU = FU(1471),
+       nU = FU(384),
+       NU = FU(1889),
+       dU = FU(1811),
+       AU = FU(1862),
+       oU = FU(1796),
+       WU = FU(1679),
+       KU = FU(1972),
+ ... (17 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L19668-L19675` → after: `L338-L499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L338-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/136.js#L338-L499) · [Before (L19668-L19675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/136.js#L19668-L19675)

```diff
-     function GU(UU, oU) {
-       var yU = [],
-         qU = [];
-       return qU = Array.isArray(oU) ? oU.map((function(UU) {
-         return rU(UU)
-       })) : [rU(oU)], JU(UU).forEach((function(UU) {
-         var oU = RU()(UU, "type.displayName") || RU()(UU, "type.name"); - 1 !== qU.indexOf(oU) && yU.push(UU)
-       })), yU
+     function zU(UU) {
+       let {
+         details: uU,
+         owner: FU,
+         onChanged: aU
+       } = UU;
+       const {
+         t: pU
+       } = (0, vU.C)(), nU = (0, AU.useNavigatePreserveSearch)(), {
+         userContext: NU
+       } = (0, bU.b)(), [WU, KU] = (0, tU.useState)(!1), [xU, LU] = (0, tU.useState)(null), [eU, CU] = (0, tU.useState)(!1), {
+         packId: iU,
+         name: sU,
+         description: zU,
+         live: JU
+       } = uU;
+ ... (146 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L19678-L19680` → after: `L510-L584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L510-L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/136.js#L510-L584) · [Before (L19678-L19680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/136.js#L19678-L19680)

```diff
-     function YU(UU, oU) {
-       var yU = GU(UU, oU);
-       return yU && yU[0]
+     function BU(UU) {
+       let {
+         item: uU
+       } = UU;
+       const {
+         t: FU
+       } = (0, vU.C)(), [aU] = (0, rU.h)(), [pU, nU] = (0, tU.useState)(aU), [NU, dU] = (0, tU.useState)(!1), [AU, oU] = (0, tU.useState)(!1), {
+         s3Url: WU
+       } = QU.clientSideServerUrls, {
+         width: KU,
+         height: xU
+       } = gU.y.large, LU = (0, gU.z)(WU, uU, pU, "large"), {
+         renderVersion: eU
+       } = uU;
+       return (0, yU.jsxs)("div", {
+         className: "ShaderPackPreviews",
+ ... (59 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L19682-L19720` → after: `L586-L597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L586-L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/136.js#L586-L597) · [Before (L19682-L19720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/136.js#L19682-L19720)

```diff
-     var QU = function(UU) {
-         if (!UU || !UU.props) return !1;
-         var oU = UU.props,
-           yU = oU.width,
-           qU = oU.height;
-         return !(!(0, mU.x)(yU) || yU <= 0 || !(0, mU.x)(qU) || qU <= 0)
-       },
-       AU = ["a", "altGlyph", "altGlyphDef", "altGlyphItem", "animate", "animateColor", "animateMotion", "animateTransform", "circle", "clipPath", "color-profile", "cursor", "defs", "desc", "ellipse", "feBlend", "feColormatrix", "feComponentTransfer", "feComposite", "feConvolveMat … [truncated]
-       HU = function(UU) {
-         return UU && UU.type && MU()(UU.type) && AU.indexOf(UU.type) >= 0
-       },
-       bU = function(UU) {
-         return UU && "object" === lU(UU) && "clipDot" in UU
-       },
-       xU = function(UU, oU, yU) {
-         if (!UU || "function" === typeof UU || "boolean" === typeof UU) return null;
- ... (23 more removed lines; see GitHub link above)
+ 
+     function MU(UU) {
+       let {
+         fullUrl: uU,
+         largeUrl: FU,
+         alt: aU,
+         onClose: gU
+       } = UU;
+       const pU = (0, tU.useRef)(null);
+       return (0, ZU.v)("popup", pU, gU), (0, tU.useEffect)((() => {
+         function UU(UU) {
+           "Escape" === UU.key && (UU.stopPropagation(), gU())
```

#### 17. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L19722-L19733` → after: `L599-L600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L599-L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/136.js#L599-L600) · [Before (L19722-L19733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/136.js#L19722-L19733)

```diff
-         return !0
-       },
-       zU = function(UU, oU) {
-         if (VU()(UU) && VU()(oU)) return !0;
-         if (!VU()(UU) && !VU()(oU)) {
-           var yU = UU.props || {},
-             qU = yU.children,
-             RU = eU(yU, KU),
-             DU = oU.props || {},
-             kU = DU.children,
-             MU = eU(DU, FU);
-           return qU && kU ? (0, CU.e)(RU, MU) && NU(qU, kU) : !qU && !kU && (0, CU.e)(RU, MU)
+         return window.addEventListener("keydown", UU, !0), () => {
+           window.removeEventListener("keydown", UU, !0)
```

#### 18. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L19735-L19750` → after: `L602-L612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L602-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/136.js#L602-L612) · [Before (L19735-L19750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/136.js#L19735-L19750)

```diff
-         return !1
-       },
-       vU = function(UU, oU) {
-         var yU = [],
-           qU = {};
-         return JU(UU).forEach((function(UU, RU) {
-           if (HU(UU)) yU.push(UU);
-           else if (UU) {
-             var DU = rU(UU.type),
-               VU = oU[DU] || {},
-               kU = VU.handler,
-               MU = VU.once;
-             if (kU && (!MU || !qU[DU])) {
-               var ZU = kU(UU, DU, RU);
-               yU.push(ZU), qU[DU] = !0
-             }
+       }), [gU]), (0, JU.createPortal)((0, yU.jsxs)("div", {
+         ref: pU,
+         className: "ShaderPackFullSize",
+         onClick: gU,
+         children: [(0, yU.jsx)("img", {
+           className: "ShaderPackFullSizeImage",
+           src: uU,
+           alt: aU,
+           draggable: !1,
+           style: {
+             backgroundImage: `url(${FU})`
```

#### 19. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L19752-L19768` → after: `L614-L618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L614-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/136.js#L614-L618) · [Before (L19752-L19768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/136.js#L19752-L19768)

```diff
-         })), yU
-       },
-       tU = function(UU) {
-         var oU = UU && UU.type;
-         return oU && sU[oU] ? sU[oU] : null
-       },
-       gU = function(UU, oU) {
-         return JU(oU).indexOf(UU)
-       }
-   },
-   6922: (UU, oU, yU) => {
-     function qU(UU, oU) {
-       for (var yU in UU)
-         if ({}.hasOwnProperty.call(UU, yU) && (!{}.hasOwnProperty.call(oU, yU) || UU[yU] !== oU[yU])) return !1;
-       for (var qU in oU)
-         if ({}.hasOwnProperty.call(oU, qU) && !{}.hasOwnProperty.call(UU, qU)) return !1;
- ... (1 more removed lines; see GitHub link above)
+         }), (0, yU.jsx)(oU.n, {
+           className: "ShaderPackFullSizeClose",
+           onClick: gU
+         })]
+       }), document.body)
```

#### 20. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L19770-L19780` → after: `L620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/136.js#L620) · [Before (L19770-L19780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/136.js#L19770-L19780)

```diff
-     yU.d(oU, {
-       e: () => qU
-     })
-   },
-   7677: (UU, oU, yU) => {
-     yU.d(oU, {
-       c: () => nU
-     });
-     var qU = yU(7525),
-       RU = yU(7606),
-       DU = yU(6904);
+     const XU = 5;
```

#### 21. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L19783-L19788` → after: `L623-L633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L623-L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/136.js#L623-L633) · [Before (L19783-L19788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/136.js#L19783-L19788)

```diff
-       return VU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
-         return typeof UU
-       } : function(UU) {
-         return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
-       }, VU(UU)
-     }
+       let {
+         item: uU,
+         packUrl: FU,
+         baselineUrl: aU
+       } = UU;
+       const {
+         t: pU
+       } = (0, vU.C)(), [nU, NU] = (0, tU.useState)(50), dU = (0, tU.useRef)(!1), AU = (0, tU.useRef)(null), {
+         width: oU,
+         height: WU
+       } = gU.y.large;
```

#### 22. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L19790-L19796` → after: `L635-L636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L635-L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/136.js#L635-L636) · [Before (L19790-L19796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/136.js#L19790-L19796)

```diff
-     function kU(UU, oU) {
-       var yU = Object.keys(UU);
-       if (Object.getOwnPropertySymbols) {
-         var qU = Object.getOwnPropertySymbols(UU);
-         oU && (qU = qU.filter((function(oU) {
-           return Object.getOwnPropertyDescriptor(UU, oU).enumerable
-         }))), yU.push.apply(yU, qU)
+       function KU(UU) {
+         NU((uU => (0, SU.i)(uU + UU, 0, 100)))
```

#### 23. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L19801-L19808` → after: `L639-L641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L639-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/136.js#L639-L641) · [Before (L19801-L19808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/136.js#L19801-L19808)

```diff
-     function MU(UU) {
-       for (var oU = 1; oU < arguments.length; oU++) {
-         var yU = null != arguments[oU] ? arguments[oU] : {};
-         oU % 2 ? kU(Object(yU), !0).forEach((function(oU) {
-           ZU(UU, oU, yU[oU])
-         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(yU)) : kU(Object(yU)).forEach((function(oU) {
-           Object.defineProperty(UU, oU, Object.getOwnPropertyDescriptor(yU, oU))
-         }))
+       function xU(UU) {
+         const uU = UU.currentTarget.getBoundingClientRect();
+         NU((0, SU.i)((UU.clientX - uU.left) / uU.width * 100, 0, 100))
```

#### 24. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L19810-L19871` → after: `L643-L703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L643-L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/136.js#L643-L703) · [Before (L19810-L19871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/136.js#L19810-L19871)

```diff
-       return UU
-     }
- 
-     function ZU(UU, oU, yU) {
-       return (oU = function(UU) {
-         var oU = function(UU, oU) {
-           if ("object" != VU(UU) || !UU) return UU;
-           var yU = UU[Symbol.toPrimitive];
-           if (void 0 !== yU) {
-             var qU = yU.call(UU, oU || "default");
-             if ("object" != VU(qU)) return qU;
-             throw new TypeError("@@toPrimitive must return a primitive value.")
-           }
-           return ("string" === oU ? String : Number)(UU)
-         }(UU, "string");
-         return "symbol" == VU(oU) ? oU : oU + ""
- ... (46 more removed lines; see GitHub link above)
+       return (0, jU.f)(AU, {
+         adjust: UU => {
+           KU(UU * XU)
+         },
+         setFraction: UU => {
+           NU(100 * UU)
+         },
+         endDrag: () => {}
+       }), (0, yU.jsxs)("div", {
+         ref: AU,
+         className: "ShaderPackCompare",
+         "data-pad-slider": "",
+         "data-pad-focusable": "",
+         role: "slider",
+         tabIndex: 0,
+         "aria-label": pU("shaderPackListing:compare"),
+ ... (45 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L19901-L19905` → after: `L708-L721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L708-L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/136.js#L708-L721) · [Before (L19901-L19905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/136.js#L19901-L19905)

```diff
-       return VU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
-         return typeof UU
-       } : function(UU) {
-         return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
-       }, VU(UU)
+       let {
+         side: uU,
+         onClick: FU,
+         children: tU
+       } = UU;
+       return (0, yU.jsx)("button", {
+         type: "button",
+         className: `ShaderPackStageButton ${uU}`,
+         onClick: FU,
+         children: (0, yU.jsx)("span", {
+           className: "ShaderPackStageButtonFace SmallTextBold",
+           children: tU
+         })
+       })
```

#### 26. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L19907-L19953` → after: `L723-L734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L723-L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/136.js#L723-L734) · [Before (L19907-L19953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/136.js#L19907-L19953)

```diff
-     var kU = ["aria-activedescendant", "aria-atomic", "aria-autocomplete", "aria-busy", "aria-checked", "aria-colcount", "aria-colindex", "aria-colspan", "aria-controls", "aria-current", "aria-describedby", "aria-details", "aria-disabled", "aria-errormessage", "aria-expanded", "a … [truncated]
-       MU = ["points", "pathLength"],
-       ZU = {
-         svg: ["viewBox", "children"],
-         polygon: MU,
-         polyline: MU
-       },
-       nU = ["dangerouslySetInnerHTML", "onCopy", "onCopyCapture", "onCut", "onCutCapture", "onPaste", "onPasteCapture", "onCompositionEnd", "onCompositionEndCapture", "onCompositionStart", "onCompositionStartCapture", "onCompositionUpdate", "onCompositionUpdateCapture", "onFocus" … [truncated]
-       TU = function(UU, oU) {
-         if (!UU || "function" === typeof UU || "boolean" === typeof UU) return null;
-         var yU = UU;
-         if ((0, qU.isValidElement)(UU) && (yU = UU.props), !DU()(yU)) return null;
-         var RU = {};
-         return Object.keys(yU).forEach((function(UU) {
-           nU.includes(UU) && (RU[UU] = oU || function(oU) {
-             return yU[UU](yU, oU)
- ... (31 more removed lines; see GitHub link above)
+     var lU = FU(6617),
+       OU = FU(359),
+       TU = FU(853),
+       HU = FU(4616);
+     const mU = {
+       compiler: "shaderPack:compilerUnavailable",
+       download: "shaderPackListing:useDownloadFailed",
+       apiVersion: "shaderPackListing:useOtherApiVersion",
+       invalid: "shaderPackListing:useInvalid",
+       errors: "shaderPackListing:useFailsHere",
+       save: "shaderPack:saveFailed"
+     };
```

#### 27. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L19956-L19978` → after: `L737-L777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L737-L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/136.js#L737-L777) · [Before (L19956-L19978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/136.js#L19956-L19978)

```diff
-       if ("object" === typeof UU && null !== UU) {
-         var oU = UU.$$typeof;
-         switch (oU) {
-           case qU:
-             switch (UU = UU.type) {
-               case DU:
-               case kU:
-               case VU:
-               case hU:
-               case PU:
-                 return UU;
-               default:
-                 switch (UU = UU && UU.$$typeof) {
-                   case nU:
-                   case ZU:
-                   case TU:
- ... (7 more removed lines; see GitHub link above)
+       const {
+         userContext: uU
+       } = (0, bU.b)(), [aU, gU] = (0, tU.useState)(null), [pU, nU] = (0, tU.useState)(!1), [NU, dU] = (0, tU.useState)(!1), [AU, oU] = (0, tU.useState)(null), WU = null === UU || void 0 === UU ? void 0 : UU.packId, KU = null === UU || void 0 === UU ? void 0 : UU.sourceHash;
+       return (0, tU.useEffect)((() => {
+         if (nU(!1), oU(null), void 0 === WU) return;
+         let UU = !1;
+         return Promise.all([(0, CU.hasUsableWebGpuAdapter)(), (0, HU.g)()]).then((uU => {
+           let [FU, tU] = uU;
+           var aU;
+           UU || (gU(FU), nU((null === tU || void 0 === tU || null === (aU = tU.listing) || void 0 === aU ? void 0 : aU.packId) === WU && tU.listing.sourceHash === KU))
+         })).catch((uU => {
+           console.error("Failed to check whether this shader pack can be used", uU), UU || gU(!1)
+         })), () => {
+           UU = !0
+         }
+       }), [WU, KU]), {
+ ... (25 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L19980-L19981` → after: `L779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/136.js#L779) · [Before (L19980-L19981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/136.js#L19980-L19981)

```diff
-           case RU:
-             return oU
+           }(UU)
```

#### 29. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L19985-L19992` → after: `L783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/136.js#L783) · [Before (L19985-L19992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/136.js#L19985-L19992)

```diff
-     yU = Symbol.for("react.module.reference"), oU.isFragment = function(UU) {
-       return wU(UU) === DU
-     }
-   },
-   6911: (UU, oU, yU) => {
-     UU.exports = yU(6916)
-   },
-   6577: (UU, oU, yU) => {
+ 
```

#### 30. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L19994-L20009` → after: `L785-L816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L785-L816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/136.js#L785-L816) · [Before (L19994-L20009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/136.js#L19994-L20009)

```diff
-       var oU, yU, RU = "";
-       if ("string" == typeof UU || "number" == typeof UU) RU += UU;
-       else if ("object" == typeof UU)
-         if (Array.isArray(UU)) {
-           var DU = UU.length;
-           for (oU = 0; oU < DU; oU++) UU[oU] && (yU = qU(UU[oU])) && (RU && (RU += " "), RU += yU)
-         } else
-           for (yU in UU) UU[yU] && (RU && (RU += " "), RU += yU);
-       return RU
-     }
-     yU.d(oU, {
-       e: () => RU
-     });
-     const RU = function() {
-       for (var UU, oU, yU = 0, RU = "", DU = arguments.length; yU < DU; yU++)(UU = arguments[yU]) && (oU = qU(UU)) && (RU && (RU += " "), RU += oU);
-       return RU
+       let {
+         packUse: uU
+       } = UU;
+       const {
+         t: FU
+       } = (0, vU.C)(), {
+         webGpuUsable: tU,
+         inUse: aU,
+         busy: gU,
+         errorKey: pU,
+         use: nU
+       } = uU, NU = (0, TU.d)(), dU = aU && !NU;
+       return (0, yU.jsxs)("div", {
+         className: "ShaderPackUse",
+         children: [(0, yU.jsxs)(oU.r, {
+           disabled: !0 !== tU || aU || NU,
+ ... (16 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L20021-L20029` → after: `L820-L828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L820-L828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/136.js#L820-L828) · [Before (L20021-L20029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/136.js#L20021-L20029)

```diff
-       var UU, oU, yU = (0, RU.c)().unknown(void 0),
-         VU = yU.domain,
-         kU = yU.range,
-         MU = 0,
-         ZU = 1,
-         nU = !1,
-         TU = 0,
-         hU = 0,
-         PU = .5;
+       var UU;
+       const {
+         t: uU
+       } = (0, vU.C)(), FU = (0, AU.useNavigatePreserveSearch)(), {
+         packId: gU
+       } = (0, aU.D)(), {
+         userContext: pU,
+         isUserContextUpdating: nU
+       } = (0, bU.b)(), [WU, xU] = (0, tU.useState)(null), [LU, CU] = (0, tU.useState)(null), [iU, sU] = (0, tU.useState)(0), GU = (0, tU.useRef)(0);
```

#### 32. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L20032-L20068` → after: `L831-L892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L831-L892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/136.js#L831-L892) · [Before (L20032-L20068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/136.js#L20032-L20068)

```diff
-         var yU = VU().length,
-           qU = ZU < MU,
-           RU = qU ? ZU : MU,
-           DU = qU ? MU : ZU;
-         UU = (DU - RU) / Math.max(1, yU - TU + 2 * hU), nU && (UU = Math.floor(UU)), RU += (DU - RU - UU * (yU - TU)) * PU, oU = UU * (1 - TU), nU && (RU = Math.round(RU), oU = Math.round(oU));
-         var pU = function(UU, oU, yU) {
-           UU = +UU, oU = +oU, yU = (RU = arguments.length) < 2 ? (oU = UU, UU = 0, 1) : RU < 3 ? 1 : +yU;
-           for (var qU = -1, RU = 0 | Math.max(0, Math.ceil((oU - UU) / yU)), DU = new Array(RU); ++qU < RU;) DU[qU] = UU + qU * yU;
-           return DU
-         }(yU).map((function(oU) {
-           return RU + UU * oU
-         }));
-         return kU(qU ? pU.reverse() : pU)
-       }
-       return delete yU.unknown, yU.domain = function(UU) {
-         return arguments.length ? (VU(UU), pU()) : VU()
- ... (21 more removed lines; see GitHub link above)
+         var UU;
+         null !== (UU = (0, AU.getPreviousLocation)()) && void 0 !== UU && UU.startsWith(EU.eb) ? FU(-1) : FU(EU.eb)
+       }(0, eU.e)(PU), (0, rU.d)(), (0, tU.useEffect)((() => {
+         if (nU || void 0 === gU) return;
+         const UU = ++GU.current;
+         CU(null), qU.e.getShaderPack(pU, gU).then((uU => {
+           GU.current === UU && xU(uU)
+         })).catch((uU => {
+           GU.current === UU && (console.error("Failed to get the shader pack", uU), xU(null), CU({
+             error: uU
+           }))
+         }))
+       }), [gU, pU, nU, iU]);
+       const hU = () => {
+           sU((UU => UU + 1))
+         },
+ ... (46 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L20148-L20149` → after: `L897-L899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L897-L899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/136.js#L897-L899) · [Before (L20148-L20149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/136.js#L20148-L20149)

```diff
-         _intern: yU,
-         _key: qU
+         item: uU,
+         favourites: FU,
+         packUse: tU
```

#### 34. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L20151-L20152` → after: `L901-L914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L901-L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/136.js#L901-L914) · [Before (L20151-L20152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/136.js#L20151-L20152)

```diff
-       const RU = qU(oU);
-       return yU.has(RU) ? yU.get(RU) : oU
+       const aU = FU.isFavourite(uU.packId);
+       return (0, yU.jsxs)("div", {
+         className: "ShaderPackInformationActions",
+         children: [CU.featureFlags.settings.canUseShaderPacks && (0, yU.jsx)(YU, {
+           packUse: tU
+         }), (0, yU.jsx)(oU.F, {
+           className: "ShaderPackInformationLike",
+           onClick: () => {
+             FU.toggle(uU.packId)
+           },
+           isLiked: !0 === aU,
+           isLoading: null === aU
+         })]
+       })
```

#### 35. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L20155` → after: `L917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/136.js#L917) · [Before (L20155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/136.js#L20155)

```diff
-     function DU(UU, oU) {
+     function Uu(UU) {
```

#### 36. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L20157-L20158` → after: `L919-L922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L919-L922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/136.js#L919-L922) · [Before (L20157-L20158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/136.js#L20157-L20158)

```diff
-         _intern: yU,
-         _key: qU
+         item: uU,
+         ownerPreview: FU,
+         bloxdhubSlug: tU,
+         actions: aU
```

#### 37. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L20160-L20161` → after: `L924-L1006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L924-L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/136.js#L924-L1006) · [Before (L20160-L20161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/136.js#L20160-L20161)

```diff
-       const RU = qU(oU);
-       return yU.has(RU) ? yU.get(RU) : (yU.set(RU, oU), oU)
+       const {
+         t: nU
+       } = (0, vU.C)(), NU = (0, LU.r)(), dU = null === tU ? null : (0, gU.h)(tU);
+       return (0, yU.jsxs)("div", {
+         className: "ShaderPackFacts",
+         children: [uU.description && (0, yU.jsx)("p", {
+           className: "ShaderPackDescription",
+           children: uU.description
+         }), (0, yU.jsxs)("div", {
+           className: "ShaderPackFeatureList",
+           children: [(null !== FU || null !== dU) && (0, yU.jsx)("div", {
+             className: "ShaderPackAuthor",
+             children: null !== FU ? (0, yU.jsxs)(yU.Fragment, {
+               children: [(0, yU.jsx)(xU.d, {
+                 playerSocialPreview: FU,
+                 showLocation: !1,
+ ... (67 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L20164` → after: `L1009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R1009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L1009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/136.js#L1009) · [Before (L20164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/136.js#L20164)

```diff
-     function VU(UU, oU) {
+     function uu(UU) {
```

#### 39. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L20166-L20167` → after: `L1011-L1013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R1011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L1011-L1013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/136.js#L1011-L1013) · [Before (L20166-L20167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/136.js#L20166-L20167)

```diff
-         _intern: yU,
-         _key: qU
+         label: uU,
+         time: FU,
+         now: tU
```

#### 40. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L20169-L20191` → after: `L1015-L1024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R1015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L1015-L1024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/136.js#L1015-L1024) · [Before (L20169-L20191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/136.js#L20169-L20191)

```diff
-       const RU = qU(oU);
-       return yU.has(RU) && (oU = yU.get(RU), yU.delete(RU)), oU
-     }
- 
-     function kU(UU) {
-       return null !== UU && "object" === typeof UU ? UU.valueOf() : UU
-     }
-     var MU = yU(7619);
-     const ZU = Symbol("implicit");
- 
-     function nU() {
-       var UU = new qU,
-         oU = [],
-         yU = [],
-         RU = ZU;
- 
- ... (7 more removed lines; see GitHub link above)
+       const {
+         t: aU,
+         selectedLanguage: gU
+       } = (0, vU.C)(), pU = new Date(FU);
+       let NU = pU.toLocaleDateString();
+       if (tU - FU <= 30 * nU.g) {
+         const UU = (0, vU.o)(gU.code, "shaderPackListing:timeAgo");
+         NU = aU("shaderPackListing:timeAgo", {
+           time: (0, nU.cb)(UU, FU, tU)
+         })
```

#### 41. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L20193-L20204` → after: `L1026-L1035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R1026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L1026-L1035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/136.js#L1026-L1035) · [Before (L20193-L20204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/136.js#L20193-L20204)

```diff
-       return DU.domain = function(yU) {
-         if (!arguments.length) return oU.slice();
-         oU = [], UU = new qU;
-         for (const qU of yU) UU.has(qU) || UU.set(qU, oU.push(qU) - 1);
-         return DU
-       }, DU.range = function(UU) {
-         return arguments.length ? (yU = Array.from(UU), DU) : yU.slice()
-       }, DU.unknown = function(UU) {
-         return arguments.length ? (RU = UU, DU) : RU
-       }, DU.copy = function() {
-         return nU(oU, yU).unknown(RU)
-       }, MU.e.apply(DU, arguments), DU
+       return (0, yU.jsx)(WU.e, {
+         tooltipInner: pU.toLocaleString(),
+         children: (0, yU.jsxs)("div", {
+           children: [(0, yU.jsx)("dt", {
+             children: uU
+           }), (0, yU.jsx)("dd", {
+             children: NU
+           })]
+         })
+       })
```

#### 42. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L20207` → after: `L1038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R1038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L1038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/136.js#L1038) · [Before (L20207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/136.js#L20207)

```diff
-   7685: (UU, oU, yU) => {
+   8245: (UU, uU, FU) => {
```

#### 43. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L20209` → after: `L1040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R1040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L1040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/136.js#L1040) · [Before (L20209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/136.js#L20209)

```diff
-       c: () => qU
+       d: () => nU
```

#### 44. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L20211` → after: `L1042-L1045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R1042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L1042-L1045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/136.js#L1042-L1045) · [Before (L20211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/136.js#L20211)

```diff
-     Array.prototype.slice;
+     var tU = FU(1331),
+       aU = FU.n(tU),
+       gU = FU(1424),
+       pU = FU(1548);
```

#### 45. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L20214-L20221` → after: `L1048-L1060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R1048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L1048-L1060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/136.js#L1048-L1060) · [Before (L20214-L20221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/136.js#L20214-L20221)

```diff
-       return "object" === typeof UU && "length" in UU ? UU : Array.from(UU)
-     }
-   },
-   7575: (UU, oU, yU) => {
-     function qU(UU) {
-       return function() {
-         return UU
-       }
+       let {
+         item: uU,
+         className: FU
+       } = UU;
+       const {
+         t: tU
+       } = (0, gU.C)();
+       return null === uU.renderId || uU.previewsOutdated ? (0, pU.jsx)("div", {
+         className: aU()("ShaderPackPreviewsNotice", FU),
+         children: (0, pU.jsx)("span", {
+           children: tU(null === uU.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
+         })
+       }) : null
```

#### 46. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L20227` → after: `L1063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R1063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L1063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/136.js#L1063) · [Before (L20227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/136.js#L20227)

```diff
-   7577: (UU, oU, yU) => {
+   8265: (UU, uU, FU) => {
```

#### 47. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L20229` → after: `L1065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R1065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L1065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/136.js#L1065) · [Before (L20229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/136.js#L20229)

```diff
-       d: () => ZU
+       c: () => dU
```

#### 48. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L20231-L20309` → after: `L1067-L1072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R1067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L1067-L1072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/136.js#L1067-L1072) · [Before (L20231-L20309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/136.js#L20231-L20309)

```diff
-     const qU = Math.PI,
-       RU = 2 * qU,
-       DU = 1e-6,
-       VU = RU - DU;
- 
-     function kU(UU) {
-       this._ += UU[0];
-       for (let oU = 1, yU = UU.length; oU < yU; ++oU) this._ += arguments[oU] + UU[oU]
-     }
-     class MU {
-       constructor(UU) {
-         this._x0 = this._y0 = this._x1 = this._y1 = null, this._ = "", this._append = null == UU ? kU : function(UU) {
-           let oU = Math.floor(UU);
-           if (!(oU >= 0)) throw new Error(`invalid digits: ${UU}`);
-           if (oU > 15) return kU;
-           const yU = 10 ** oU;
- ... (63 more removed lines; see GitHub link above)
+     var tU = FU(1331),
+       aU = FU.n(tU),
+       gU = FU(8242),
+       pU = FU(1424),
+       nU = FU(8237),
+       NU = FU(1548);
```

#### 49. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L20312-L20322` → after: `L1075-L1107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R1075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L1075-L1107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/136.js#L1075-L1107) · [Before (L20312-L20322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/136.js#L20312-L20322)

```diff
-       let oU = 3;
-       return UU.digits = function(yU) {
-         if (!arguments.length) return oU;
-         if (null == yU) oU = null;
-         else {
-           const UU = Math.floor(yU);
-           if (!(UU >= 0)) throw new RangeError(`invalid digits: ${yU}`);
-           oU = UU
-         }
-         return UU
-       }, () => new MU(oU)
+       let {
+         selected: uU,
+         onSelect: FU,
+         imageUrl: tU
+       } = UU;
+       const {
+         t: dU
+       } = (0, pU.C)();
+       return (0, NU.jsx)("div", {
+         className: "ShaderPackViewPicker",
+         children: gU.F.map((UU => {
+           const gU = tU(UU);
+           return (0, NU.jsxs)("button", {
+             type: "button",
+             "aria-pressed": UU === uU,
+             className: aU()("ShaderPackViewOption", {
+ ... (17 more added lines; see GitHub link above)
```

#### 50. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L20326` → after: `L1110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R1110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L1110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/136.js#L1110) · [Before (L20326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/136.js#L20326)

```diff
-   7433: (UU, oU, yU) => {
+   6641: (UU, uU, FU) => {
```

#### 51. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L20328` → after: `L1112-L1113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R1112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L1112-L1113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/136.js#L1112-L1113) · [Before (L20328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/136.js#L20328)

```diff
-       b: () => DU
+       d: () => gU,
+       f: () => pU
```

#### 52. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L20330-L20338` → after: `L1115-L1138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R1115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L1115-L1138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/136.js#L1115-L1138) · [Before (L20330-L20338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/136.js#L20330-L20338)

```diff
-     var qU = !0,
-       RU = "Invariant failed";
- 
-     function DU(UU, oU) {
-       if (!UU) {
-         if (qU) throw new Error(RU);
-         var yU = "function" === typeof oU ? oU() : oU,
-           DU = yU ? "".concat(RU, ": ").concat(yU) : RU;
-         throw new Error(DU)
+     var tU = FU(55);
+     const aU = new WeakMap,
+       gU = UU => {
+         var uU;
+         const FU = UU.closest("[data-pad-slider]");
+         return FU && null !== (uU = aU.get(FU)) && void 0 !== uU ? uU : null
+       },
+       pU = (UU, uU) => {
+         const FU = (0, tU.useRef)(uU);
+         FU.current = uU, (0, tU.useEffect)((() => {
+           if (UU.current) return ((UU, uU) => (aU.set(UU, uU), () => {
+             aU.get(UU) === uU && aU.delete(UU)
+           }))(UU.current, {
+             adjust: UU => {
+               FU.current.adjust(UU)
+             },
+ ... (8 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/137.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/137.js` (26 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a)

#### 1. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L5-L316` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/137.js#L4-L7) · [Before (L5-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/137.js#L5-L316)

```diff
-   7908: (UU, oU, yU) => {
-     yU.r(oU), yU.d(oU, {
-       Graph: () => LU,
-       debug: () => Hy,
-       default: () => xy,
-       graphlib: () => DU,
-       layout: () => my,
-       util: () => by,
-       version: () => Do
-     });
-     var qU = Object.defineProperty,
-       RU = (UU, oU, yU) => ((UU, oU, yU) => oU in UU ? qU(UU, oU, {
-         enumerable: !0,
-         configurable: !0,
-         writable: !0,
-         value: yU
- ... (296 more removed lines; see GitHub link above)
+   6655: (UU, uU, FU) => {
+     FU.d(uU, {
+       e: () => AU,
+       g: () => dU
```

#### 2. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L318-L335` → after: `L9-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L9-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/137.js#L9-L14) · [Before (L318-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/137.js#L318-L335)

```diff
-     var wU = {};
-     kU(wU, {
-       CycleException: () => QU,
-       bellmanFord: () => FU,
-       components: () => eU,
-       dijkstra: () => rU,
-       dijkstraAll: () => aU,
-       findCycles: () => JU,
-       floydWarshall: () => YU,
-       isAcyclic: () => HU,
-       postorder: () => zU,
-       preorder: () => vU,
-       prim: () => tU,
-       shortestPaths: () => gU,
-       tarjan: () => OU,
-       topsort: () => AU
- ... (2 more removed lines; see GitHub link above)
+     var tU = FU(55),
+       aU = FU(1796),
+       gU = FU(1424),
+       pU = FU(101),
+       nU = FU(5112),
+       NU = FU(1548);
```

#### 3. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L337-L378` → after: `L16-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L16-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/137.js#L16-L17) · [Before (L337-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/137.js#L337-L378)

```diff
-     function FU(UU, oU, yU, qU) {
-       return function(UU, oU, yU, qU) {
-         let RU, DU = {},
-           VU = 0,
-           kU = UU.nodes(),
-           MU = function(UU) {
-             let oU = DU[UU.v],
-               qU = DU[UU.w];
-             if (!oU || !qU) return;
-             let VU = yU(UU);
-             oU.distance + VU < qU.distance && (DU[UU.w] = {
-               distance: oU.distance + VU,
-               predecessor: UU.v
-             }, RU = !0)
-           },
-           ZU = function() {
- ... (26 more removed lines; see GitHub link above)
+     function dU() {
+       return !(0, pU.isMobile)()
```

#### 4. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L382-L423` → after: `L21-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L21-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/137.js#L21-L39) · [Before (L382-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/137.js#L382-L423)

```diff
-       let oU, yU = {},
-         qU = [];
- 
-       function RU(qU) {
-         var DU, VU;
-         qU in yU || (yU[qU] = !0, oU.push(qU), null == (DU = UU.successors(qU)) || DU.forEach(RU), null == (VU = UU.predecessors(qU)) || VU.forEach(RU))
-       }
-       return UU.nodes().forEach((function(UU) {
-         oU = [], RU(UU), oU.length && qU.push(oU)
-       })), qU
-     }
-     var lU = class {
-         constructor() {
-           this._arr = [], this._keyIndices = {}
-         }
-         size() {
- ... (26 more removed lines; see GitHub link above)
+       let {
+         disabled: uU,
+         openFolderPicker: FU,
+         onFiles: pU
+       } = UU;
+       const {
+         t: AU
+       } = (0, gU.C)(), oU = (0, tU.useRef)(null);
+       return (0, NU.jsxs)("div", {
+         className: "PackPickButtons",
+         "data-pad-mouse-only": !0,
+         children: [(0, NU.jsx)("input", {
+           ref: oU,
+           type: "file",
+           accept: ".zip,application/zip",
+           hidden: !0,
+ ... (3 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L425-L585` → after: `L41-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L41-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/137.js#L41-L51) · [Before (L425-L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/137.js#L425-L585)

```diff
-           return !1
-         }
-         removeMin() {
-           if (0 === this.size()) throw new Error("Queue underflow");
-           this._swap(0, this._arr.length - 1);
-           let UU = this._arr.pop();
-           return delete this._keyIndices[UU.key], this._heapify(0), UU.key
-         }
-         decrease(UU, oU) {
-           let yU = this._keyIndices[UU];
-           if (void 0 === yU) throw new Error(`Key not found: ${UU}`);
-           let qU = this._arr[yU].priority;
-           if (oU > qU) throw new Error(`New priority is greater than current priority. Key: ${UU} Old: ${qU} New: ${oU}`);
-           this._arr[yU].priority = oU, this._decrease(yU)
-         }
-         _heapify(UU) {
- ... (145 more removed lines; see GitHub link above)
+         }), dU() && (0, NU.jsx)(aU.f, {
+           disabled: uU,
+           onClick: FU,
+           children: AU("general:chooseFolder")
+         }), (0, NU.jsx)(aU.f, {
+           disabled: uU,
+           onClick: () => {
+             (0, nU.d)(oU.current)
+           },
+           children: AU("general:chooseZip")
+         })]
```

#### 6. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L588-L591` → after: `L54-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L54-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/137.js#L54-L67) · [Before (L588-L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/137.js#L588-L591)

```diff
-     var QU = class extends Error {
-       constructor(UU) {
-         super(UU), this.name = "CycleException"
-       }
+   },
+   8276: (UU, uU, FU) => {
+     FU.d(uU, {
+       b: () => pU
+     });
+     var tU = FU(6653),
+       aU = FU(1548);
+     const gU = {
+       strict: "shaderPack:variantStrict",
+       nonStrict: "shaderPack:variantNonStrict",
+       terrain: "shaderPack:variantTerrain",
+       liquid: "shaderPack:variantLiquid",
+       model: "shaderPack:variantModel",
+       sky: "shaderPack:variantSky"
```

#### 7. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L595-L704` → after: `L71-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L71-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/137.js#L71-L100) · [Before (L595-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/137.js#L595-L704)

```diff
-       let oU = {},
-         yU = {},
-         qU = [];
-       if (UU.sinks().forEach((function RU(DU) {
-           var VU;
-           if (DU in yU) throw new QU;
-           DU in oU || (yU[DU] = !0, oU[DU] = !0, null == (VU = UU.predecessors(DU)) || VU.forEach(RU), delete yU[DU], qU.push(DU))
-         })), Object.keys(oU).length !== UU.nodeCount()) throw new QU;
-       return qU
-     }
- 
-     function HU(UU) {
-       try {
-         AU(UU)
-       } catch (oU) {
-         if (oU instanceof QU) return !1;
- ... (94 more removed lines; see GitHub link above)
+       let {
+         diagnostics: uU,
+         more: FU = 0,
+         t: pU
+       } = UU;
+       return (0, aU.jsxs)("ul", {
+         className: "ShaderPackDiagnostics",
+         children: [uU.map(((UU, uU) => {
+           const FU = (0, tU.h)(UU),
+             nU = function(UU, uU) {
+               const FU = (0, tU.e)(null !== UU && void 0 !== UU ? UU : []);
+               if (0 === FU.length) return null;
+               return FU.map((UU => UU.map((UU => uU(gU[UU]))).join(", "))).join("; ")
+             }(UU.variants, pU);
+           return (0, aU.jsxs)("li", {
+             children: [FU && (0, aU.jsx)("span", {
+ ... (14 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L707-L844` → after: `L103-L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L103-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/137.js#L103-L120) · [Before (L707-L844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/137.js#L707-L844)

```diff
-     var LU = MU;
- 
-     function IU(UU, oU, yU, qU) {
-       let RU = qU;
-       for (; UU.hasNode(RU);) RU = fU(qU);
-       return yU.dummy = oU, UU.setNode(RU, yU), RU
-     }
- 
-     function BU(UU) {
-       let oU = new LU({
-         multigraph: UU.isMultigraph()
-       }).setGraph(UU.graph());
-       return UU.nodes().forEach((yU => {
-         UU.children(yU).length || oU.setNode(yU, UU.node(yU))
-       })), UU.edges().forEach((yU => {
-         oU.setEdge(yU, UU.edge(yU))
- ... (122 more removed lines; see GitHub link above)
+   },
+   8278: (UU, uU, FU) => {
+     FU.d(uU, {
+       d: () => LU,
+       f: () => eU
+     });
+     var tU = FU(55),
+       aU = FU(1331),
+       gU = FU.n(aU),
+       pU = FU(6583),
+       nU = FU(1811),
+       NU = FU(1712),
+       dU = FU(1424),
+       AU = FU(8281),
+       oU = FU(5154),
+       WU = FU(6653),
+ ... (2 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L847-L888` → after: `L123-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L123-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/137.js#L123-L146) · [Before (L847-L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/137.js#L847-L888)

```diff
-       UU._prev._next = UU._next, UU._next._prev = UU._prev, delete UU._next, delete UU._prev
-     }
- 
-     function ko(UU, oU) {
-       if ("_next" !== UU && "_prev" !== UU) return oU
-     }
-     var Mo = class {
-         constructor() {
-           RU(this, "_sentinel");
-           let UU = {};
-           UU._next = UU._prev = UU, this._sentinel = UU
-         }
-         dequeue() {
-           let UU = this._sentinel,
-             oU = UU._prev;
-           if (oU !== UU) return Vo(oU), oU
- ... (26 more removed lines; see GitHub link above)
+       let {
+         busy: uU,
+         disabled: FU,
+         onFiles: tU
+       } = UU;
+       const {
+         t: aU
+       } = (0, dU.C)(), {
+         getRootProps: AU,
+         getInputProps: oU,
+         isDragActive: WU,
+         open: LU
+       } = (0, pU.e)({
+         onDrop: tU,
+         noClick: !0,
+         noKeyboard: !0,
+ ... (8 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L1040-L1085` → after: `L149-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L149-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/137.js#L149-L151) · [Before (L1040-L1085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/137.js#L1040-L1085)

```diff
-         yU = UU.nodes();
-       if (0 === yU.length) throw new Error("Graph must have at least one node");
-       let qU, RU, DU = yU[0],
-         VU = UU.nodeCount();
-       for (oU.setNode(DU, {}); Ko(oU, UU) < VU && (qU = Fo(oU, UU), qU);) RU = oU.hasNode(qU.v) ? Co(UU, qU) : -Co(UU, qU), eo(oU, UU, RU);
-       return oU
-     };
- 
-     function Ko(UU, oU) {
-       return UU.nodes().forEach((function yU(qU) {
-         let RU = oU.nodeEdges(qU);
-         RU && RU.forEach((RU => {
-           let DU = RU.v,
-             VU = qU === DU ? RU.w : DU;
-           !UU.hasNode(VU) && !Co(oU, RU) && (UU.setNode(VU, {}), UU.setEdge(qU, VU, {}), yU(VU))
-         }))
- ... (30 more removed lines; see GitHub link above)
+         children: [(0, xU.jsx)("input", {
+           ...oU({
+             webkitdirectory: "true"
```

#### 11. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L1087-L1172` → after: `L153-L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L153-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/137.js#L153-L168) · [Before (L1087-L1172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/137.js#L1087-L1172)

```diff
-         })), oU
-       }(UU), mo(UU);
-       let oU, yU, qU = wo(UU);
-       for (Yo(qU), Jo(qU, UU); oU = Ao(qU);) yU = Ho(qU, UU, oU), bo(qU, UU, oU, yU)
-     }
- 
-     function Jo(UU, oU) {
-       let yU = ro(UU, UU.nodes());
-       yU = yU.slice(0, yU.length - 1), yU.forEach((yU => function(UU, oU, yU) {
-         let qU = UU.node(yU).parent,
-           RU = UU.edge(yU, qU);
-         RU.cutvalue = Go(UU, oU, yU)
-       }(UU, oU, yU)))
-     }
- 
-     function Go(UU, oU, yU) {
- ... (70 more removed lines; see GitHub link above)
+         }), uU && (0, xU.jsx)(nU.d, {}), !uU && (0, xU.jsxs)(xU.Fragment, {
+           children: [(0, xU.jsx)("div", {
+             className: "ShaderPackDropZoneIcon",
+             children: (0, xU.jsx)(NU.c, {
+               name: "up-from-bracket"
+             })
+           }), (0, xU.jsx)("div", {
+             className: "ShaderPackDropZoneInstructions",
+             children: aU((0, KU.g)() ? "shaderPack:dropHere" : "shaderPack:chooseZipInstructions")
+           }), (0, xU.jsx)(KU.e, {
+             disabled: FU,
+             openFolderPicker: LU,
+             onFiles: tU
+           })]
+         })]
+       })
```

#### 12. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L1196-L1207` → after: `L172-L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L172-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/137.js#L172-L187) · [Before (L1196-L1207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/137.js#L1196-L1207)

```diff
-       ao(UU)
-     }
-     var to = function(UU) {
-       let oU = function(UU) {
-           let oU = {},
-             yU = 0;
- 
-           function qU(RU) {
-             let DU = yU;
-             UU.children(RU).forEach(qU), oU[RU] = {
-               low: DU,
-               lim: yU++
+       const {
+         t: uU
+       } = (0, dU.C)(), [FU, aU] = (0, tU.useState)(!1), [gU, pU] = (0, tU.useState)(null), nU = (0, tU.useRef)(!1);
+       return {
+         loading: FU,
+         error: gU,
+         setError: pU,
+         onFiles: async function(FU) {
+           if (!nU.current) {
+             nU.current = !0, aU(!0), pU(null);
+             try {
+               await UU(await (0, AU.e)(FU))
+             } catch (tU) {
+               tU instanceof oU.d ? pU((0, WU.j)(uU, tU.translationKey, tU.params)) : (console.error("Failed to load the shader pack", tU), pU(uU("shaderPack:unexpectedError")))
+             } finally {
+               nU.current = !1, aU(!1)
```

#### 13. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L1252-L1350` → after: `L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/137.js#L191) · [Before (L1252-L1350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/137.js#L1252-L1350)

```diff
-       }))
-     };
- 
-     function go(UU) {
-       let oU = IU(UU, "root", {}, "_root"),
-         yU = function(UU) {
-           let oU = {};
- 
-           function yU(qU, RU) {
-             let DU = UU.children(qU);
-             DU && DU.length && DU.forEach((UU => yU(UU, RU + 1))), oU[qU] = RU
-           }
-           return UU.children(qo).forEach((UU => yU(UU, 1))), oU
-         }(UU),
-         qU = Object.values(yU),
-         RU = XU(Math.max, qU) - 1,
- ... (83 more removed lines; see GitHub link above)
+       }
```

#### 14. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L1353-L1354` → after: `L203-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L203-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/137.js#L203-L207) · [Before (L1353-L1354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/137.js#L1353-L1354)

```diff
-     function So(UU) {
-       UU.nodes().forEach((oU => uo(UU.node(oU)))), UU.edges().forEach((oU => uo(UU.edge(oU))))
+     function gU(UU, uU) {
+       let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+       const tU = {};
+       for (const aU in FU) tU[aU] = `\0${aU}\0`;
+       return UU(uU, tU).replace(/\0(\w+)\0/g, ((UU, uU) => FU[uU]))
```

#### 15. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L1358-L1359` → after: `L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/137.js#L211) · [Before (L1358-L1359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/137.js#L1358-L1359)

```diff
-       let oU = UU.width;
-       UU.width = UU.height, UU.height = oU
+       return null === UU.file ? null : UU.line > 0 ? `${UU.file}:${UU.line}` : UU.file
```

#### 16. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L1363` → after: `L215-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L215-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/137.js#L215-L218) · [Before (L1363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/137.js#L1363)

```diff
-       UU.y = -UU.y
+       const uU = new Map(UU.map((UU => [NU(UU).join("."), UU])));
+       if (0 === uU.size) return [];
+       const FU = AU([...uU.values()]);
+       return 0 === FU[0].length ? [] : FU
```

#### 17. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L1367-L1368` → after: `L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/137.js#L222) · [Before (L1367-L1368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/137.js#L1367-L1368)

```diff
-       let oU = UU.x;
-       UU.x = UU.y, UU.y = oU
+       return aU.map((uU => uU(UU)))
```

#### 18. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L1372-L1501` → after: `L227-L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L227-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/137.js#L227-L235) · [Before (L1372-L1501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/137.js#L1372-L1501)

```diff
-       let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
-         yU = {},
-         qU = UU.nodes().filter((oU => !UU.children(oU).length)),
-         RU = qU.map((oU => UU.node(oU).rank)),
-         DU = Uo(XU(Math.max, RU) + 1).map((() => []));
-       return qU.sort(((oU, yU) => UU.node(oU).rank - UU.node(yU).rank)).forEach((function qU(RU) {
-         if (yU[RU]) return;
-         yU[RU] = !0;
-         let VU = UU.node(RU);
-         DU[VU.rank].push(RU);
-         let kU = UU.successors(RU);
-         kU && [...kU].sort(((yU, qU) => function(yU, qU) {
-           let RU = UU.node(yU),
-             DU = UU.node(qU);
-           return Ro(oU, RU, DU)
-         }(yU, qU))).forEach(qU)
- ... (114 more removed lines; see GitHub link above)
+       const uU = aU.map((uU => new Set(UU.map(uU)))),
+         FU = uU.reduce(((UU, uU) => UU * uU.size), 1),
+         tU = uU.every(((UU, uU) => 1 === UU.size || UU.size === dU[uU]));
+       if (FU === UU.length && tU) return [aU.filter(((UU, FU) => 1 === uU[FU].size)).map((uU => uU(UU[0])))];
+       let gU = null;
+       for (let pU = 0; pU < aU.length; pU++) {
+         if (1 === uU[pU].size) continue;
+         const FU = oU(UU, aU[pU]).flatMap(AU);
+         (null === gU || FU.length < gU.length) && (gU = FU)
```

#### 19. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L1703-L1806` → after: `L241-L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L241-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/137.js#L241-L242) · [Before (L1703-L1806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/137.js#L1703-L1806)

```diff
-       Object.values(oU).forEach((oU => oU.forEach(((oU, yU) => UU.node(oU).order = yU))))
-     }
- 
-     function My(UU, oU, yU) {
-       if (oU > yU) {
-         let UU = oU;
-         oU = yU, yU = UU
-       }
-       let qU = UU[oU];
-       qU || (UU[oU] = qU = {}), qU[yU] = !0
-     }
- 
-     function Zy(UU, oU, yU) {
-       if (oU > yU) {
-         let UU = oU;
-         oU = yU, yU = UU
- ... (88 more removed lines; see GitHub link above)
+       const FU = new Map;
+       for (const aU of UU) {
```

#### 20. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L1808-L2014` → after: `L244-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L244-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/137.js#L244-L245) · [Before (L1808-L2014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/137.js#L1808-L2014)

```diff
-         let qU = yU[UU];
-         void 0 !== qU && (DU[UU] = null != (oU = DU[qU]) ? oU : 0)
-       })), DU
-     }
- 
-     function Ty(UU, oU) {
-       let yU, qU = SU(UU),
-         RU = Object.assign(function(UU, oU) {
-           let yU = {};
-           return oU.length && oU.reduce((function(oU, qU) {
-             let RU = 0,
-               DU = 0,
-               VU = oU.length,
-               kU = qU[qU.length - 1];
-             return qU.forEach(((oU, MU) => {
-               let ZU = function(UU, oU) {
- ... (191 more removed lines; see GitHub link above)
+         const UU = uU(aU);
+         FU.set(UU, [...null !== (tU = FU.get(UU)) && void 0 !== tU ? tU : [], aU])
```

#### 21. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L2018-L2227` → after: `L271-L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L271-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/137.js#L271-L299) · [Before (L2018-L2227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/137.js#L2018-L2227)

```diff
-     function wy(UU, oU, yU) {
-       var qU;
-       let RU = UU.nodes().filter((oU => UU.children(oU).length)),
-         DU = {};
-       RU.forEach((qU => {
-         let RU = UU.node(qU);
-         if (RU && RU.rankdir) {
-           let VU = new LU({
-             multigraph: !0,
-             compound: !0
-           });
-           VU.setGraph({
-             rankdir: RU.rankdir
-           });
-           let kU = UU.children(qU);
-           kU.forEach((oU => {
- ... (194 more removed lines; see GitHub link above)
+     function CU(UU) {
+       var uU, FU, oU;
+       let {
+         existing: CU,
+         onPublished: iU
+       } = UU;
+       const {
+         t: GU
+       } = (0, xU.C)(), {
+         userContext: PU,
+         isUserContextUpdating: hU
+       } = (0, AU.b)(), [EU, yU] = (0, tU.useState)(null), [cU, zU] = (0, tU.useState)(0), [JU, SU] = (0, tU.useState)(null !== (uU = null === CU || void 0 === CU ? void 0 : CU.name) && void 0 !== uU ? uU : ""), ZU = (0, tU.useRef)(JU), jU = (0, tU.useRef)(""), QU = UU => {
+         ZU.current = UU, SU(UU)
+       }, [rU, IU] = (0, tU.useState)(null !== (FU = null === CU || void 0 === CU ? void 0 : CU.description) && void 0 !== FU ? FU : ""), kU = (0, tU.useRef)(rU), BU = (0, tU.useRef)(""), MU = UU => {
+         kU.current = UU, IU(UU)
+       }, [XU, RU] = (0, tU.useState)(!1), {
+ ... (13 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L2229-L2239` → after: `L301-L319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L301-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/137.js#L301-L319) · [Before (L2229-L2239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/137.js#L2229-L2239)

```diff
-           let RU = UU.edge(yU);
-           RU.minlen *= 2, "c" !== (null != (qU = RU.labelpos) ? qU : "r").toLowerCase() && ("TB" === oU.rankdir || "BT" === oU.rankdir ? RU.width += RU.labeloffset : RU.height += RU.labeloffset)
-         }))
-       }(UU))), oU("    removeSelfEdges", (() => function(UU) {
-         UU.edges().forEach((oU => {
-           if (oU.v === oU.w) {
-             let yU = UU.node(oU.v);
-             yU.selfEdges || (yU.selfEdges = []), yU.selfEdges.push({
-               e: oU,
-               label: UU.edge(oU)
-             }), UU.removeEdge(oU)
+           if ("" !== ZU.current.trim() && ZU.current !== jU.current || (jU.current = (0, aU.S)(UU.manifest.name.trim(), aU.D), QU(jU.current)), "" === kU.current.trim() || kU.current === BU.current) BU.current = (0, aU.S)((null !== (tU = UU.manifest.description) && void 0 !== tU  … [truncated]
+           zU((UU => UU + 1))
+         }
+       })), HU = !hU && !PU.isLoggedIn() && !gU.b.offlineMode, mU = JU.trim(), wU = mU.length < aU.E, YU = null !== EU && !1 !== (null === (oU = EU.validation) || void 0 === oU ? void 0 : oU.ok) && !fU && !wU && !HU && !hU;
+       return (0, qU.jsxs)("div", {
+         className: "ShaderPackPublishForm",
+         children: [(0, qU.jsx)("p", {
+           className: "ShaderPackPublishIntro",
+           children: CU ? GU("shaderPackListing:uploadIntro", {
+             minutes: String(aU.J / 6e4)
+           }) : GU("shaderPackListing:publishIntro")
+         }), (0, qU.jsx)(sU, {}), HU && (0, qU.jsx)("div", {
+           className: "ShaderPackPublishNote Warning",
+           children: GU("shaderPackListing:publishNeedsLogin")
+         }), (0, qU.jsx)(WU.d, {
+           busy: fU,
+ ... (3 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L2241-L2249` → after: `L321-L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L321-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/137.js#L321-L387) · [Before (L2241-L2249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/137.js#L2241-L2249)

```diff
-         }))
-       }(UU))), oU("    acyclic", (() => Po(UU, kU))), oU("    nestingGraph.run", (() => go(UU))), oU("    rank", (() => No(BU(UU)))), oU("    injectEdgeLabelProxies", (() => function(UU) {
-         UU.edges().forEach((oU => {
-           let yU = UU.edge(oU);
-           if (yU.width && yU.height) {
-             let yU = UU.node(oU.v),
-               qU = {
-                 rank: (UU.node(oU.w).rank - yU.rank) / 2 + yU.rank,
-                 e: oU
+         }), EU && (0, qU.jsxs)("div", {
+           className: "ShaderPackPublishSummary",
+           children: [(0, qU.jsx)("div", {
+             className: "ShaderPackPublishPackName",
+             children: EU.pack.manifest.name
+           }), (0, qU.jsxs)("div", {
+             className: "ShaderPackPublishPackSize",
+             children: [GU("shaderPackListing:sizeValue", {
+               kilobytes: String((0, bU.bb)(EU.sourceBytes))
+             }), " \xb7", " ", GU("shaderPackListing:filesValue", {
+               files: String(EU.pack.files.length)
+             })]
+           }), (0, qU.jsx)(vU, {
+             picked: EU
+           })]
+         }), !CU && (0, qU.jsxs)(qU.Fragment, {
+ ... (51 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L2251-L2553` → after: `L389-L408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L389-L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/137.js#L389-L408) · [Before (L2251-L2553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/137.js#L2251-L2553)

```diff
-             IU(UU, "edge-proxy", qU, "_ep")
-           }
-         }))
-       }(UU))), oU("    removeEmptyRanks", (() => function(UU) {
-         let oU = UU.nodes().map((oU => UU.node(oU).rank)).filter((UU => void 0 !== UU)),
-           yU = XU(Math.min, oU),
-           qU = [];
-         UU.nodes().forEach((oU => {
-           let RU = UU.node(oU).rank - yU;
-           qU[RU] || (qU[RU] = []), qU[RU].push(oU)
-         }));
-         let RU = 0,
-           DU = UU.graph().nodeRankFactor;
-         Array.from(qU).forEach(((oU, yU) => {
-           void 0 === oU && yU % DU !== 0 ? --RU : void 0 !== oU && RU && oU.forEach((oU => UU.node(oU).rank += RU))
-         }))
- ... (287 more removed lines; see GitHub link above)
+               if ((new TextEncoder).encode(JSON.stringify(tU)).byteLength > 1024 * aU.R) OU(GU("shaderPackListing:publishTooBig", {
+                 kilobytes: String(aU.R)
+               }));
+               else {
+                 RU(!0), OU(null);
+                 try {
+                   iU(await KU.e.publishShaderPack(PU, tU))
+                 } catch (gU) {
+                   console.error("Failed to publish the shader pack", gU), OU((0, bU.D)(gU, GU, "shaderPackListing:publishFailed"))
+                 } finally {
+                   RU(!1)
+                 }
+               }
+             }()
+           },
+           children: [(0, qU.jsx)(nU.c, {
+ ... (4 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L2557-L2561` → after: `L412-L451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L412-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/137.js#L412-L451) · [Before (L2557-L2561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/137.js#L2557-L2561)

```diff
-       let oU = {};
-       return UU && Object.entries(UU).forEach((UU => {
-         let [yU, qU] = UU;
-         "string" == typeof yU && (yU = yU.toLowerCase()), oU[yU] = qU
-       })), oU
+       let {
+         picked: uU
+       } = UU;
+       const {
+         t: FU
+       } = (0, xU.C)(), {
+         validation: tU
+       } = uU;
+       return null === tU ? (0, qU.jsx)("div", {
+         className: "ShaderPackPublishNote",
+         children: FU("shaderPackListing:publishUnchecked")
+       }) : tU.ok ? (0, qU.jsxs)(qU.Fragment, {
+         children: [(0, qU.jsxs)("div", {
+           className: "ShaderPackPublishNote Ready",
+           children: [(0, qU.jsx)(nU.c, {
+             name: "circle-check"
+ ... (24 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L2563-L2581` → after: `L453-L470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L453-L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/137.js#L453-L470) · [Before (L2563-L2581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/137.js#L2563-L2581)

```diff
- 
-     function Hy(UU) {
-       let oU = SU(UU),
-         yU = new LU({
-           compound: !0,
-           multigraph: !0
-         }).setGraph({});
-       return UU.nodes().forEach((oU => {
-         yU.setNode(oU, {
-           label: oU
-         }), yU.setParent(oU, "layer" + UU.node(oU).rank)
-       })), UU.edges().forEach((UU => yU.setEdge(UU.v, UU.w, {}, UU.name))), oU.forEach(((UU, oU) => {
-         let qU = "layer" + oU;
-         yU.setNode(qU, {
-           rank: "same"
-         }), UU.reduce(((UU, oU) => (yU.setEdge(UU, oU, {
- ... (3 more removed lines; see GitHub link above)
+     const iU = "\0";
+ 
+     function sU() {
+       const {
+         t: UU
+       } = (0, xU.C)(), [uU, FU] = UU("shaderPackListing:bloxdhubHelp", {
+         site: iU
+       }).split(iU);
+       return (0, qU.jsxs)("p", {
+         className: "ShaderPackPublishIntro",
+         children: [uU, (0, qU.jsx)("a", {
+           className: "ShaderPackPublishLink",
+           href: aU.k,
+           target: "_blank",
+           rel: "noopener noreferrer",
+           children: aU.e
+ ... (2 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/138.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/138.js` (258 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4)

#### 1. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L4-L6` → after: `L5-L443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L5-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L5-L443) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L4-L6)

```diff
-   39584: (UU, oU, yU) => {
-     function qU(UU, oU, yU, qU) {
-       return !(yU && !UU.aimable) && (!oU || UU.gun && "head" !== qU)
+   7883: function(UU, uU, FU) {
+     var tU;
+     ! function() {
+       var aU, gU = 1e9,
+         pU = {
+           precision: 20,
+           rounding: 4,
+           toExpNeg: -7,
+           toExpPos: 21,
+           LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
+         },
+         nU = !0,
+         NU = "[DecimalError] ",
+         dU = NU + "Invalid argument: ",
+         AU = NU + "Exponent out of range: ",
+         oU = Math.floor,
+ ... (423 more added lines; see GitHub link above)
```
