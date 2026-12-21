# Changed — Bundle Modifications Report (Part 010 / 077)

- **Updated at**: `2026-12-22T00:54 JST`
- **Part**: `10 / 77` (**290** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 009](part-009.md) · [Part 011 →](part-011.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/195.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/195.js` (61 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359)

#### 34. `bundles/preprod.bloxd.io/chunks/js/195.js` (Changed code · before: `L740-L751` → after: `L397-L409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359R397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359) · [After (L397-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/195.js#L397-L409) · [Before (L740-L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/195.js#L740-L751)

```diff
-     var fe = Ne(10286),
-       Ie = Ne(1024),
-       ie = Ne(1089),
-       Oe = Ne(5822);
-     const ce = {
-       compiler: "shaderPack:compilerUnavailable",
-       download: "shaderPackListing:useDownloadFailed",
-       apiVersion: "shaderPackListing:useOtherApiVersion",
-       invalid: "shaderPackListing:useInvalid",
-       errors: "shaderPackListing:useFailsHere",
-       save: "shaderPack:saveFailed"
-     };
+   },
+   41582: (EE, mE, XE) => {
+     XE.d(mE, {
+       d: () => cE,
+       h: () => DE,
+       k: () => IE,
+       l: () => qE,
+       n: () => lE,
+       r: () => UE
+     });
+     var uE = XE(41542),
+       OE = XE(4444),
+       pE = XE(4435);
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/195.js` (Changed code · before: `L754-L797` → after: `L412-L435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359R412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359) · [After (L412-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/195.js#L412-L435) · [Before (L754-L797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/195.js#L754-L797)

```diff
-       const {
-         userContext: Pe
-       } = (0, Xe.d)(), [qe, ye] = (0, Me.useState)(null), [Ye, te] = (0, Me.useState)(!1), [le, se] = (0, Me.useState)(!1), [Qe, xe] = (0, Me.useState)(null), Re = null === ee || void 0 === ee ? void 0 : ee.packId, Le = null === ee || void 0 === ee ? void 0 : ee.sourceHash;
-       return (0, Me.useEffect)((() => {
-         if (te(!1), xe(null), void 0 === Re) return;
-         let ee = !1;
-         return Promise.all([(0, Ve.hasUsableWebGpuAdapter)(), (0, Oe.f)()]).then((Pe => {
-           let [Ne, Me] = Pe;
-           var qe;
-           ee || (ye(Ne), te((null === Me || void 0 === Me || null === (qe = Me.listing) || void 0 === qe ? void 0 : qe.packId) === Re && Me.listing.sourceHash === Le))
-         })).catch((Pe => {
-           console.error("Failed to check whether this shader pack can be used", Pe), ee || ye(!1)
-         })), () => {
-           ee = !0
-         }
-       }), [Re, Le]), {
- ... (28 more removed lines; see GitHub link above)
+       return EE.achRecent.length > 0 || EE.achSets.some((EE => EE.achUnlocked > 0))
+     }
+ 
+     function UE(EE, mE) {
+       var XE;
+       return mE || (null !== (XE = EE.achXp) && void 0 !== XE ? XE : 0) > 0 || lE(EE)
+     }
+ 
+     function DE(EE, mE) {
+       let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : uE.h;
+       const lE = [],
+         UE = [];
+       let DE = 0;
+       for (const uE of EE) {
+         const EE = XE.getDefinition(uE);
+         EE && XE.givesClaimAt(uE, mE) && (XE.isClaimableIn(uE, []) ? (lE.push(uE), DE += (0, OE.$)(EE)) : UE.push((0, pE.f)(uE).scope))
+ ... (8 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/195.js` (Changed code · before: `L802-L833` → after: `L440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359R440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359) · [After (L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/195.js#L440) · [Before (L802-L833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/195.js#L802-L833)

```diff
-       let {
-         packUse: Pe
-       } = ee;
-       const {
-         t: Ne
-       } = (0, Fe.D)(), {
-         webGpuUsable: Me,
-         inUse: qe,
-         busy: ye,
-         errorKey: Ye,
-         use: te
-       } = Pe, le = (0, ie.e)(), se = qe && !le;
-       return (0, ke.jsxs)("div", {
-         className: "ShaderPackUse",
-         children: [(0, ke.jsxs)(xe.m, {
-           disabled: !0 !== Me || qe || le,
- ... (16 more removed lines; see GitHub link above)
+       return EE.achSets.filter((EE => EE.achScope !== OE.bb && EE.achUnlocked > 0)).sort(((EE, mE) => mE.achUnlocked - EE.achUnlocked || mE.achUnlocked / mE.achTotal - EE.achUnlocked / EE.achTotal))
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/195.js` (Changed code · before: `L836-L909` → after: `L444-L445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359R444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359) · [After (L444-L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/195.js#L444-L445) · [Before (L836-L909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/195.js#L836-L909)

```diff
-     function eP() {
-       var ee;
-       const {
-         t: Pe
-       } = (0, Fe.D)(), Ne = (0, Qe.useNavigatePreserveSearch)(), {
-         packId: ye
-       } = (0, qe.C)(), {
-         userContext: Ye,
-         isUserContextUpdating: te
-       } = (0, Xe.d)(), [Le, he] = (0, Me.useState)(null), [ue, Ve] = (0, Me.useState)(null), [Se, Ze] = (0, Me.useState)(0), je = (0, Me.useRef)(0);
- 
-       function Ke() {
-         var ee;
-         null !== (ee = (0, Qe.getPreviousLocation)()) && void 0 !== ee && ee.startsWith(We.Z) ? Ne(-1) : Ne(We.Z)
-       }(0, He.c)(Ke), (0, we.b)(), (0, Me.useEffect)((() => {
-         if (te || void 0 === ye) return;
- ... (58 more removed lines; see GitHub link above)
+     function IE(EE) {
+       return EE > CE + 1 ? CE : EE
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/195.js` (Changed code · before: `L913-L931` → after: `L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359R449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359) · [After (L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/195.js#L449) · [Before (L913-L931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/195.js#L913-L931)

```diff
-       let {
-         item: Pe,
-         favourites: Ne,
-         packUse: Me
-       } = ee;
-       const qe = Ne.isFavourite(Pe.packId);
-       return (0, ke.jsxs)("div", {
-         className: "ShaderPackInformationActions",
-         children: [Ve.featureFlags.settings.canUseShaderPacks && (0, ke.jsx)(be, {
-           packUse: Me
-         }), (0, ke.jsx)(xe.x, {
-           className: "ShaderPackInformationLike",
-           onClick: () => {
-             Ne.toggle(Pe.packId)
-           },
-           isLiked: !0 === qe,
- ... (3 more removed lines; see GitHub link above)
+       return EE.achRecent.filter((mE => null === mE.achKey || !EE.achShowcase.includes(mE.achKey)))
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/195.js` (Changed code · before: `L936-L939` → after: `L473-L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359R473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359) · [After (L473-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/195.js#L473-L480) · [Before (L936-L939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/195.js#L936-L939)

```diff
-         item: Pe,
-         ownerPreview: Ne,
-         bloxdhubSlug: Me,
-         actions: qe
+         tabs: mE,
+         value: XE,
+         onChange: uE,
+         ariaLabel: PE,
+         reselectable: oE,
+         rowRef: JE,
+         swipeable: TE = !1,
+         dropdown: yE = !1
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/195.js` (Changed code · before: `L941-L976` → after: `L482-L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359R482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359) · [After (L482-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/195.js#L482-L511) · [Before (L941-L976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/195.js#L941-L976)

```diff
-       const {
-         t: te
-       } = (0, Fe.D)(), le = (0, ue.r)(), se = null === Me ? null : (0, ye.f)(Me);
-       return (0, ke.jsxs)("div", {
-         className: "ShaderPackFacts",
-         children: [Pe.description && (0, ke.jsx)("p", {
-           className: "ShaderPackDescription",
-           children: Pe.description
-         }), (0, ke.jsxs)("div", {
-           className: "ShaderPackFeatureList",
-           children: [(null !== Ne || null !== se) && (0, ke.jsx)("div", {
-             className: "ShaderPackAuthor",
-             children: null !== Ne ? (0, ke.jsxs)(ke.Fragment, {
-               children: [(0, ke.jsx)(he.f, {
-                 playerSocialPreview: Ne,
-                 showLocation: !1,
- ... (20 more removed lines; see GitHub link above)
+       const bE = (0, pE.useRef)(null),
+         HE = null !== JE && void 0 !== JE ? JE : bE,
+         {
+           tabs: hE,
+           body: jE,
+           pageTabs: zE
+         } = (0, pE.useContext)(DE.f);
+       (0, qE.f)(jE, TE && null !== hE, (EE => {
+         const OE = mE.findIndex((EE => EE.value === XE)),
+           pE = mE[OE + EE];
+         void 0 !== pE && uE(pE.value)
+       }));
+       const QE = (0, ME.q)(cE.r) || yE || zE,
+         SE = zE && mE.length < 2;
+       if ((0, LE.d)(HE, {
+           attached: null !== hE && !SE
+ ... (14 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/195.js` (Changed code · before: `L978-L1020` → after: `L513-L515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359R513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359) · [After (L513-L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/195.js#L513-L515) · [Before (L978-L1020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/195.js#L978-L1020)

```diff
-           }), We.F.filter((ee => Pe.features.includes(ee))).map((ee => (0, ke.jsx)(Qe.LinkPreserveSearch, {
-             className: "ShaderPackFeature",
-             to: (0, We.P)(ee),
-             children: te(We.Q[ee])
-           }, ee)))]
-         }), qe, (0, ke.jsxs)("dl", {
-           className: "ShaderPackFactList",
-           children: [(0, ke.jsxs)("div", {
-             children: [(0, ke.jsx)("dt", {
-               children: te("shaderPackListing:downloads")
-             }), (0, ke.jsx)("dd", {
-               children: (0, Ye.I)(Pe.downloads)
-             })]
-           }), (0, ke.jsx)(MP, {
-             label: te("shaderPackListing:updated"),
-             time: Pe.listedUpdatedAt,
- ... (27 more removed lines; see GitHub link above)
+           }), (0, AE.jsx)("span", {
+             className: "MenuBarTabLabel",
+             children: EE.label
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/195.js` (Changed code · before: `L1023` → after: `L542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359R542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359) · [After (L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/195.js#L542) · [Before (L1023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/195.js#L1023)

```diff
-       })
+       }), hE)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/195.js` (Changed code · before: `L1028-L1052` → after: `L553-L570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359R553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359) · [After (L553-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/195.js#L553-L570) · [Before (L1028-L1052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/195.js#L1028-L1052)

```diff
-         label: Pe,
-         time: Ne,
-         now: Me
-       } = ee;
-       const {
-         t: qe,
-         selectedLanguage: ye
-       } = (0, Fe.D)(), Ye = new Date(Ne);
-       let le = Ye.toLocaleDateString();
-       if (Me - Ne <= 30 * te.i) {
-         const ee = (0, Fe.s)(ye.code, "shaderPackListing:timeAgo");
-         le = qe("shaderPackListing:timeAgo", {
-           time: (0, te.db)(ee, Ne, Me)
-         })
-       }
-       return (0, ke.jsx)(Le.i, {
- ... (9 more removed lines; see GitHub link above)
+         attached: mE = !0,
+         onWheel: XE
+       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+       const OE = (0, uE.useRef)(XE);
+       OE.current = XE, (0, uE.useEffect)((() => {
+         if (!mE) return;
+         const XE = EE.current;
+ 
+         function uE(EE) {
+           var mE;
+           null === (mE = OE.current) || void 0 === mE || mE.call(OE), Math.abs(EE.deltaY) <= Math.abs(EE.deltaX) || XE.scrollWidth <= XE.clientWidth || (EE.preventDefault(), XE.scrollLeft += EE.deltaY)
+         }
+         return XE.addEventListener("wheel", uE, {
+           passive: !1
+         }), () => {
+           XE.removeEventListener("wheel", uE)
+ ... (2 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/195.js` (Changed code · before: `L1055` → after: `L573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359R573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359) · [After (L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/195.js#L573) · [Before (L1055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/195.js#L1055)

```diff
-   10177: (ee, Pe, Ne) => {
+   38587: (EE, mE, XE) => {
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/195.js` (Changed code · before: `L1057` → after: `L575-L578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359R575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359) · [After (L575-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/195.js#L575-L578) · [Before (L1057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/195.js#L1057)

```diff
-       e: () => te
+       b: () => lE,
+       c: () => UE,
+       f: () => pE,
+       j: () => DE
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/195.js` (Changed code · before: `L1059-L1062` → after: `L580-L592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359R580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359) · [After (L580-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/195.js#L580-L592) · [Before (L1059-L1062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/195.js#L1059-L1062)

```diff
-     var Me = Ne(1373),
-       qe = Ne.n(Me),
-       ye = Ne(1535),
-       Ye = Ne(1411);
+     var uE = XE(86),
+       OE = XE(105);
+     const pE = (0, uE.createContext)({
+         page: null,
+         tabs: null,
+         body: {
+           current: null
+         },
+         pageTabs: !1
+       }),
+       lE = (0, uE.createContext)((() => {
+         console.warn("useMenuBarHidden outside EverythingMenu")
+       }));
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/195.js` (Changed code · before: `L1066-L1067` → after: `L596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359R596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359) · [After (L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/195.js#L596) · [Before (L1066-L1067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/195.js#L1066-L1067)

```diff
-         item: Pe,
-         className: Ne
+         children: mE
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/195.js` (Changed code · before: `L1069-L1077` → after: `L598-L608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359R598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359) · [After (L598-L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/195.js#L598-L608) · [Before (L1069-L1077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/195.js#L1069-L1077)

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
+       const XE = (0, uE.useContext)(pE).page;
+       return null === XE ? null : (0, OE.createPortal)(mE, XE)
+     }
+ 
+     function DE(EE) {
+       const mE = (0, uE.useContext)(lE);
+       (0, uE.useLayoutEffect)((() => {
+         if (EE) return mE((EE => EE + 1)), () => {
+           mE((EE => EE - 1))
+         }
+       }), [EE, mE])
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/195.js` (Changed code · before: `L1080` → after: `L611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359R611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359) · [After (L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/195.js#L611) · [Before (L1080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/195.js#L1080)

```diff
-   10189: (ee, Pe, Ne) => {
+   38596: (EE, mE, XE) => {
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/195.js` (Changed code · before: `L1082` → after: `L613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359R613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359) · [After (L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/195.js#L613) · [Before (L1082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/195.js#L1082)

```diff
-       c: () => se
+       b: () => pE
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/195.js` (Changed code · before: `L1084-L1089` → after: `L615-L616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359R615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359) · [After (L615-L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/195.js#L615-L616) · [Before (L1084-L1089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/195.js#L1084-L1089)

```diff
-     var Me = Ne(1373),
-       qe = Ne.n(Me),
-       ye = Ne(7942),
-       Ye = Ne(1535),
-       te = Ne(7938),
-       le = Ne(1411);
+     var uE = XE(1897),
+       OE = XE(1412);
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/195.js` (Changed code · before: `L1093-L1095` → after: `L620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359R620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359) · [After (L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/195.js#L620) · [Before (L1093-L1095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/195.js#L1093-L1095)

```diff
-         selected: Pe,
-         onSelect: Ne,
-         imageUrl: Me
+         icon: mE
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/195.js` (Changed code · before: `L1097-L1124` → after: `L622-L624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359R622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359) · [After (L622-L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/195.js#L622-L624) · [Before (L1097-L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/195.js#L1097-L1124)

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
- ... (12 more removed lines; see GitHub link above)
+       return "string" === typeof mE ? (0, OE.jsx)(uE.d, {
+         name: mE
+       }) : (0, OE.jsx)(mE, {})
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/195.js` (Changed code · before: `L1127` → after: `L627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359R627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359) · [After (L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/195.js#L627) · [Before (L1127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/195.js#L1127)

```diff
-   10322: (ee, Pe, Ne) => {
+   10185: (EE, mE, XE) => {
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/195.js` (Changed code · before: `L1130` → after: `L630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359R630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359) · [After (L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/195.js#L630) · [Before (L1130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/195.js#L1130)

```diff
-       d: () => xe
+       f: () => IE
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/195.js` (Changed code · before: `L1132` → after: `L632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359R632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359) · [After (L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/195.js#L632) · [Before (L1132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/195.js#L1132)

```diff
-     var Me = Ne(64);
+     var uE = XE(86);
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/195.js` (Changed code · before: `L1141` → after: `L641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359R641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359) · [After (L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/195.js#L641) · [Before (L1141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/195.js#L1141)

```diff
-       Qe = `input, textarea, select, [contenteditable], [${qe}]`;
+       CE = `input, textarea, select, [contenteditable], [${OE}]`;
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/195.js` (Changed code · before: `L1188` → after: `L688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359R688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359) · [After (L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/195.js#L688) · [Before (L1188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/195.js#L1188)

```diff
-   10280: (ee, Pe, Ne) => {
+   12769: (EE, mE, XE) => {
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/195.js` (Changed code · before: `L1190-L1191` → after: `L690-L691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359R690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359) · [After (L690-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/195.js#L690-L691) · [Before (L1190-L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/195.js#L1190-L1191)

```diff
-       b: () => ye,
-       f: () => Ye
+       e: () => UE,
+       i: () => DE
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/195.js` (Changed code · before: `L1193-L1198` → after: `L693-L700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359R693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359) · [After (L693-L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/195.js#L693-L700) · [Before (L1193-L1198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/195.js#L1193-L1198)

```diff
-     var Me = Ne(64);
-     const qe = new WeakMap,
-       ye = ee => {
-         var Pe;
-         const Ne = ee.closest("[data-pad-slider]");
-         return Ne && null !== (Pe = qe.get(Ne)) && void 0 !== Pe ? Pe : null
+     var uE = XE(25),
+       OE = XE(1817),
+       pE = XE(129);
+     const lE = {
+       blockMined: {
+         pattern: [18],
+         priority: 1,
+         minGapMs: 120
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/195.js` (Changed code · before: `L1200-L1216` → after: `L702-L740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359R702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359) · [After (L702-L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/195.js#L702-L740) · [Before (L1200-L1216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/195.js#L1200-L1216)

```diff
-       Ye = (ee, Pe) => {
-         const Ne = (0, Me.useRef)(Pe);
-         Ne.current = Pe, (0, Me.useEffect)((() => {
-           if (ee.current) return ((ee, Pe) => (qe.set(ee, Pe), () => {
-             qe.get(ee) === Pe && qe.delete(ee)
-           }))(ee.current, {
-             adjust: ee => {
-               Ne.current.adjust(ee)
-             },
-             setFraction: ee => {
-               Ne.current.setFraction(ee)
-             },
-             endDrag: () => {
-               Ne.current.endDrag()
-             }
-           })
- ... (1 more removed lines; see GitHub link above)
+       hitLanded: {
+         pattern: [20],
+         priority: 2,
+         minGapMs: 80
+       },
+       damageTaken: {
+         pattern: [45],
+         priority: 3,
+         minGapMs: 250
+       },
+       fishBite: {
+         pattern: null,
+         priority: 3,
+         minGapMs: 0
+       },
+       death: {
+ ... (23 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/196.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/196.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015e)

#### 1. `bundles/preprod.bloxd.io/chunks/js/196.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015eR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015e) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/196.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/196.js#L2)

```diff
- export const ids = [196, 204];
+ export const ids = [196];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/196.js` (Changed code · before: `L4-L12` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015e) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/196.js#L4-L6) · [Before (L4-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/196.js#L4-L12)

```diff
-   10251: (ee, Pe, Ne) => {
-     Ne.r(Pe), Ne.d(Pe, {
-       SHADER_PACK_PRESETS: () => le,
-       isShaderPackPreset: () => se,
-       loadShaderPackPreset: () => xe,
-       shippedPresetOf: () => Qe,
-       toStoredPreset: () => Re,
-       turnOffFailedPreset: () => me,
-       withCurrentPreset: () => Le
+   10192: (EE, mE, XE) => {
+     XE.d(mE, {
+       encodeBinaryMessageWithMetricsCookies: () => OE
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/196.js` (Changed code · before: `L14-L19` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015eR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015e) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/196.js#L8) · [Before (L14-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/196.js#L14-L19)

```diff
-     var Me = Ne(10212),
-       qe = Ne(10258),
-       ye = Ne(5822),
-       Ye = Ne(1244),
-       te = Ne(5773);
-     const le = ["low", "high", "ultra"];
+     var uE = XE(3448);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/196.js` (Changed code · before: `L22-L391` → after: `L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015eR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015e) · [After (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/196.js#L11) · [Before (L22-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/196.js#L22-L391)

```diff
-       return le.includes(ee)
-     }
- 
-     function Qe(ee) {
-       return se(ee.preset) ? ee.preset : void 0
-     }
-     async function xe(ee) {
-       const {
-         PRESET_SOURCES: Pe
-       } = await Ne.e(284).then((() => Ne(38555)));
-       return (0, Me.f)(Pe[ee])
-     }
- 
-     function Re(ee, Pe, Ne) {
-       return {
-         ...(0, qe.toStoredShaderPack)(ee, Pe),
- ... (354 more removed lines; see GitHub link above)
+       return uE.i.toBuffer(EE)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/197.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/197.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee)

#### 1. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/197.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/197.js#L4)

```diff
-   10217: (ee, Pe, Ne) => {
+   10231: (EE, mE, XE) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L6` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/197.js#L6-L8) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/197.js#L6)

```diff
-       loadPageShaderPackCompiler: () => mP
+       BloxdDiscordSDK: () => AE,
+       DiscordLoginCancelledError: () => eE,
+       discordPopupTimeoutMs: () => ME
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L8-L24` → after: `L10-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L10-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/197.js#L10-L26) · [Before (L8-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/197.js#L8-L24)

```diff
-     var Me = {};
-     Ne.r(Me), Ne.d(Me, {
-       rG: () => qe,
-       fn: () => ye,
-       default: () => Ce,
-       IG: () => Ye,
-       iG: () => te,
-       initSync: () => Be,
-       We: () => le,
-       PU: () => se,
-       PB: () => Qe,
-       qB: () => xe,
-       zk: () => Re,
-       YB: () => Le,
-       jU: () => me,
-       lB: () => he
- ... (1 more removed lines; see GitHub link above)
+     var uE = XE(739),
+       OE = XE(449),
+       pE = XE(1448),
+       lE = XE(1473),
+       UE = XE.n(lE),
+       DE = XE(1547),
+       qE = XE(51),
+       CE = XE(756),
+       IE = XE(2543),
+       cE = XE(1850),
+       LE = XE(1549);
+     const ME = 6e5;
+     class eE extends Error {
+       constructor() {
+         super(...arguments), this.name = pE.discordLoginCancelledErrorName
+       }
+ ... (1 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L26-L28` → after: `L28-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L28-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/197.js#L28-L37) · [Before (L26-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/197.js#L26-L28)

```diff
-       static __wrap(ee) {
-         const Pe = Object.create(qe.prototype);
-         return Pe.__wbg_ptr = ee, He.register(Pe, Pe.__wbg_ptr, Pe), Pe
+       constructor() {
+         this.popupWindowPromise = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindow = null, this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.bloxdDiscordRefreshTokenKey = "4PSIDTCPM", this.discordRedirect … [truncated]
+         const EE = new URL(this.discordRedirectUrl).origin;
+         window.addEventListener("message", (mE => {
+           var XE;
+           if (mE.origin !== EE || "oauth_authentication_discord" !== (null === (XE = mE.data) || void 0 === XE ? void 0 : XE.type)) return;
+           if ("string" !== typeof mE.data.code || !mE.data.code) return void this.failPopup(new eE("Discord authentication was cancelled on Discord"));
+           const uE = this.popupWindowPromiseResolve;
+           this.resetPopupState(), null === uE || void 0 === uE || uE(mE.data.code)
+         }))
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L30-L32` → after: `L39-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L39-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/197.js#L39-L40) · [Before (L30-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/197.js#L30-L32)

```diff
-       __destroy_into_raw() {
-         const ee = this.__wbg_ptr;
-         return this.__wbg_ptr = 0, He.unregister(this), ee
+       resetPopupState() {
+         null !== this.popupWindowCheckInterval && window.clearInterval(this.popupWindowCheckInterval), null !== this.popupWindowTimeout && window.clearTimeout(this.popupWindowTimeout), this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.popupWindowPromiseRe … [truncated]
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L34-L36` → after: `L42-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L42-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/197.js#L42-L45) · [Before (L34-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/197.js#L34-L36)

```diff
-       free() {
-         const ee = this.__destroy_into_raw();
-         ge.BxDp(ee, 0)
+       failPopup(EE) {
+         var mE;
+         const XE = this.popupWindowPromiseReject;
+         null === (mE = this.popupWindow) || void 0 === mE || mE.close(), this.resetPopupState(), null === XE || void 0 === XE || XE(EE)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L38-L39` → after: `L47-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L47-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/197.js#L47-L112) · [Before (L38-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/197.js#L38-L39)

```diff
-       get uB() {
-         let ee, Pe;
+       openDiscordOAuthWindow() {
+         const EE = LE.e.discordClientID;
+         return window.open(`https://discord.com/oauth2/authorize?response_type=code&client_id=${EE}&scope=identify%20guilds&redirect_uri=${this.discordRedirectUrl}&integration_type=0`, "oauth_authentication", `popup,width=480,height=720,top=${window.screen.height/2-360},left=${wi … [truncated]
+       }
+       async showDiscordAuthPrompt() {
+         return new Promise(((EE, mE) => {
+           cE.NotificationProvider.showPromptPopup({
+             title: "Discord Login Required",
+             confirmText: "Continue",
+             confirmTooltip: "Open Discord login window",
+             cancelText: "Cancel",
+             cancelTooltip: "Cancel Discord login"
+           }).getResult().then((XE => {
+             !0 === XE ? EE() : mE(new eE("Discord login was cancelled"))
+           })).catch(mE)
+         }))
+ ... (50 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L41-L44` → after: `L114-L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L114-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/197.js#L114-L135) · [Before (L41-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/197.js#L41-L44)

```diff
-           const Ne = ge.DsBV(this.__wbg_ptr);
-           return ee = Ne[0], Pe = Ne[1], Ze(Ne[0], Ne[1])
-         } finally {
-           ge.TbiV(ee, Pe, 1)
+           const uE = await UE()((async () => {
+             try {
+               return await (0, pE.postJsonWithMetricsCookiesAndJsonResponse)(`${DE.clientSideServerUrls.indexUrl}/index/discord/collect-event`, {
+                 refreshToken: mE
+               }, {
+                 retries: 0
+               }, EE.getMetricsCookies())
+             } catch (XE) {
+               if (PE(XE)) throw new(UE().AbortError)(XE);
+               (0, IE.d)(XE)
+             }
+           }), {
+             retries: 3
+           });
+           XE = uE.accessToken, qE.d.setItem(this.bloxdDiscordRefreshTokenKey, uE.refreshToken)
+         } catch (uE) {
+ ... (6 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L47-L182` → after: `L138-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L138-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/197.js#L138-L139) · [Before (L47-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/197.js#L47-L182)

```diff
-       get features() {
-         const ee = ge.ER1i(this.__wbg_ptr);
-         var Pe = de(ee[0], ee[1]);
-         return ge.TbiV(ee[0], 4 * ee[1], 4), Pe
-       }
-       get hooks() {
-         const ee = ge.zAe3(this.__wbg_ptr);
-         var Pe = Ve(ee[0], ee[1]).slice();
-         return ge.TbiV(ee[0], 1 * ee[1], 1), Pe
-       }
-       mapValidationMessage(ee, Pe, Ne, Me, qe) {
-         let ye, Ye;
-         try {
-           const se = ge.hLe1(this.__wbg_ptr, ee, Pe, Ne, Xe(Me), Xe(qe));
-           var te = se[0],
-             le = se[1];
- ... (120 more removed lines; see GitHub link above)
+       signOut() {
+         this.failPopup(new eE("Signed out of Discord during login")), qE.d.removeItem(this.bloxdDiscordRefreshTokenKey)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L187-L766` → after: `L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/197.js#L144) · [Before (L187-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/197.js#L187-L766)

```diff
-       let Pe, Ne;
-       try {
-         const ye = ge.UoAC(ee);
-         var Me = ye[0],
-           qe = ye[1];
-         if (ye[3]) throw Me = 0, qe = 0, Ae(ye[2]);
-         return Pe = Me, Ne = qe, Ze(Me, qe)
-       } finally {
-         ge.TbiV(Pe, Ne, 1)
-       }
-     }
- 
-     function Re() {
-       return ge.vBnY() >>> 0
-     }
- 
- ... (564 more removed lines; see GitHub link above)
+       return EE instanceof uE.d && 435 === EE.httpCode && !(0, IE.c)(EE)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/198.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/198.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/198.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/198.js#L2)

```diff
- export const ids = [198, 288];
+ export const ids = [198];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L4-L10` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/198.js#L4-L7) · [Before (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/198.js#L4-L10)

```diff
-   38589: (ee, Pe, Ne) => {
-     Ne.r(Pe), Ne.d(Pe, {
-       CAPPED_COUNTS_VISIT_CAP: () => ye,
-       reportCappedWasmFailure: () => le,
-       reportUncappedWasmFailure: () => te,
-       reportWasmCrash: () => qe,
-       reportWasmFailure: () => Ye
+   10243: (EE, mE, XE) => {
+     XE.d(mE, {
+       e: () => lE,
+       g: () => UE
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L12-L44` → after: `L9-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/198.js#L9-L11) · [Before (L12-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/198.js#L12-L44)

```diff
-     var Me = Ne(2429);
- 
-     function qe(ee) {
-       (0, Me.reportClientError)("wasm_load", ee.message, ee.code)
-     }
-     const ye = Me.MAX_ERRORS_PER_VISIT - 4;
- 
-     function Ye(ee, Pe, Ne, qe) {
-       (0, Me.reportClientError)(ee, Pe, Ne, !1, Me.MAX_ERRORS_PER_VISIT, {
-         context: qe
-       })
-     }
- 
-     function te(ee, Pe, Ne, qe) {
-       (0, Me.reportClientError)(ee, Pe, Ne, !1, 1 / 0, {
-         context: qe
- ... (17 more removed lines; see GitHub link above)
+     var uE = XE(129);
+     const OE = "AW-16469618203",
+       pE = !(0, uE.isMobileApp)();
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L47-L499` → after: `L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/198.js#L14) · [Before (L47-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/198.js#L47-L499)

```diff
-       return Ye()('(()=>{var ee={d:(Pe,Ne)=>{for(var Me in Ne)ee.o(Ne,Me)&&!ee.o(Pe,Me)&&Object.defineProperty(Pe,Me,{enumerable:!0,get:Ne[Me]})},o:(ee,Pe)=>Object.prototype.hasOwnProperty.call(ee,Pe),r:ee=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(e … [truncated]
-     }
-     var le = Ne(3402),
-       se = Ne(41106),
-       Qe = Ne(10224);
-     let xe = null;
- 
-     function Re() {
-       return xe ??= (async () => (0, se.e)((() => (0, le.v)(new URL(new URL(new Ne.U(Ne(41111)).href, globalThis.location?.href).href), (0, Qe.e)("bloxd_wasm_textures", "optional")))))().catch((ee => {
-         throw function(ee, Pe) {
-           return new Error(`${ee}: ${Pe instanceof Error?`${Pe.name}: ${Pe.message}`:String(Pe)}`, {
-             cause: Pe
-           })
-         }((0, le.A)(ee), ee)
-       })), xe
-     }
- ... (437 more removed lines; see GitHub link above)
+       pE && window.gtag("config", OE)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L503` → after: `L18-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L18-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/198.js#L18-L20) · [Before (L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/198.js#L503)

```diff
-       return null !== qe
+       pE && (window.gtag ? window.gtag("event", "conversion", {
+         send_to: `${OE}/ipUBCJKWoJUZEJvcqa09`
+       }) : console.error("window.gtag not defined"))
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L506-L508` → after: `L23-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L23-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/198.js#L23-L25) · [Before (L506-L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/198.js#L506-L508)

```diff
-   10224: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       e: () => Ye
+   10235: (EE, mE, XE) => {
+     XE.r(mE), XE.d(mE, {
+       BloxdFirebaseSdk: () => LE
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L510` → after: `L27-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L27-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/198.js#L27-L33) · [Before (L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/198.js#L510)

```diff
-     var Me = Ne(3402);
+     var uE = XE(1225),
+       OE = XE(5875),
+       pE = XE(10243),
+       lE = XE(140),
+       UE = XE(129),
+       DE = XE(2322),
+       qE = XE(2830);
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L512-L523` → after: `L35-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L35-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/198.js#L35-L40) · [Before (L512-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/198.js#L512-L523)

```diff
-       bloxd_wasm: () => "c29cda870fbf8c68c4256b5ea72c13b2b67e5c4b2c167cb6036a7d371e065595",
-       bloxd_wasm_client: () => "e316433488805d2c497b619a72c7156abb244aa0cbda935575250f61e6eaa7a0",
-       bloxd_wasm_workers: () => "75ca46cf634e7522200aaee11e0b239c751595852561419e0b5d56ef324ede15",
-       bloxd_wasm_models: () => "582077d26572e56e7d3c9e2508b97855fc7be2d66b4c521816999b25488b41f6",
-       bloxd_wasm_webgpu: () => "57b2d91ff87d1aff48dc696717bdcd8d7b7ccb35eb8152b2dde6821631eb8485",
-       bloxd_wasm_webgl: () => "8fe1c74ae90d84f7e5375da766bd11e224e46319ae201902e24cfd85479b9654",
-       bloxd_wasm_webgl1: () => "912866e0401b143afb6a5802dd7ca9929468b4b5719dc50ee5dfea682124d788",
-       bloxd_wasm_replay: () => "55ea8e13478fe8dc94e9e6b85ec53a948345dbe69be24487aad2d226e2922c34",
-       bloxd_wasm_recorder: () => "cdc35545851eb7158cd0db0608dd14827d974fac57bfd0ad96ea36b6da1285d3",
-       bloxd_wasm_anim: () => "28862d2ce78c0e16fd17d8ffad415700c021be7f74cdf5781334f547f3d9dd28",
-       bloxd_wasm_textures: () => "d457f62bb4b60a6db8d02b7fe0bdfaf67d1383190520ce5b200519f9c93caec7",
-       bloxd_wasm_shader_pack: () => "2a1dce98d16f0b33e67c473e7d2d51459807c035552048d268c09d8e34da63b2"
+       apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
+       authDomain: "bloxd-ee1aa.firebaseapp.com",
+       projectId: "bloxd-ee1aa",
+       storageBucket: "bloxd-ee1aa.appspot.com",
+       messagingSenderId: "758847442742",
+       appId: "1:758847442742:web:7bb74eb261641e30f02d97"
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L525-L535` → after: `L42-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L42-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/198.js#L42-L50) · [Before (L525-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/198.js#L525-L535)

```diff
-     var ye = Ne(7653);
- 
-     function Ye(ee, Pe) {
-       const Ne = Object.prototype.hasOwnProperty.call(qe, ee) ? qe[ee]() : void 0;
-       if (void 0 !== Ne) return {
-         sha256: Ne,
-         onMismatch: () => {
-           (0, ye.n)(ee, Pe)
-         },
-         onReloaded: () => {
-           (0, ye.n)(ee, "reload")
+     var IE = XE(2433),
+       cE = XE(2356);
+     class LE {
+       constructor() {}
+       static async setup() {
+         try {
+           return await LE.setupInternal()
+         } catch (EE) {
+           return console.error("Failed to setup Firebase SDK:", EE), null
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L537-L538` → after: `L52-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L52-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/198.js#L52-L180) · [Before (L537-L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/198.js#L537-L538)

```diff
-       };
-       throw new Me.e(`${ee} has no release digest, so this build refuses it`)
+       }
+       static async setupInternal() {
+         const EE = await Promise.all([XE.e(333), XE.e(332)]).then((() => XE(43486))),
+           mE = await Promise.all([XE.e(333), XE.e(334)]).then((() => XE(43503))),
+           ME = await Promise.all([XE.e(333), XE.e(335)]).then((() => XE(43506))),
+           eE = EE.initializeApp({
+             ...CE,
+             measurementId: OE.bloxdGa4MeasurementId
+           });
+         (0, OE.setUpGtag)(), window.gtag("config", OE.bloxdGa4MeasurementId), (0, OE.markBloxdGa4Configured)(), (0, pE.e)();
+         const AE = mE.getAnalytics(eE),
+           PE = {
+             portal: lE.currentUrl.getSearchParam("portal") || "root",
+             loggedIn: !1
+           };
+         mE.setUserProperties(AE, PE);
+ ... (113 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/199.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/199.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df)

#### 1. `bundles/preprod.bloxd.io/chunks/js/199.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24dfR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/199.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/199.js#L4-L7)

```diff
-   43788: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       c: () => te,
-       f: () => le
+   10250: (EE, mE, XE) => {
+     XE.r(mE), XE.d(mE, {
+       BloxdDiscordActivitySdk: () => HE
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/199.js` (Changed code · before: `L9-L15` → after: `L8-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24dfR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df) · [After (L8-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/199.js#L8-L90) · [Before (L9-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/199.js#L9-L15)

```diff
-     var Me = Ne(41106),
-       qe = Ne(43797),
-       ye = Ne(6e3),
-       Ye = Ne(3152);
- 
-     function te() {
-       (0, Ye.i)() && (0, Me.p)()
+     var uE = XE(10256),
+       OE = XE(449),
+       pE = XE(756),
+       lE = XE(2391),
+       UE = XE(1817),
+       DE = XE(25),
+       qE = XE(1549),
+       CE = XE(148),
+       IE = XE(1530),
+       cE = XE(1580),
+       LE = XE(3089);
+     const ME = {
+         Minigames: "Playing",
+         Puzzle: "Solving",
+         Escape: "Escaping",
+         Parkour: "Parkouring",
+ ... (67 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/199.js` (Changed code · before: `L17-L19` → after: `L92-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24dfR92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df) · [After (L92-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/199.js#L92-L115) · [Before (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/199.js#L17-L19)

```diff
- 
-     function le() {
-       (0, ye.g)() && (0, qe.j)()
+     var PE = XE(298);
+     class oE {
+       constructor(EE, mE, XE) {
+         this.fetchCount = EE, this.subscribeToCount = mE, this.onChange = XE, this.count = null
+       }
+       async start() {
+         this.subscribeToCount((EE => {
+           this.set(EE)
+         })).catch((EE => {
+           console.error("Failed to follow the Discord Activity's participants:", EE)
+         }));
+         try {
+           const EE = await this.fetchCount();
+           null === this.count && (this.count = EE)
+         } catch (EE) {
+           console.error("Failed to get the Discord Activity's participants:", EE)
+ ... (8 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/199.js` (Changed code · before: `L21-L37` → after: `L117-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24dfR117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df) · [After (L117-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/199.js#L117-L157) · [Before (L21-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/199.js#L21-L37)

```diff
-   },
-   43815: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       c: () => se,
-       f: () => Qe
-     });
-     var Me = Ne(43820),
-       qe = Ne(43766),
-       ye = Ne(6891),
-       Ye = Ne(1014),
-       te = Ne(41374),
-       le = Ne(43788);
-     async function se(ee, Pe) {
-       return await Promise.all([(0, ye.f)(void 0, !0), (0, Ye.n)()]), (0, le.c)(), (0, le.f)(), (0, Me.u)(ee, qe.i, {
-         ...Pe,
-         memoryMaximumBytes: (0, te.k)()
- ... (1 more removed lines; see GitHub link above)
+     var JE = XE(2545);
+     class TE {
+       constructor(EE) {
+         this.discordSdk = EE
+       }
+       async getSkus() {
+         const {
+           skus: EE
+         } = await (0, JE.h)("getSkus", this.discordSdk.commands.getSkus()), mE = cE.c.get().getCurrentLanguageCode();
+         return EE.map((EE => {
+           let {
+             id: XE,
+             price: OE
+           } = EE;
+           return {
+             id: XE,
+ ... (25 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/199.js` (Changed code · before: `L39-L325` → after: `L159-L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24dfR159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df) · [After (L159-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/199.js#L159-L236) · [Before (L39-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/199.js#L39-L325)

```diff
-     async function Qe() {
-       return await (0, ye.f)(void 0, !0), (0, Me.A)((0, te.k)())
-     }
-   },
-   43779: (ee, Pe, Ne) => {
-     ee.exports = Ne.p + "static/media/bloxd_wasm_models_bg.2ef6bb0149c6add17a24.wasm"
-   },
-   43772: (ee, Pe, Ne) => {
-     ee.exports = Ne.p + "static/media/bloxd_wasm_workers_bg.25cf80aace9e4102e934.wasm"
-   },
-   43820: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       A: () => Ve,
-       d: () => He,
-       g: () => Fe,
-       j: () => Ke,
- ... (271 more removed lines; see GitHub link above)
+     var yE = function(EE) {
+         return EE.APPLICATION_COMMANDS = "applications.commands", EE.IDENTIFY = "identify", EE.GUILDS = "guilds", EE.READ_DM_CHANNELS = "dm_channels.read", EE.WRITE_ACTIVITIES = "rpc.activities.write", EE
+       }(yE || {}),
+       bE = function(EE) {
+         return EE[EE.PLAYING = 0] = "PLAYING", EE
+       }(bE || {});
+     class HE {
+       constructor(EE) {
+         this.discordSdk = EE, this.guildNameCache = {}, this.startTime = Date.now(), this.cachedAccessToken = null, this.activityUpdateId = 0, this.authenticatedAccessToken = null, this.presence = null, this.participants = new oE((async () => {
+           const {
+             participants: EE
+           } = await (0, JE.h)("getActivityInstanceConnectedParticipants", this.discordSdk.commands.getActivityInstanceConnectedParticipants());
+           return EE.length
+         }), (EE => (0, JE.h)("subscribe", this.discordSdk.subscribe("ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE", (mE => {
+           let {
+             participants: XE
+ ... (62 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/199.js` (Changed code · before: `L327-L658` → after: `L238-L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24dfR238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df) · [After (L238-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/199.js#L238-L242) · [Before (L327-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/199.js#L327-L658)

```diff
-             ye = () => {
-               (0, Me.t)((0, Me.i)((ee => {
-                 const Pe = () => {
-                   const Ne = qe?.core;
-                   if (void 0 === Ne) return void ee();
-                   const ye = () => {
-                     qe?.core === Ne ? ee() : Pe()
-                   };
-                   (0, Me.t)(Ne, ye, ye)
-                 };
-                 Pe()
-               })), Ne, Ne)
-             };
-           (0, Me.t)(Pe, ye, ye)
-         })), ee);
-       return qe.optional = Ye(Ne), Ne
- ... (316 more removed lines; see GitHub link above)
+             timestamps: {
+               start: this.startTime
+             },
+             party: null === uE ? void 0 : {
+               size: uE
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/199.js` (Changed code · before: `L661-L663` → after: `L245-L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24dfR245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df) · [After (L245-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/199.js#L245-L304) · [Before (L661-L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/199.js#L661-L663)

```diff
-         }, {
-           __proto__: null
-         });
+         })).catch((mE => {
+           console.error(`Failed to update Discord activity rich presence with description="${EE}":`, mE)
+         }))
+       }
+       async invite(EE, mE) {
+         try {
+           return await (0, JE.h)("openInviteDialog", this.discordSdk.commands.openInviteDialog()), "dialog"
+         } catch (uE) {
+           console.log("Discord's invite dialog didn't open, so sharing a link instead:", uE)
+         }
+         const {
+           success: XE
+         } = await (0, JE.h)("shareLink", this.discordSdk.commands.shareLink({
+           message: mE,
+           custom_id: null !== EE && void 0 !== EE ? EE : void 0
+         }));
+ ... (44 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/199.js` (Changed code · before: `L665-L666` → after: `L306-L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24dfR306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df) · [After (L306-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/199.js#L306-L326) · [Before (L665-L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/199.js#L665-L666)

```diff
-       }(),
-       We = function() {
+       }
+       getCachedAccessToken() {
+         return this.cachedAccessToken
+       }
+       setCachedAccessToken(EE) {
+         this.cachedAccessToken = EE
+       }
+       isAuthenticatedWith(EE) {
+         return this.authenticatedAccessToken === EE
+       }
+       registerGuild(EE, mE) {
+         this.guildNameCache[EE] = mE
+       }
+       async authenticate(EE) {
+         await (0, JE.h)("authenticate", this.discordSdk.commands.authenticate({
+           access_token: EE
+ ... (5 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/199.js` (Changed code · before: `L668-L701` → after: `L328-L386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24dfR328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df) · [After (L328-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/199.js#L328-L386) · [Before (L668-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/199.js#L668-L701)

```diff
-           return "undefined" !== typeof WebAssembly && "function" === typeof WebAssembly.compileStreaming && void 0 !== ze && (0, le.i)(je, "Response", !0) && (0, le.i)(Ke, "ReadableStream", !0) && (0, le.i)(ze.enqueue, "enqueue") && (0, le.i)(ze.close, "close") && (0, le.i)(ze.e … [truncated]
-         } catch {
-           return !1
-         }
-       }();
-     async function ke(ee, Pe, Ne, Ye, te, le, se) {
-       const Qe = new Ze(Pe),
-         {
-           controller: xe,
-           compiled: Re
-         } = function(ee) {
-           try {
-             let ee;
-             const Pe = new Ke({
-                 __proto__: null,
-                 start(Pe) {
- ... (18 more removed lines; see GitHub link above)
+           const {
+             locale: EE
+           } = await (0, JE.h)("userSettingsGetLocale", this.discordSdk.commands.userSettingsGetLocale());
+           return EE
+         } catch (EE) {
+           return console.error("Failed to get user locale from Discord:", EE), null
+         }
+       }
+       async getChannelName(EE) {
+         return (0, JE.h)("getChannel", this.discordSdk.commands.getChannel({
+           channel_id: EE
+         })).then((EE => EE.name)).catch((() => "Your Current Discord Chat"))
+       }
+       async getDiscordContextFromChannelId(EE) {
+         const mE = await this.getChannelName(EE);
+         return OE.k.from({
+ ... (43 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/199.js` (Changed code · before: `L703-L920` → after: `L388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24dfR388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df) · [After (L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/199.js#L388) · [Before (L703-L920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/199.js#L703-L920)

```diff
-         }(ee),
-         {
-           enqueue: Le,
-           close: me,
-           error: he
-         } = ze,
-         ue = ee => {
-           try {
-             Se(he, xe, [ee])
-           } catch {}
-         };
-       let He = 0;
-       const Xe = (Ne, Me) => {
-         if (He + Me > Pe) throw new Error(`${ee} decoded past its module's ${Pe} bytes`);
-         Se(qe.S, new qe.f(Qe), [new qe.f(Ne), He]);
-         try {
- ... (202 more removed lines; see GitHub link above)
+         })
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/200.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/200.js` (246 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L4)

```diff
-   38596: (ee, Pe, Ne) => {
+   10256: (EE, mE, XE) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L7` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L8-L9) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L7)

```diff
-       f: () => ye
+       i: () => Pl,
+       m: () => ZX
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L9-L25` → after: `L11-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L11-L12) · [Before (L9-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L9-L25)

```diff
-     var Me = Ne(961),
-       qe = Ne(38598);
- 
-     function ye() {
-       var ee;
-       return null !== (ee = (0, Me.A)()) && void 0 !== ee ? ee : "unknown"
-     }
- 
-     function Ye(ee, Pe, Ne, Me, ye) {
-       const Ye = null === Pe ? "untimed" : `${Math.round(Pe)} ms`;
-       return `frames stalled, ${Ne}, gpu ${(0,qe.e)(ye)}, blocking ${Ye}, drawn ${Math.round(ee)} ms apart, timers ${Me.timers}, timer gap ${Math.round(Me.longestGapMs)} ms`
-     }
-   },
-   12978: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       b: () => ye,
- ... (1 more removed lines; see GitHub link above)
+     var uE = {};
+     XE.r(uE), XE.d(uE, {
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L28-L30` → after: `L16-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L16-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L16-L32) · [Before (L28-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L28-L30)

```diff
-       h: () => xe,
-       i: () => Le,
-       j: () => Re
+       n: () => Qu,
+       r: () => zu,
+       s: () => CO,
+       u: () => Ru,
+       t: () => Bu,
+       x: () => LO,
+       y: () => OO,
+       B: () => cO,
+       C: () => Su,
+       F: () => iu,
+       H: () => lO,
+       K: () => qO,
+       L: () => IO,
+       Q: () => su,
+       P: () => gu,
+       U: () => DO,
+ ... (1 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L32-L33` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L34) · [Before (L32-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L32-L33)

```diff
-     var Me = Ne(923),
-       qe = Ne(7145);
+     var OE = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof window ? window : "undefined" !== typeof global ? global : "undefined" !== typeof self ? self : {};
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L36` → after: `L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L37) · [Before (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L36)

```diff
-       return Ye(ee) === Me.c.gameOrPluginOnPlayerAuthRejected.code
+       return EE && EE.__esModule && Object.prototype.hasOwnProperty.call(EE, "default") ? EE.default : EE
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L39-L42` → after: `L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L46) · [Before (L39-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L39-L42)

```diff
-     function Ye(ee) {
-       return "object" === typeof ee && null !== ee ? ee.code : void 0
-     }
-     const te = new Set([Me.c.failedConnectionArgs.code, Me.c.failedConnectionArgs2.code, Me.c.failedConnectionArgs4.code, Me.c.failedConnectionArgs5.code]);
+         function uE() {}
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L44-L47` → after: `L48-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L48-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L48-L50) · [Before (L44-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L44-L47)

```diff
-     function le(ee) {
-       return "refused" === (null === ee || void 0 === ee ? void 0 : ee.at) && te.has(ee.code)
-     }
-     let se = 0;
+         function OE(EE, mE, XE) {
+           this.eI = EE, this.context = mE, this.once = XE || !1
+         }
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L49-L51` → after: `L52-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L52-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L52-L57) · [Before (L49-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L49-L51)

```diff
-     function Qe() {
-       return se++, 1 === se ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
-     }
+         function pE(EE, mE, uE, pE, lE) {
+           if ("function" !== typeof uE) throw new TypeError("The listener must be a function");
+           var UE = new OE(uE, pE || EE, lE),
+             DE = XE ? XE + mE : mE;
+           return EE._events[DE] ? EE._events[DE].eI ? EE._events[DE] = [EE._events[DE], UE] : EE._events[DE].push(UE) : (EE._events[DE] = UE, EE._eventsCount++), EE
+         }
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L53-L56` → after: `L59-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L59-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L59-L61) · [Before (L53-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L53-L56)

```diff
-     function xe(ee) {
-       var Pe;
-       return null !== (Pe = Object.keys(qe.c).find((Pe => qe.c[Pe] === ee))) && void 0 !== Pe ? Pe : null
-     }
+         function lE(EE, mE) {
+           0 === --EE._eventsCount ? EE._events = new uE : delete EE._events[mE]
+         }
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L58-L87` → after: `L63-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L63-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L63-L64) · [Before (L58-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L58-L87)

```diff
-     function Re(ee) {
-       return "notWhitelisted" === ee ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
-     }
-     const Le = {
-       private: "customLobby:cantJoinPrivate",
-       notWhitelisted: "customLobby:cantJoinNotWhitelisted",
-       banned: "customLobby:cantJoinBanned",
-       adminLocked: "customLobby:cantJoinAdminLocked"
-     }
-   },
-   38598: (ee, Pe, Ne) => {
-     function Me(ee) {
-       return String(ee).replace(/\d/g, (ee => String.fromCharCode(97 + Number(ee))))
-     }
-     Ne.d(Pe, {
-       e: () => Me
- ... (14 more removed lines; see GitHub link above)
+         function UE() {
+           this._events = new uE, this._eventsCount = 0
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L90-L95` → after: `L215-L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L215-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L215-L216) · [Before (L90-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L90-L95)

```diff
-       get open() {
-         return null !== this.startMs && !this.over
-       }
-       start(ee, Pe) {
-         let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "boot";
-         return null === this.startMs && !this.over && (this.startMs = ee, this.step = Ne, this.stepAtMs = ee, Pe || this.show(ee), !0)
+       get errors() {
+         return this.issues
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L97-L98` → after: `L218-L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L218-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L218-L244) · [Before (L97-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L97-L98)

```diff
-       reach(ee, Pe) {
-         !this.open || qe.indexOf(ee) <= qe.indexOf(this.step) || (this.step = ee, this.stepAtMs = Pe, this.stepVisibleMs = 0, null !== this.visibleFromMs && (this.visibleMs += Math.max(Pe - this.visibleFromMs, 0), this.visibleFromMs = Pe, this.gap.restart(Pe)))
+       format(EE) {
+         const mE = EE || function(EE) {
+             return EE.message
+           },
+           XE = {
+             _errors: []
+           },
+           uE = EE => {
+             for (const OE of EE.issues)
+               if ("invalid_union" === OE.code) OE.unionErrors.map(uE);
+               else if ("invalid_return_type" === OE.code) uE(OE.returnTypeError);
+             else if ("invalid_arguments" === OE.code) uE(OE.argumentsError);
+             else if (0 === OE.path.length) XE._errors.push(mE(OE));
+             else {
+               let EE = XE,
+                 uE = 0;
+ ... (11 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L100-L101` → after: `L246-L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L246-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L246-L247) · [Before (L100-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L100-L101)

```diff
-       pageShown(ee) {
-         this.open && null === this.visibleFromMs && this.show(ee)
+       static assert(EE) {
+         if (!(EE instanceof eE)) throw new Error(`Not a ZodError: ${EE}`)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L103-L104` → after: `L249-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L249-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L249-L250) · [Before (L103-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L103-L104)

```diff
-       done() {
-         this.over || (this.over = !0, this.stopFrames(), this.gap.stop(), this.onOver())
+       toString() {
+         return this.message
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L106-L127` → after: `L252-L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L252-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L252-L253) · [Before (L106-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L106-L127)

```diff
-       end(ee, Pe) {
-         var Ne, Me, qe, ye;
-         const Ye = this.startMs;
-         if (null === Ye || this.over) return null;
-         const te = null === this.visibleFromMs ? 0 : Math.max(Pe - this.visibleFromMs, 0);
-         if (this.visibleMs + te < 2e3) return "hidden" !== ee ? this.done() : null !== this.visibleFromMs && (this.hide(Pe), this.hides++), null;
-         const le = null === this.visibleFromMs ? null : this.gap.seen(Pe),
-           se = {
-             end: ee,
-             step: this.step,
-             stepVisibleMs: this.stepVisibleMs + te,
-             visibleMs: this.visibleMs + te,
-             waitedMs: Math.max(Pe - Ye, 0),
-             stepWaitedMs: Math.max(Pe - this.stepAtMs, 0),
-             hides: this.hides,
-             page: null === le ? "" : this.gap.words(!1, Pe),
- ... (6 more removed lines; see GitHub link above)
+       get message() {
+         return JSON.stringify(this.issues, DE.jsonStringifyReplacer, 2)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L129-L130` → after: `L255-L256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L255-L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L255-L256) · [Before (L129-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L129-L130)

```diff
-       show(ee) {
-         this.visibleFromMs = ee, this.gap.restart(ee), this.frameId ??= this.frames.request(this.onFrame)
+       get isEmpty() {
+         return 0 === this.issues.length
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L132-L135` → after: `L258-L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L258-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L258-L266) · [Before (L132-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L132-L135)

```diff
-       hide(ee) {
-         if (null === this.visibleFromMs) return;
-         const Pe = Math.max(ee - this.visibleFromMs, 0);
-         this.visibleMs += Pe, this.stepVisibleMs += Pe, this.visibleFromMs = null, this.stopFrames(), this.gap.pause()
+       flatten() {
+         let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : EE => EE.message;
+         const mE = {},
+           XE = [];
+         for (const uE of this.issues) uE.path.length > 0 ? (mE[uE.path[0]] = mE[uE.path[0]] || [], mE[uE.path[0]].push(EE(uE))) : XE.push(EE(uE));
+         return {
+           formErrors: XE,
+           fieldErrors: mE
+         }
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L137-L138` → after: `L268-L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L268-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L268-L269) · [Before (L137-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L137-L138)

```diff
-       stopFrames() {
-         null !== this.frameId && (this.frames.cancel(this.frameId), this.frameId = null)
+       get formErrors() {
+         return this.flatten()
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L141-L170` → after: `L272-L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L272-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L272-L326) · [Before (L141-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L141-L170)

```diff
- 
-     function Ye(ee, Pe) {
-       const Ne = [
-         ["", `boot unshown, ${ee.step}, ended ${ee.end}`], ...Pe.matchmaking ? [
-           [", ", "matchmaking"]
-         ] : [], ...Pe.pack ? [
-           [", ", "pack"]
-         ] : [], ..."none" === Pe.videoAd ? [] : [
-           [", ", `ad:${Pe.videoAd}`]
-         ],
-         [", ", `step visible ${(0,Me.g)(ee.stepVisibleMs)}`],
-         [", ", `visible ${(0,Me.g)(ee.visibleMs)}`], ...ee.page.split(" ").filter((ee => "" !== ee)).map(((ee, Pe) => [0 === Pe ? ", " : " ", ee])), [", ", `waited ${(0,Me.g)(ee.waitedMs)}`], ...ee.hides > 0 ? [
-           [", ", "hid"]
-         ] : []
-       ];
-       return (0, Me.d)(Ne)
- ... (14 more removed lines; see GitHub link above)
+     eE.create = EE => new eE(EE);
+     const AE = (EE, mE) => {
+       let XE;
+       switch (EE.code) {
+         case ME.invalid_type:
+           XE = EE.received === cE.undefined ? "Required" : `Expected ${EE.expected}, received ${EE.received}`;
+           break;
+         case ME.invalid_literal:
+           XE = `Invalid literal value, expected ${JSON.stringify(EE.expected,DE.jsonStringifyReplacer)}`;
+           break;
+         case ME.unrecognized_keys:
+           XE = `Unrecognized key(s) in object: ${DE.joinValues(EE.keys,", ")}`;
+           break;
+         case ME.invalid_union:
+           XE = "Invalid input";
+           break;
+ ... (39 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L172-L173` → after: `L328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L328) · [Before (L172-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L172-L173)

```diff
-         text: (Pe ? ee.slice(0, -Me.f.length) : ee) || null,
-         dropsCache: Pe
+         message: XE
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L175-L176` → after: `L330-L331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L330-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L330-L331) · [Before (L175-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L175-L176)

```diff
-     }
-     const Ye = "Either your internet isn't working or this is a bug.";
+     };
+     let PE = AE;
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L178-L180` → after: `L333-L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L333-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L333-L334) · [Before (L178-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L178-L180)

```diff
-     function te(ee, Pe) {
-       const Ne = se(ee);
-       return null !== Ne.name && "" === Me.c[Ne.name].text && null !== Pe ? Pe : Ne.reason
+     function oE() {
+       return PE
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L182-L195` → after: `L336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L336) · [Before (L182-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L182-L195)

```diff
-     const le = "You were removed from the game.";
- 
-     function se(ee) {
-       var Pe;
-       let Ne = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-       const ye = null !== (Pe = Object.keys(Me.c).find((Pe => Me.c[Pe].code === ee))) && void 0 !== Pe ? Pe : null;
-       if (null === ye) return {
-         code: ee,
-         name: ye,
-         reason: null !== Ne && void 0 !== Ne ? Ne : `${Ye}\nCode: ${ee}`,
-         canReconnect: !1,
-         automaticallyReconnect: !1,
-         requiresRefresh: !1
-       };
+     const JE = EE => {
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L197-L199` → after: `L338-L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L338-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L338-L356) · [Before (L197-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L197-L199)

```diff
-         text: te,
-         canReconnect: se = !1
-       } = Me.c[ye], Qe = ee === Me.c.outdatedVersion.code || ee === Me.c.loadRecaptchaError.code;
+         data: mE,
+         path: XE,
+         errorMaps: uE,
+         issueData: OE
+       } = EE, pE = [...XE, ...OE.path || []], lE = {
+         ...OE,
+         path: pE
+       };
+       if (void 0 !== OE.message) return {
+         ...OE,
+         path: pE,
+         message: OE.message
+       };
+       let UE = "";
+       const DE = uE.filter((EE => !!EE)).slice().reverse();
+       for (const qE of DE) UE = qE(lE, {
+ ... (3 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L201-L221` → after: `L358-L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L358-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L358-L360) · [Before (L201-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L201-L221)

```diff
-         code: ee,
-         name: ye,
-         reason: "" !== te ? te : null !== Ne && void 0 !== Ne ? Ne : ee === Me.c.gameOrPluginKick.code ? le : `Code: ${ee}`,
-         canReconnect: se,
-         automaticallyReconnect: (0, qe.o)(ee),
-         requiresRefresh: Qe
-       }
-     }
-   },
-   41447: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       b: () => Me,
-       c: () => Qe,
-       e: () => Ye,
-       h: () => qe,
-       k: () => te,
- ... (5 more removed lines; see GitHub link above)
+         ...OE,
+         path: pE,
+         message: UE
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L223-L233` → after: `L362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L362) · [Before (L223-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L223-L233)

```diff
-     }
- 
-     function qe(ee) {
-       return ee instanceof RangeError && /call stack/i.test(ee.message) || ee instanceof Error && "InternalError" === ee.name && /recursion/i.test(ee.message)
-     }
-     const ye = /wasm:\/\/|wasm-function\[|\[wasm code\]/;
- 
-     function Ye(ee) {
-       var Pe;
-       return ee instanceof WebAssembly.RuntimeError || ee instanceof Me || qe(ee) && ye.test(null !== (Pe = ee.stack) && void 0 !== Pe ? Pe : "")
-     }
+     };
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L236-L237` → after: `L365-L372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L365-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L365-L372) · [Before (L236-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L236-L237)

```diff
-       if (Ye(ee)) throw ee;
-       console.error(Pe, ee)
+       const XE = oE(),
+         uE = JE({
+           issueData: mE,
+           data: EE.data,
+           path: EE.path,
+           errorMaps: [EE.common.contextualErrorMap, EE.schemaErrorMap, XE, XE === AE ? void 0 : AE].filter((EE => !!EE))
+         });
+       EE.common.issues.push(uE)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L239-L241` → after: `L374-L422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L374-L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L374-L422) · [Before (L239-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L239-L241)

```diff
- 
-     function le(ee, Pe, Ne, qe, ye) {
-       if (Pe % qe !== 0 || Pe + Ne > ee.byteLength) throw new Me(`${ye}: ${Ne} bytes at ${Pe}, ${qe}-aligned, outside ${ee.byteLength} bytes of memory`)
+     class yE {
+       constructor() {
+         this.value = "valid"
+       }
+       JF() {
+         "valid" === this.value && (this.value = "JF")
+       }
+       abort() {
+         "aborted" !== this.value && (this.value = "aborted")
+       }
+       static mergeArray(EE, mE) {
+         const XE = [];
+         for (const uE of mE) {
+           if ("aborted" === uE.status) return bE;
+           "JF" === uE.status && EE.JF(), XE.push(uE.value)
+         }
+ ... (33 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L244-L245` → after: `L440-L442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L440-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L440-L442) · [Before (L244-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L244-L245)

```diff
-     function se(ee, Pe, Ne, Me, qe) {
-       return 0 === Ne ? null : (le(Pe, Ne, Me * ee.BYTES_PER_ELEMENT, ee.BYTES_PER_ELEMENT, qe), new ee(Pe, Ne, Me))
+     function iE(EE, mE, XE, uE) {
+       if ("function" === typeof mE ? EE !== mE || !uE : !mE.has(EE)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
+       return mE.get(EE)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L249-L291` → after: `L446-L458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L446-L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L446-L458) · [Before (L249-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L249-L291)

```diff
-       return 0 === Pe ? null : (le(ee, Pe, Ne, Me, qe), new DataView(ee, Pe, Ne))
-     }
-   },
-   41571: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       b: () => Me
-     });
-     const Me = {
-       destroy_stage_0: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAK0lEQVQYlWP8//8/IwMewIRPknQFjIyM/wmaYGdn9w9FE7IjYSagiFHsCwCM7A/Ccc+NjAAAAABJRU5ErkJggg==",
-       destroy_stage_1: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAQklEQVQYlYWPMQ4AIAgDOeO7+v9XWScMOGinpjmgYJt4aKQB/ASqKtwASeuGZxrbAEhyRJxe1JJ1debtRIZt6PfmBqYNG36KBWHbAAAAAElFTkSuQmCC",
-       destroy_stage_2: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAARUlEQVQYlYWPwQnAMAwDdaVr2ftPVfWVIBJC9DI6LMvYRpIAjzn1rMaq9wQAbwnd/SWUJNkmb1eVkx07zPK5PaLTu37xA3+wH3UI6vmHAAAAAElFTkSuQmCC",
-       destroy_stage_3: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAASUlEQVQYlW2PwQ3AMAjEfFXXYv+x3A+pSNqT+IBPMlEDkEQ6awdwMaJGzYTfVJUL4GydUFW5AbM5j2o+DrMEcE+g5dKzf/FrDjw47TfQdOS/BAAAAABJRU5ErkJggg==",
-       destroy_stage_4: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAATklEQVQYlYWPsRHDQAzDQF/W4u8/lZEmn5PtwuwkETwqagCSyE97B3AwpEbNNH8A1lpn2wvwN824tqpp6yN2G+dRzaPDhLgPm56peXvzC7EqSTSAXQcxAAAAAElFTkSuQmCC",
-       destroy_stage_5: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAATElEQVQYlW2PwREAMQgCIX1p/1Xd3idmNBN/iotowJJkG+2q2WkARwRD2LUkKTO/m44I7mWVyxDrxIsEvCqg7ZOhAyNx0d3Vrzc7+AM+lEvjLYgPSwAAAABJRU5ErkJggg==",
-       destroy_stage_6: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAT0lEQVQYlW2PyQ2AQAwDx9tXtv+qGD4ERQt+RY7lI2oAksiD5gBWH1WlGjUtTuIC2HtfHHi5qvJ0mRxt27nzqWZ1VhJnuU/Js8u77m/mFNyVEDqzHRw/iwAAAABJRU5ErkJggg==",
-       destroy_stage_7: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAJklEQVQYlWNgQAK2trb/GXABXJIsuCThYsiSMDZBq7AqoEw3Pp0AAAYX+aJ4oVQAAAAASUVORK5CYII=",
- ... (27 more removed lines; see GitHub link above)
+       if ("function" === typeof mE ? EE !== mE || !OE : !mE.has(EE)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
+       return mE.set(EE, XE), XE
+     }
+     var RE, BE, fE;
+     "function" === typeof SuppressedError && SuppressedError,
+       function(EE) {
+         EE.errToObj = EE => "string" === typeof EE ? {
+           message: EE
+         } : EE || {}, EE.toString = EE => "string" === typeof EE ? EE : null === EE || void 0 === EE ? void 0 : EE.message
+       }(RE || (RE = {}));
+     class KE {
+       constructor(EE, mE, XE, uE) {
+         this._cachedPath = [], this.parent = EE, this.data = mE, this._path = XE, this._key = uE
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L293-L302` → after: `L460-L461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L460-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L460-L461) · [Before (L293-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L293-L302)

```diff
-     }
- 
-     function Qe() {
-       if (null === Ye) {
-         const ee = ye();
-         Ye = ee, ee.then((Pe => {
-           Ye === ee && (te = Pe)
-         }), (() => {
-           Ye === ee && (Ye = null)
-         }))
+       get path() {
+         return this._cachedPath.length || (this._key instanceof Array ? this._cachedPath.push(...this._path, ...this._key) : this._cachedPath.push(...this._path, this._key)), this._cachedPath
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L314-L319` → after: `L464-L467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L464-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L464-L467) · [Before (L314-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L314-L319)

```diff
- 
-     function Le(ee, Pe, Ne, Me) {
-       if (null === ee) return {
-         errorKind: Pe,
-         fingerprint: qe,
-         dedupe: `${Pe}|${Me}`
+     const gE = (EE, mE) => {
+       if (QE(mE)) return {
+         success: !0,
+         data: mE.value
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L321-L323` → after: `L469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L469) · [Before (L321-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L321-L323)

```diff
-       const {
-         fingerprint: ye
-       } = ee.clientErrorKey(Pe, Ne, Me);
+       if (!EE.common.issues.length) throw new Error("Validation failed but no issues detected.");
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L325-L346` → after: `L471-L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L471-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L471-L476) · [Before (L325-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L325-L346)

```diff
-         errorKind: Pe,
-         fingerprint: ye,
-         dedupe: ye
-       }
-     }
- 
-     function me(ee, Pe, Ne, Me) {
-       return null === te ? Me ? (xe(), Le(null, ee, Pe, Ne)) : null : Le(te, ee, Pe, Ne)
-     }
-     async function he(ee, Pe, Ne) {
-       let qe;
-       const ye = new Promise((ee => {
-         qe = setTimeout((() => {
-           ee(null)
-         }), Me)
-       }));
- ... (6 more removed lines; see GitHub link above)
+         success: !1,
+         get error() {
+           if (this._error) return this._error;
+           const mE = new eE(EE.common.issues);
+           return this._error = mE, this._error
+         }
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L348-L632` → after: `L478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L478) · [Before (L348-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L348-L632)

```diff
-     }
-   },
-   41408: (ee, Pe, Ne) => {
-     Ne.r(Pe), Ne.d(Pe, {
-       BUILT_IN_ANIMATIONS_SITE: () => MP,
-       CAMERA_DIRECTOR_SITE: () => sP,
-       CORE_ERRORS_SITE: () => fe,
-       EVENT_OVERFLOW_SITE: () => NP,
-       FIRST_VIEW_SITE: () => YP,
-       GraphicsLostError: () => xN,
-       HIDDEN_KILL_RETRY_WORDS: () => tM,
-       JOIN_SITE: () => ie,
-       LEAVE_SITE: () => Oe,
-       MAIN_THREAD_SITE: () => tP,
-       MODEL_FEED_SITE: () => ce,
-       MODEL_POOL_SITE: () => ae,
- ... (269 more removed lines; see GitHub link above)
+     };
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L635` → after: `L481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L481) · [Before (L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L635)

```diff
-       var Pe, Me;
+       if (!EE) return {};
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L637-L649` → after: `L483-L491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L483-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L483-L491) · [Before (L637-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L637-L649)

```diff
-         kind: qe,
-         code: ye,
-         site: Ye,
-         fatal: te,
-         message: le,
-         error: Qe
-       } = ee, xe = !1 !== ee.toTransport && !JP.has(qe), Re = !te && xe && !vP.has(qe), Le = {
-         kind: qe,
-         code: ye,
-         site: Ye,
-         fatal: te,
-         message: le,
-         details: null !== (Pe = ee.details) && void 0 !== Pe ? Pe : {}
+         errorMap: mE,
+         invalid_type_error: XE,
+         required_error: uE,
+         description: OE
+       } = EE;
+       if (mE && (XE || uE)) throw new Error('Can\'t use "invalid_type_error" or "required_error" in conjunction with custom error map.');
+       if (mE) return {
+         errorMap: mE,
+         description: OE
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L651-L661` → after: `L493-L494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L493-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L493-L494) · [Before (L651-L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L651-L661)

```diff
-       void 0 !== ee.countContext && (Le.countContext = ee.countContext);
-       const me = `${ye}@${Ye}${void 0===ee.instance?"":`#${ee.instance}`}${te?"!":""}`,
-         he = (null !== (Me = UP.get(me)) && void 0 !== Me ? Me : 0) + 1;
-       if (UP.set(me, he), 1 === he && (pP(qe) || IP((() => {
-           const Pe = ee.countAs;
-           void 0 === Pe || TP.has(Pe.errorKind) ? (0, se.i)(qe, ye, le) : (0, se.g)(Pe.errorKind, Pe.code, `${Pe.error.name}: ${Pe.error.message}`)
-         }))), void 0 !== ee.countAs && 1 === he && CP(ee.countAs), he > 1 ? 0 === (he & he - 1) && IP((() => {
-           console.warn(`${Ce} ${ye} at ${Ye} reported ${he} times`)
-         })) : Re && wP >= nP ? IP((() => {
-           console.warn(`${Ce} ${qe} ${ye} at ${Ye}: ${le} (not sent: the session's ${nP} went)`, Le.details, null !== Qe && void 0 !== Qe ? Qe : "")
-         })) : (Re && wP++, function(ee, Pe, Me, qe) {
+       return {
+         errorMap: (mE, OE) => {
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L664-L669` → after: `L497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L497) · [Before (L664-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L664-L669)

```diff
-             kind: te,
-             code: le,
-             site: Qe,
-             fatal: xe,
-             message: Re,
-             details: Le
+             message: UE
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L671-L712` → after: `L499-L509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L499-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L499-L509) · [Before (L671-L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L671-L712)

```diff
-           IP((() => {
-             (xe ? console.error : console.warn)(`${Ce} ${te} ${le} at ${Qe}: ${Re}`, Le, null !== Pe && void 0 !== Pe ? Pe : "")
-           }));
-           const me = DP[te],
-             he = null !== (ye = null !== (Ye = kP[te]) && void 0 !== Ye ? Ye : me) && void 0 !== ye ? ye : null;
-           qe || null === he || rP((async () => {
-             const {
-               reportCappedWasmFailure: Pe,
-               reportUncappedWasmFailure: Me,
-               reportWasmFailure: qe
-             } = await Ne.e(288).then((() => Ne(38589))), ye = vP.has(te) ? Me : void 0 === me ? qe : Pe, Ye = function(ee) {
-               let {
-                 kind: Pe,
-                 site: Ne,
-                 fatal: Me,
-                 details: qe,
- ... (26 more removed lines; see GitHub link above)
+           return "invalid_enum_value" === mE.code ? {
+             message: null !== UE && void 0 !== UE ? UE : OE.defaultError
+           } : "undefined" === typeof OE.data ? {
+             message: null !== (pE = null !== UE && void 0 !== UE ? UE : uE) && void 0 !== pE ? pE : OE.defaultError
+           } : "invalid_type" !== mE.code ? {
+             message: OE.defaultError
+           } : {
+             message: null !== (lE = null !== UE && void 0 !== UE ? UE : XE) && void 0 !== lE ? lE : OE.defaultError
+           }
+         },
+         description: OE
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L716-L758` → after: `L512-L530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L512-L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L512-L530) · [Before (L716-L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L716-L758)

```diff
- 
-     function rP(ee) {
-       iP("counts", (async () => {
-         const {
-           peekVisitSessionId: Pe
-         } = await Promise.resolve().then((() => Ne(1235)));
-         null !== Pe() && (await ee(), AP = !0)
-       }))
-     }
- 
-     function BP() {
-       Promise.all([Promise.resolve().then((() => Ne(1235))), Ne.e(288).then((() => Ne(38589)))]).catch((ee => {
-         console.warn(`${Ce} the counts' modules didn't load ahead`, ee)
-       }))
-     }
- 
- ... (27 more removed lines; see GitHub link above)
+     class xE {
+       constructor(EE) {
+         this.spa = this.safeParseAsync, this._def = EE, this.parse = this.parse.bind(this), this.safeParse = this.safeParse.bind(this), this.parseAsync = this.parseAsync.bind(this), this.safeParseAsync = this.safeParseAsync.bind(this), this.spa = this.spa.bind(this), this.refine  … [truncated]
+       }
+       get description() {
+         return this._def.description
+       }
+       _getType(EE) {
+         return LE(EE.data)
+       }
+       _getOrReturnCtx(EE, mE) {
+         return mE || {
+           common: EE.parent.common,
+           data: EE.data,
+           parsedType: LE(EE.data),
+           schemaErrorMap: this._def.errorMap,
+ ... (3 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L760-L771` → after: `L532-L543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L532-L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L532-L543) · [Before (L760-L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L760-L771)

```diff
-     }
- 
-     function iP(ee, Pe) {
-       try {
-         const Ne = Pe().catch((Pe => {
-           console.warn(`${Ce} could not send the report to ${ee}`, Pe)
-         })).finally((() => {
-           oP.delete(Ne)
-         }));
-         oP.add(Ne)
-       } catch (Ne) {
-         console.warn(`${Ce} could not send the report to ${ee}`, Ne)
+       _processInputParams(EE) {
+         return {
+           status: new yE,
+           ctx: {
+             common: EE.parent.common,
+             data: EE.data,
+             parsedType: LE(EE.data),
+             schemaErrorMap: this._def.errorMap,
+             path: EE.path,
+             parent: EE.parent
+           }
+         }
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L773-L789` → after: `L545-L548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L545-L548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L545-L548) · [Before (L773-L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L773-L789)

```diff
-     }
-     async function OP(ee) {
-       let Pe;
-       (0, me.f)();
-       const Ne = new Promise((Ne => {
-         Pe = setTimeout(Ne, ee)
-       }));
-       await Promise.race([cP(), Ne]), clearTimeout(Pe)
-     }
-     async function cP() {
-       if (await Promise.allSettled([...oP]), AP) try {
-         const {
-           flushClientAnalyticsEvents: ee
-         } = await Promise.resolve().then((() => Ne(2e3)));
-         await ee()
-       } catch (ee) {
- ... (1 more removed lines; see GitHub link above)
+       _parseSync(EE) {
+         const mE = this._parse(EE);
+         if (SE(mE)) throw new Error("Synchronous parse encountered promise.");
+         return mE
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L791-L858` → after: `L550-L629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L550-L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L550-L629) · [Before (L791-L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L791-L858)

```diff
-     }
-     async function aP() {
-       for (; oP.size > 0;) await Promise.allSettled([...oP])
-     }
- 
-     function bP() {
-       UP.clear(), wP = 0, AP = !1, mP = 0, hP.clear(), EP = 0, TP.clear(), (0, ue.T)()
-     }
- 
-     function eN(ee) {
-       const Pe = "object" === typeof ee && null !== ee ? ee.type : ee;
-       return "string" !== typeof Pe ? "sky not named" : `sky ${JSON.stringify(Array.from(Pe).slice(0,RP).join(""))}`
-     }
- 
-     function PN(ee, Pe, Ne, Me, qe) {
-       EP += Pe;
- ... (52 more removed lines; see GitHub link above)
+       _parseAsync(EE) {
+         const mE = this._parse(EE);
+         return Promise.resolve(mE)
+       }
+       parse(EE, mE) {
+         const XE = this.safeParse(EE, mE);
+         if (XE.success) return XE.data;
+         throw XE.error
+       }
+       safeParse(EE, mE) {
+         var XE;
+         const uE = {
+             common: {
+               issues: [],
+               async: null !== (XE = null === mE || void 0 === mE ? void 0 : mE.async) && void 0 !== XE && XE,
+               contextualErrorMap: null === mE || void 0 === mE ? void 0 : mE.errorMap
+ ... (64 more added lines; see GitHub link above)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L861-L888` → after: `L632-L633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L632-L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L632-L633) · [Before (L861-L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L861-L888)

```diff
-     }
- 
-     function NN(ee, Pe) {
-       const Ne = {
-           ...ee
-         },
-         Me = "link_read" === ee.twinsCall ? (0, ue.W)(Pe) : null;
-       null !== Me && (Ne.twinsProgram = Me);
-       const qe = (0, Qe.f)();
-       return null !== qe && (Ne.gpuFamily = qe), Ne
-     }
- 
-     function MN(ee) {
-       if (ee !== he.K.AudioUnknownSound && ee !== he.K.PresentationClipUnplayable) return !1;
-       const {
-         gameNameWithVariation: Pe,
- ... (12 more removed lines; see GitHub link above)
+       superRefine(EE) {
+         return this._refinement(EE)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L890-L934` → after: `L635-L663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L635-L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L635-L663) · [Before (L890-L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L890-L934)

```diff
-     }
- 
-     function yN(ee, Pe, Ne) {
-       if (ee === he.K.RenderDeviceLost) return null !== Ne && void 0 !== Ne ? Ne : 0 !== (Pe & he.T.RESTORE_UNHELD) ? "restoreUnheld" : void 0
-     }
- 
-     function YN(ee, Pe) {
-       return ee === he.K.JobsHeapGaveUp ? "meshHeap" : (0, ue.t)(ee, Pe) ? "linksReadAfterView" : (0, ue.l)(ee, Pe) ? "linkCensus" : "coreError"
-     }
- 
-     function tN(ee) {
-       return (0, ge.l)(ee instanceof Ge.d ? ee.trap : ee, Ae.B, Ae.bb)
-     }
- 
-     function lN(ee, Pe, Ne) {
-       return QN(ee, Pe, Ne, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, !0)
- ... (29 more removed lines; see GitHub link above)
+       optional() {
+         return gm.create(this, this._def)
+       }
+       nullable() {
+         return Wm.create(this, this._def)
+       }
+       nullish() {
+         return this.nullable().optional()
+       }
+       array() {
+         return em.create(this, this._def)
+       }
+       promise() {
+         return fm.create(this, this._def)
+       }
+       or(EE) {
+ ... (13 more added lines; see GitHub link above)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L936-L966` → after: `L665-L707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L665-L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L665-L707) · [Before (L936-L966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L936-L966)

```diff
-         },
-         error: ee.error,
-         screen: xe ? LN("graphicsLost") : void 0 !== Ye ? LN("memory") : void 0
-       })
-     }
-     class xN extends Error {}
- 
-     function RN(ee, Pe, Ne) {
-       return GP({
-         kind: "unsupported",
-         code: Pe,
-         site: Ie,
-         fatal: !0,
-         message: Ne,
-         details: {
-           ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
- ... (15 more removed lines; see GitHub link above)
+         })
+       }
+       default (EE) {
+         const mE = "function" === typeof EE ? EE : () => EE;
+         return new xm({
+           ...WE(this._def),
+           innerType: this,
+           defaultValue: mE,
+           typeName: rm.ZodDefault
+         })
+       }
+       brand() {
+         return new Gm({
+           typeName: rm.ZodBranded,
+           type: this,
+           ...WE(this._def)
+ ... (27 more added lines; see GitHub link above)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L969-L984` → after: `L710-L722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L710-L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L710-L722) · [Before (L969-L984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L969-L984)

```diff
- 
-     function mN(ee, Pe, Ne) {
-       return GP({
-         kind: "recovered",
-         code: "reprobed" === ee ? "no_backend_reprobed" : "no_backend_wasm_reload",
-         site: Ie,
-         fatal: !1,
-         message: Ne,
-         details: {
-           ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
-           decline: Pe,
-           step: ee
-         }
-       })
-     }
-     const hN = 9;
+     const NE = /^c[^\s-]{8,}$/i,
+       FE = /^[0-9a-z]+$/,
+       wE = /^[0-9A-HJKMNP-TV-Z]{26}$/,
+       GE = /^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i,
+       vE = /^[a-z0-9_-]{21}$/i,
+       nE = /^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(? … [truncated]
+       VE = /^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i;
+     let YE;
+     const kE = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
+       rE = /^(([a-f0-9]{1,4}:){7}|::([a-f0-9]{1,4}:){0,6}|([a-f0-9]{1,4}:){1}:([a-f0-9]{1,4}:){0,5}|([a-f0-9]{1,4}:){2}:([a-f0-9]{1,4}:){0,4}|([a-f0-9]{1,4}:){3}:([a-f0-9]{1,4}:){0,3}|([a-f0-9]{1,4}:){4}:([a-f0-9]{1,4}:){0,2}|([a-f0-9]{1,4}:){5}:([a-f0-9]{1,4}:){0,1})([a-f0-9]{1, … [truncated]
+       ZE = /^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/,
+       dE = "((\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\d|30)|(02)-(0[1-9]|1\\d|2[0-8])))",
+       aE = new RegExp(`^${dE}$`);
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L987-L989` → after: `L725-L726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L725-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L725-L726) · [Before (L987-L989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L987-L989)

```diff
-       const Pe = "recovered" === ee.outcome ? "recovered" : "gave_up",
-         Ne = "load" === ee.step ? `wasm_load_${Pe}${ee.oom?"_oom":""}` : `no_context_${Pe}`;
-       return "recovered" === ee.outcome ? `${Ne}_t${Math.min(ee.tries,hN)}` : "load" === ee.step ? `${Ne}_${ee.stage}` : Ne
+       let mE = "([01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d";
+       return EE.precision ? mE = `${mE}\\.\\d{${EE.precision}}` : null == EE.precision && (mE = `${mE}(\\.\\d+)?`), mE
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L993-L1018` → after: `L730-L732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L730-L732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L730-L732) · [Before (L993-L1018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L993-L1018)

```diff
-       const {
-         step: Pe,
-         outcome: Ne,
-         tries: Me,
-         detail: qe,
-         details: ye = {}
-       } = ee, Ye = "load" === ee.step ? {
-         stage: ee.stage,
-         ...ee.oom ? {
-           oom: "true"
-         } : {}
-       } : {};
-       return GP({
-         kind: "recovered",
-         code: uN(ee),
-         site: Ie,
- ... (10 more removed lines; see GitHub link above)
+       let mE = `${dE}T${tE(EE)}`;
+       const XE = [];
+       return XE.push(EE.local ? "Z?" : "Z"), EE.offset && XE.push("([+-]\\d{2}:?\\d{2})"), mE = `${mE}(${XE.join("|")})`, new RegExp(`^${mE}$`)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L1021-L1029` → after: `L735-L747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L735-L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L735-L747) · [Before (L1021-L1029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L1021-L1029)

```diff
-     function XN(ee) {
-       return GP({
-         kind: "recovered",
-         code: "WEBGPU-unknownLimits",
-         site: lP,
-         fatal: !1,
-         message: "WebGPU dropped required limits the browser doesn't name",
-         details: {
-           limits: ee.join(",")
+     function mm(EE, mE) {
+       return !("v4" !== mE && mE || !kE.test(EE)) || !("v6" !== mE && mE || !rE.test(EE))
+     }
+     class Xm extends xE {
+       _parse(EE) {
+         this._def.coerce && (EE.data = String(EE.data));
+         if (this._getType(EE) !== cE.string) {
+           const mE = this._getOrReturnCtx(EE);
+           return TE(mE, {
+             code: ME.invalid_type,
+             expected: cE.string,
+             received: mE.parsedType
+           }), bE
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L1031-L1055` → after: `L749-L894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L749-L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L749-L894) · [Before (L1031-L1055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L1031-L1055)

```diff
-       })
-     }
- 
-     function dN(ee) {
-       return GP({
-         kind: "recovered",
-         code: "gl_open_wasm_reload",
-         site: Ie,
-         fatal: !1,
-         message: ee
-       })
-     }
-     const VN = "reload=wasm";
- 
-     function FN(ee, Pe, Ne) {
-       return GP({
- ... (9 more removed lines; see GitHub link above)
+         const mE = new yE;
+         let XE;
+         for (const OE of this._def.checks)
+           if ("min" === OE.kind) EE.data.length < OE.value && (XE = this._getOrReturnCtx(EE, XE), TE(XE, {
+             code: ME.too_small,
+             minimum: OE.value,
+             type: "string",
+             inclusive: !0,
+             exact: !1,
+             message: OE.message
+           }), mE.JF());
+           else if ("max" === OE.kind) EE.data.length > OE.value && (XE = this._getOrReturnCtx(EE, XE), TE(XE, {
+           code: ME.too_big,
+           maximum: OE.value,
+           type: "string",
+           inclusive: !0,
+ ... (130 more added lines; see GitHub link above)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L1077-L1080` → after: `L897-L1137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L897-L1137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L897-L1137) · [Before (L1077-L1080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L1077-L1080)

```diff
-     }
- 
-     function jN(ee) {
-       return ee instanceof Je.o ? 0 === ee.code ? "JOIN-matchmake" : `JOIN-${ee.code}` : ee instanceof Je.d ? 0 === ee.code ? `JOIN-${ee.stage}` : `JOIN-${ee.stage}-${ee.code}` : ee instanceof De.d ? "JOIN-gameCode" : ee instanceof ZN ? "JOIN-turnstilePage" : ee instanceof Je.x ? … [truncated]
+       _regex(EE, mE, XE) {
+         return this.refinement((mE => EE.test(mE)), {
+           validation: mE,
+           code: ME.invalid_string,
+           ...RE.errToObj(XE)
+         })
+       }
+       _addCheck(EE) {
+         return new Xm({
+           ...this._def,
+           checks: [...this._def.checks, EE]
+         })
+       }
+       email(EE) {
+         return this._addCheck({
+           kind: "email",
+ ... (225 more added lines; see GitHub link above)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L1084-L1107` → after: `L1141-L1144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR1141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L1141-L1144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L1141-L1144) · [Before (L1084-L1107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L1084-L1107)

```diff
-       const Ne = (0, re.l)(ee),
-         Me = {
-           wasmBuild: Pe.wasm,
-           clientVersion: Pe.client
-         },
-         qe = ee instanceof ZN ? {
-           text: (0, Te.p)(),
-           reload: !1,
-           stillBlocked: null
-         } : void 0,
-         ye = (0, ve.h)(ee),
-         Ye = "expected" !== ye;
-       return GP({
-         kind: "join",
-         code: jN(ee),
-         site: ie,
- ... (8 more removed lines; see GitHub link above)
+       const XE = (EE.toString().split(".")[1] || "").length,
+         uE = (mE.toString().split(".")[1] || "").length,
+         OE = XE > uE ? XE : uE;
+       return parseInt(EE.toFixed(OE).replace(".", "")) % parseInt(mE.toFixed(OE).replace(".", "")) / Math.pow(10, OE)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L1109-L1110` → after: `L1146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR1146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L1146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L1146) · [Before (L1109-L1110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L1109-L1110)

```diff
- 
-     function zN(ee, Pe, Ne) {
+     Xm.create = EE => {
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L1112-L1130` → after: `L1148-L1152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR1148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L1148-L1152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L1148-L1152) · [Before (L1112-L1130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L1112-L1130)

```diff
-       const qe = (0, ve.h)(ee),
-         ye = {
-           cause: (ee instanceof Je.d || ee instanceof Je.o) && null !== (Me = ee.serverText) && void 0 !== Me ? Me : "",
-           sinceJoinStart: (0, Ze.e)(Ne.sinceJoinStartMs),
-           game: Ne.game,
-           ...(0, Ze.j)(),
-           wasmBuild: Pe.wasm,
-           clientVersion: Pe.client
-         };
-       return GP({
-         kind: "pageJoin",
-         code: jN(ee),
-         site: ie,
-         fatal: !1,
-         message: (0, re.l)(ee),
-         details: ye,
- ... (3 more removed lines; see GitHub link above)
+       return new Xm({
+         checks: [],
+         typeName: rm.ZodString,
+         coerce: null !== (mE = null === EE || void 0 === EE ? void 0 : EE.coerce) && void 0 !== mE && mE,
+         ...WE(EE)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L1151-L1359` → after: `L1155-L1167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR1155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L1155-L1167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L1155-L1167) · [Before (L1151-L1359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L1151-L1359)

```diff
- 
-     function kN(ee, Pe) {
-       let {
-         unused: Ne,
-         answered: Me,
-         Qv: qe
-       } = ee;
-       const {
-         code: ye,
-         message: Ye
-       } = WN[Ne], te = {
-         unused: Ne,
-         answered: String(Me),
-         Qv: String(qe),
-         wasmBuild: Pe.wasm,
-         clientVersion: Pe.client
- ... (193 more removed lines; see GitHub link above)
+     class Om extends xE {
+       constructor() {
+         super(...arguments), this.min = this.gte, this.max = this.lte, this.step = this.multipleOf
+       }
+       _parse(EE) {
+         this._def.coerce && (EE.data = Number(EE.data));
+         if (this._getType(EE) !== cE.number) {
+           const mE = this._getOrReturnCtx(EE);
+           return TE(mE, {
+             code: ME.invalid_type,
+             expected: cE.number,
+             received: mE.parsedType
+           }), bE
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L1361-L1425` → after: `L1169-L1206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR1169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L1169-L1206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L1169-L1206) · [Before (L1361-L1425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L1361-L1425)

```diff
-       })
-     }
- 
-     function gN(ee, Pe, Ne, Me) {
-       const qe = {
-           reason: ee,
-           pageBuild: Me.build,
-           pageAgeMin: String(Math.floor(Me.ageMs / 6e4)),
-           wasmBuild: Ne.wasm,
-           clientVersion: Ne.client
-         },
-         ye = Pe ? "a world-gen worker's code did not load" : "a world-gen worker was lost";
-       return GP({
-         kind: "recovered",
-         code: "CORE-worldgenWorkerLost",
-         site: ze.F,
- ... (49 more removed lines; see GitHub link above)
+         let mE;
+         const XE = new yE;
+         for (const uE of this._def.checks)
+           if ("int" === uE.kind) DE.isInteger(EE.data) || (mE = this._getOrReturnCtx(EE, mE), TE(mE, {
+             code: ME.invalid_type,
+             expected: "integer",
+             received: "float",
+             message: uE.message
+           }), XE.JF());
+           else if ("min" === uE.kind) {
+           (uE.inclusive ? EE.data < uE.value : EE.data <= uE.value) && (mE = this._getOrReturnCtx(EE, mE), TE(mE, {
+             code: ME.too_small,
+             minimum: uE.value,
+             type: "number",
+             inclusive: uE.inclusive,
+             exact: !1,
+ ... (22 more added lines; see GitHub link above)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L1441-L1670` → after: `L1209-L1210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR1209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L1209-L1210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L1209-L1210) · [Before (L1441-L1670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L1441-L1670)

```diff
-     }
- 
-     function fN(ee, Pe, Ne, Me) {
-       const qe = (0, ue.P)(),
-         ye = {
-           ...CN(ee, Pe, Ne, Me),
-           renderWarned: String(qe)
-         },
-         Ye = `first view drew no whole terrain in ${we.e/1e3} s, ${Pe}${qe?", render warned":""}`;
-       return GP({
-         kind: "noTerrain",
-         code: "CORE-firstViewNoTerrain",
-         site: YP,
-         fatal: !1,
-         message: Ye,
-         details: ye
- ... (214 more removed lines; see GitHub link above)
+       gte(EE, mE) {
+         return this.setLimit("min", EE, !0, RE.toString(mE))
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L1672-L1782` → after: `L1212-L1213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR1212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L1212-L1213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L1212-L1213) · [Before (L1672-L1782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L1672-L1782)

```diff
-     }
- 
-     function xM(ee, Pe, Ne) {
-       const {
-         count: Me
-       } = QM("webgpu", ee, Pe, Ne);
-       void 0 !== Me && CP(Me)
-     }
-     const RM = {
-       samples: null,
-       sunShadows: null,
-       renderDistance: null
-     };
- 
-     function LM(ee) {
-       var Pe;
- ... (95 more removed lines; see GitHub link above)
+       gt(EE, mE) {
+         return this.setLimit("min", EE, !1, RE.toString(mE))
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L1784-L1851` → after: `L1215-L1216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR1215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L1215-L1216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L1215-L1216) · [Before (L1784-L1851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L1784-L1851)

```diff
-     };
- 
-     function HM(ee, Pe, Ne, Me) {
-       const {
-         site: qe,
-         prefix: ye,
-         name: Ye
-       } = uM[ee], {
-         stage: te,
-         error: le
-       } = Ne;
-       return GP({
-         kind: ee,
-         code: "decode" === te ? null === le ? `${ye}-decode` : `${ye}-trap` : le instanceof ne.c ? `${ye}-${le.status}` : `${ye}-network`,
-         site: qe,
-         fatal: !1,
- ... (52 more removed lines; see GitHub link above)
+       lte(EE, mE) {
+         return this.setLimit("max", EE, !0, RE.toString(mE))
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L1853-L1869` → after: `L1218-L1250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR1218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L1218-L1250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L1218-L1250) · [Before (L1853-L1869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L1853-L1869)

```diff
-     }
-     class te {
-       constructor(ee, Pe, Ne, Me) {
-         let ye = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {};
-         this.on = ee, this.signals = Pe, this.clock = Ne, this.onCeiling = Me, this.log = ye, this.joinedAt = null, this.viewed = !1, this.loadsReleased = !0, this.ceiling = void 0, this.target = null, this.lastStepAt = 0, this.lastLogAt = 0, this.stopCheck = null, this.queue = [ … [truncated]
-           this.queue.push((() => {
-             let Me;
-             try {
-               Me = ee()
-             } catch (qe) {
-               Me = Promise.reject(qe)
-             }
-             return Me.then(Pe, Ne)
-           })), this.pump()
-         })) : ee(), this.ceiling = ee ? {
-           ...qe
- ... (1 more removed lines; see GitHub link above)
+       lt(EE, mE) {
+         return this.setLimit("max", EE, !1, RE.toString(mE))
+       }
+       setLimit(EE, mE, XE, uE) {
+         return new Om({
+           ...this._def,
+           checks: [...this._def.checks, {
+             kind: EE,
+             value: mE,
+             inclusive: XE,
+             message: RE.toString(uE)
+           }]
+         })
+       }
+       _addCheck(EE) {
+         return new Om({
+ ... (17 more added lines; see GitHub link above)
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L1871-L1877` → after: `L1252-L1258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR1252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L1252-L1258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L1252-L1258) · [Before (L1871-L1877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L1871-L1877)

```diff
-       join() {
-         if (!this.on) return;
-         this.end(), this.joinedAt = this.clock.now(), this.viewed = !1, this.loadsReleased = !1, this.lastStepAt = this.joinedAt, this.rings = 0, this.lastLogAt = this.joinedAt, this.shedsAtJoin = this.signals.sheds(), this.shedLogged = !1, this.signals.resetBaseline();
-         const ee = this.reachableTarget();
-         this.setCeiling(null !== ee && le(qe, ee) ? null : {
-           ...qe
-         }), this.scheduleCheck(), this.log("holding the render distance and pacing loads")
+       negative(EE) {
+         return this._addCheck({
+           kind: "max",
+           value: 0,
+           inclusive: !1,
+           message: RE.toString(EE)
+         })
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L1879-L1880` → after: `L1260-L1266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR1260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L1260-L1266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L1260-L1266) · [Before (L1879-L1880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L1879-L1880)

```diff
-       view() {
-         null !== this.joinedAt && (this.viewed = !0)
+       nonpositive(EE) {
+         return this._addCheck({
+           kind: "max",
+           value: 0,
+           inclusive: !0,
+           message: RE.toString(EE)
+         })
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L1882-L1884` → after: `L1268-L1274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR1268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L1268-L1274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L1268-L1274) · [Before (L1882-L1884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L1882-L1884)

```diff
-       leave() {
-         let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         null !== this.joinedAt && (ee ? (this.endPacing(), this.held = !0, this.log(`${this.queue.length} waiting loads held: the core may be recycled`)) : this.end())
+       nonnegative(EE) {
+         return this._addCheck({
+           kind: "min",
+           value: 0,
+           inclusive: !0,
+           message: RE.toString(EE)
+         })
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L1886-L1887` → after: `L1276-L1281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR1276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L1276-L1281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L1276-L1281) · [Before (L1886-L1887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L1886-L1887)

```diff
-       releaseHeld() {
-         this.held && this.drainBacklog()
+       multipleOf(EE, mE) {
+         return this._addCheck({
+           kind: "multipleOf",
+           value: EE,
+           message: RE.toString(mE)
+         })
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L1889-L1892` → after: `L1283-L1287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR1283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L1283-L1287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L1283-L1287) · [Before (L1889-L1892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L1889-L1892)

```diff
-       setTarget(ee) {
-         this.target = {
-           ...ee
-         }
+       finite(EE) {
+         return this._addCheck({
+           kind: "finite",
+           message: RE.toString(EE)
+         })
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L1894-L1897` → after: `L1289-L1300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR1289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L1289-L1300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L1289-L1300) · [Before (L1894-L1897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L1894-L1897)

```diff
-       distanceCeiling() {
-         return null === this.ceiling ? null : {
-           ...this.ceiling
-         }
+       safe(EE) {
+         return this._addCheck({
+           kind: "min",
+           inclusive: !0,
+           value: Number.MIN_SAFE_INTEGER,
+           message: RE.toString(EE)
+         })._addCheck({
+           kind: "max",
+           inclusive: !0,
+           value: Number.MAX_SAFE_INTEGER,
+           message: RE.toString(EE)
+         })
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L1899-L1900` → after: `L1302-L1305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR1302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L1302-L1305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L1302-L1305) · [Before (L1899-L1900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L1899-L1900)

```diff
-       pacing() {
-         return null !== this.joinedAt && this.viewed && !this.loadsReleased
+       get minValue() {
+         let EE = null;
+         for (const mE of this._def.checks) "min" === mE.kind && (null === EE || mE.value > EE) && (EE = mE.value);
+         return EE
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L1902-L1903` → after: `L1307-L1310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR1307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L1307-L1310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L1307-L1310) · [Before (L1902-L1903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L1902-L1903)

```diff
-       get waiting() {
-         return this.queue.length
+       get maxValue() {
+         let EE = null;
+         for (const mE of this._def.checks) "max" === mE.kind && (null === EE || mE.value < EE) && (EE = mE.value);
+         return EE
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L1905-L1906` → after: `L1312-L1313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR1312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L1312-L1313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L1312-L1313) · [Before (L1905-L1906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L1905-L1906)

```diff
-       sessionStopped() {
-         this.queue.length > 0 && this.log(`${this.queue.length} waiting loads dropped: the session stopped`), this.queue.length = 0, this.held = !1, this.generation++, this.running = 0, this.draining = !1, this.pressureSince = null, this.cancelPump(), null !== this.joinedAt && th … [truncated]
+       get isInt() {
+         return !!this._def.checks.find((EE => "int" === EE.kind || "multipleOf" === EE.kind && DE.isInteger(EE.value)))
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L1908-L1935` → after: `L1315-L1320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR1315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L1315-L1320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L1315-L1320) · [Before (L1908-L1935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L1908-L1935)

```diff
-       sessionPace() {
-         const {
-           generation: ee
-         } = this;
-         return Pe => ee !== this.generation ? new Promise((() => {})) : this.pace(Pe)
-       }
-       check() {
-         if (null === this.joinedAt) return;
-         const ee = this.clock.now(),
-           Pe = ee - this.joinedAt,
-           Ne = Pe >= 36e4,
-           Me = Ne ? !this.gcHigh() : this.calm();
-         Pe >= 3e4 && this.signals.markBaseline(), ee - this.lastLogAt >= 3e4 && (this.lastLogAt = ee, this.logState(Pe)), !this.loadsReleased && Pe >= 18e4 && Me && (this.loadsReleased = !0, this.log(`loads paced no more, ${Math.round(Pe/1e3)} s after the join`), this.drainBacklo … [truncated]
-         const {
-           ceiling: qe
-         } = this, ye = this.reachableTarget(), Ye = this.signals.sheds() > this.shedsAtJoin;
- ... (12 more removed lines; see GitHub link above)
+       get isFinite() {
+         let EE = null,
+           mE = null;
+         for (const XE of this._def.checks) {
+           if ("finite" === XE.kind || "int" === XE.kind || "multipleOf" === XE.kind) return !0;
+           "min" === XE.kind ? (null === mE || XE.value > mE) && (mE = XE.value) : "max" === XE.kind && (null === EE || XE.value < EE) && (EE = XE.value)
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L1937-L1939` → after: `L1322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR1322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L1322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L1322) · [Before (L1937-L1939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L1937-L1939)

```diff
-         var se;
-         if (this.loadsReleased && (null === this.ceiling || Ye)) return this.log(`done ${Math.round(Pe/1e3)} s after the join: rings ${this.rings}`), null === (se = this.stopCheck) || void 0 === se || se.call(this), void(this.stopCheck = null);
-         this.scheduleCheck()
+         return Number.isFinite(mE) && Number.isFinite(EE)
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L1941-L1945` → after: `L1324-L1372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR1324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L1324-L1372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L1324-L1372) · [Before (L1941-L1945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L1941-L1945)

```diff
-       scheduleCheck() {
-         var ee;
-         null === (ee = this.stopCheck) || void 0 === ee || ee.call(this), this.stopCheck = this.clock.after(1e3, (() => {
-           this.stopCheck = null, this.check()
-         }))
+     }
+     Om.create = EE => new Om({
+       checks: [],
+       typeName: rm.ZodNumber,
+       coerce: (null === EE || void 0 === EE ? void 0 : EE.coerce) || !1,
+       ...WE(EE)
+     });
+     class pm extends xE {
+       constructor() {
+         super(...arguments), this.min = this.gte, this.max = this.lte
+       }
+       _parse(EE) {
+         this._def.coerce && (EE.data = BigInt(EE.data));
+         if (this._getType(EE) !== cE.bigint) {
+           const mE = this._getOrReturnCtx(EE);
+           return TE(mE, {
+ ... (33 more added lines; see GitHub link above)
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L1947-L1951` → after: `L1374-L1375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR1374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L1374-L1375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L1374-L1375) · [Before (L1947-L1951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L1947-L1951)

```diff
-       logState(ee) {
-         const Pe = this.signals.gc(),
-           Ne = this.signals.headroomBytes(),
-           qe = null === this.ceiling ? "none" : `[${this.ceiling.horizontal}, ${this.ceiling.vertical}]`;
-         this.log(`${Math.round(ee/1e3)} s: rings ${this.rings}, ceiling ${qe}, loads ${this.loadsReleased?"free":`paced (${this.waiting} waiting)`}, full GCs 30 s ${null===Pe?"-":Pe.full30s}${!0===(null===Pe||void 0===Pe?void 0:Pe.high)?" high":""}, headroom ` + (null === Ne ? "- … [truncated]
+       gte(EE, mE) {
+         return this.setLimit("min", EE, !0, RE.toString(mE))
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L1953-L1960` → after: `L1377-L1378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR1377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L1377-L1378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L1377-L1378) · [Before (L1953-L1960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L1953-L1960)

```diff
-       snapshot() {
-         var ee, Pe;
-         return null === this.joinedAt ? {} : {
-           rampS: Math.round((this.clock.now() - this.joinedAt) / 1e3),
-           rampRings: this.rings,
-           rampCeiling: null !== (ee = null === (Pe = this.ceiling) || void 0 === Pe ? void 0 : Pe.horizontal) && void 0 !== ee ? ee : -1,
-           rampPaced: this.pacing()
-         }
+       gt(EE, mE) {
+         return this.setLimit("min", EE, !1, RE.toString(mE))
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L1962-L1964` → after: `L1380-L1381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR1380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L1380-L1381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L1380-L1381) · [Before (L1962-L1964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L1962-L1964)

```diff
-       calm() {
-         const ee = this.signals.gc();
-         return null === ee || ee.full30s <= 1 && !ee.high
+       lte(EE, mE) {
+         return this.setLimit("max", EE, !0, RE.toString(mE))
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L1966-L1968` → after: `L1383-L1384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR1383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L1383-L1384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L1383-L1384) · [Before (L1966-L1968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L1966-L1968)

```diff
-       gcHigh() {
-         var ee;
-         return !0 === (null === (ee = this.signals.gc()) || void 0 === ee ? void 0 : ee.high)
+       lt(EE, mE) {
+         return this.setLimit("max", EE, !1, RE.toString(mE))
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L1970-L1972` → after: `L1386-L1394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR1386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L1386-L1394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L1386-L1394) · [Before (L1970-L1972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L1970-L1972)

```diff
-       setCeiling(ee) {
-         this.ceiling = ee, this.onCeiling(null === ee ? null : {
-           ...ee
+       setLimit(EE, mE, XE, uE) {
+         return new pm({
+           ...this._def,
+           checks: [...this._def.checks, {
+             kind: EE,
+             value: mE,
+             inclusive: XE,
+             message: RE.toString(uE)
+           }]
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L1975-L1976` → after: `L1397-L1401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR1397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L1397-L1401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L1397-L1401) · [Before (L1975-L1976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L1975-L1976)

```diff
-       end() {
-         this.endPacing(), this.drainBacklog()
+       _addCheck(EE) {
+         return new pm({
+           ...this._def,
+           checks: [...this._def.checks, EE]
+         })
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L1978-L1981` → after: `L1403-L1408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR1403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L1403-L1408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L1403-L1408) · [Before (L1978-L1981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L1978-L1981)

```diff
-       endPacing() {
-         var ee, Pe, Ne;
-         this.joinedAt = null, this.viewed = !1, this.loadsReleased = !0, null === (ee = this.stopCheck) || void 0 === ee || ee.call(this), this.stopCheck = null, null !== this.ceiling && (Pe = this.ceiling, Ne = qe, Pe.horizontal === Ne.horizontal && Pe.vertical === Ne.vertical)  … [truncated]
-           ...qe
+       positive(EE) {
+         return this._addCheck({
+           kind: "min",
+           value: BigInt(0),
+           inclusive: !1,
+           message: RE.toString(EE)
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L1984-L2005` → after: `L1411-L1417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR1411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L1411-L1417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L1411-L1417) · [Before (L1984-L2005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L1984-L2005)

```diff
-       drainBacklog() {
-         this.held = !1, this.draining = this.queue.length > 0, this.pump()
-       }
-       reachableTarget() {
-         return null === this.target ? null : this.signals.reachable(this.target)
-       }
-       pump() {
-         if (this.cancelPump(), this.held) return;
-         const ee = this.pacing() || this.draining;
-         for (; this.queue.length > 0 && (!ee || 0 === this.running);) {
-           if (this.pacing() && !this.calm()) {
-             const ee = this.clock.now();
-             if (this.pressureSince ??= ee, ee - this.pressureSince < 3e3) return void(this.stopPump = this.clock.after(250, (() => {
-               this.stopPump = null, this.pump()
-             })))
-           }
- ... (6 more removed lines; see GitHub link above)
+       negative(EE) {
+         return this._addCheck({
+           kind: "max",
+           value: BigInt(0),
+           inclusive: !1,
+           message: RE.toString(EE)
+         })
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L2007-L2009` → after: `L1419-L1425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR1419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L1419-L1425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L1419-L1425) · [Before (L2007-L2009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L2007-L2009)

```diff
-       cancelPump() {
-         var ee;
-         null === (ee = this.stopPump) || void 0 === ee || ee.call(this), this.stopPump = null
+       nonpositive(EE) {
+         return this._addCheck({
+           kind: "max",
+           value: BigInt(0),
+           inclusive: !0,
+           message: RE.toString(EE)
+         })
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L2011-L2022` → after: `L1427-L1450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR1427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L1427-L1450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L1427-L1450) · [Before (L2011-L2022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L2011-L2022)

```diff
-       start(ee) {
-         this.running++;
-         const {
-           generation: Pe
-         } = this;
-         let Ne = !1,
-           Me = null;
-         const qe = () => {
-           var ee;
-           Ne || (Ne = !0, null === (ee = Me) || void 0 === ee || ee(), Pe === this.generation && (this.running--, this.pump()))
-         };
-         Me = this.clock.after(1e4, qe), ee().finally(qe)
+       nonnegative(EE) {
+         return this._addCheck({
+           kind: "min",
+           value: BigInt(0),
+           inclusive: !0,
+           message: RE.toString(EE)
+         })
+       }
+       multipleOf(EE, mE) {
+         return this._addCheck({
+           kind: "multipleOf",
+           value: EE,
+           message: RE.toString(mE)
+         })
+       }
+       get minValue() {
+ ... (8 more added lines; see GitHub link above)
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L2025-L2027` → after: `L1453-L1474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR1453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L1453-L1474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L1453-L1474) · [Before (L2025-L2027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L2025-L2027)

```diff
- 
-     function le(ee, Pe) {
-       return Pe.horizontal <= ee.horizontal && Pe.vertical <= ee.vertical
+     pm.create = EE => {
+       var mE;
+       return new pm({
+         checks: [],
+         typeName: rm.ZodBigInt,
+         coerce: null !== (mE = null === EE || void 0 === EE ? void 0 : EE.coerce) && void 0 !== mE && mE,
+         ...WE(EE)
+       })
+     };
+     class lm extends xE {
+       _parse(EE) {
+         this._def.coerce && (EE.data = Boolean(EE.data));
+         if (this._getType(EE) !== cE.boolean) {
+           const mE = this._getOrReturnCtx(EE);
+           return TE(mE, {
+             code: ME.invalid_type,
+ ... (6 more added lines; see GitHub link above)
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L2029-L2035` → after: `L1476-L1479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR1476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L1476-L1479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L1476-L1479) · [Before (L2029-L2035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L2029-L2035)

```diff
-   },
-   41482: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       c: () => te,
-       e: () => qe,
-       f: () => Ye,
-       j: () => le
+     lm.create = EE => new lm({
+       typeName: rm.ZodBoolean,
+       coerce: (null === EE || void 0 === EE ? void 0 : EE.coerce) || !1,
+       ...WE(EE)
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L2037-L2047` → after: `L1481-L1517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR1481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L1481-L1517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L1481-L1517) · [Before (L2037-L2047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L2037-L2047)

```diff
-     var Me = Ne(7850);
-     const qe = 3e4,
-       ye = 900;
- 
-     function Ye(ee, Pe) {
-       const Ne = null === ee ? 0 : Pe - ee;
-       return Ne <= ye ? Ne : 0
-     }
-     class te {
-       constructor(ee) {
-         this.Tx = ee, this.waitedMs = 0, this.lastMs = null
+     class Um extends xE {
+       _parse(EE) {
+         this._def.coerce && (EE.data = new Date(EE.data));
+         if (this._getType(EE) !== cE.date) {
+           const mE = this._getOrReturnCtx(EE);
+           return TE(mE, {
+             code: ME.invalid_type,
+             expected: cE.date,
+             received: mE.parsedType
+           }), bE
+         }
+         if (isNaN(EE.data.getTime())) {
+           return TE(this._getOrReturnCtx(EE), {
+             code: ME.invalid_date
+           }), bE
+         }
+ ... (21 more added lines; see GitHub link above)
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L2049-L2050` → after: `L1519-L1547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR1519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L1519-L1547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L1519-L1547) · [Before (L2049-L2050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L2049-L2050)

```diff
-       frame(ee, Pe) {
-         return !!Pe || (this.waitedMs += Ye(this.lastMs, ee), this.lastMs = ee, !(this.waitedMs < qe) && (this.Tx(), !0))
+       _addCheck(EE) {
+         return new Um({
+           ...this._def,
+           checks: [...this._def.checks, EE]
+         })
+       }
+       min(EE, mE) {
+         return this._addCheck({
+           kind: "min",
+           value: EE.getTime(),
+           message: RE.toString(mE)
+         })
+       }
+       max(EE, mE) {
+         return this._addCheck({
+           kind: "max",
+ ... (13 more added lines; see GitHub link above)
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L2053-L2064` → after: `L1550-L1554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR1550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L1550-L1554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L1550-L1554) · [Before (L2053-L2064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L2053-L2064)

```diff
- 
-     function le(ee, Pe) {
-       return 0 === (ee & Me.Z.ChunkRequested) ? "no_chunk_request" : 0 === (ee & Me.Z.ChunkStored) ? "chunk_not_stored" : 0 === (ee & Me.Z.MeshLanded) ? "not_meshed" : null === Pe ? "no_frame_drawn" : 0 === Pe.terrainParts ? "no_terrain_parts" : Pe.terrainCompiling > 0 ? "terrain … [truncated]
-     }
-   },
-   41478: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       b: () => le,
-       c: () => Ye,
-       d: () => xe,
-       e: () => Qe,
-       g: () => se
+     Um.create = EE => new Um({
+       checks: [],
+       coerce: (null === EE || void 0 === EE ? void 0 : EE.coerce) || !1,
+       typeName: rm.ZodDate,
+       ...WE(EE)
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L2066-L2127` → after: `L1556-L1564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR1556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L1556-L1564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L1556-L1564) · [Before (L2066-L2127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L2066-L2127)

```diff
-     var Me = Ne(916),
-       qe = Ne(41482);
-     const ye = ["view", "startup", "skipped"];
- 
-     function Ye(ee) {
-       let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ee;
-       return 0 === ee.clientWidth || 0 === ee.clientHeight || 0 === Pe.width || 0 === Pe.height
-     }
- 
-     function te(ee) {
-       if (null === ee) return "none";
-       const [Pe, Ne, Me, qe] = ee, ye = [
-         ["link", Pe],
-         ["terrain", Ne],
-         ["held", Me],
-         ["other", qe]
- ... (46 more removed lines; see GitHub link above)
+     class Dm extends xE {
+       _parse(EE) {
+         if (this._getType(EE) !== cE.symbol) {
+           const mE = this._getOrReturnCtx(EE);
+           return TE(mE, {
+             code: ME.invalid_type,
+             expected: cE.symbol,
+             received: mE.parsedType
+           }), bE
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L2131-L2157` → after: `L1569-L1583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR1569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L1569-L1583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L1569-L1583) · [Before (L2131-L2157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L2131-L2157)

```diff
- 
-     function se(ee) {
-       return ee < 5e3 ? "brief" : ee < 15e3 ? "short" : ee < 6e4 ? "long" : "very_long"
-     }
- 
-     function Qe(ee, Pe) {
-       var Ne, Me;
-       const qe = [...null === ee.page ? [] : ee.page.split(" "), ...ye.filter((Pe => ee.undrawn[Pe] > 0)).map((ee => `undrawn:${ee}`)), ...Pe.canvasEmpty ? ["canvas:empty"] : []];
-       return xe([
-         ["", `first view unshown, ${Pe.cause}, ended ${ee.end}`],
-         [", ", 0 === ee.visibleMs ? "visible none" : `visible ${se(ee.visibleMs)}`],
-         [", ", 0 === ee.frames ? "no frames" : `drew ${se(ee.drawnMs)}`], ...qe.map(((ee, Pe) => [0 === Pe ? ", " : " ", ee])), [", ", `waited ${se(ee.waitedMs)}`],
-         [", ", Pe.bound ? "bound" : "unbound"], ...Pe.preload ? [
-           [", ", "preload"]
-         ] : [],
-         [", ", Pe.startupLoaded ? "startup in" : "startup out"],
- ... (11 more removed lines; see GitHub link above)
+     Dm.create = EE => new Dm({
+       typeName: rm.ZodSymbol,
+       ...WE(EE)
+     });
+     class qm extends xE {
+       _parse(EE) {
+         if (this._getType(EE) !== cE.undefined) {
+           const mE = this._getOrReturnCtx(EE);
+           return TE(mE, {
+             code: ME.invalid_type,
+             expected: cE.undefined,
+             received: mE.parsedType
+           }), bE
+         }
+         return hE(EE.data)
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L2161-L2172` → after: `L1586-L1588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR1586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L1586-L1588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L1586-L1588) · [Before (L2161-L2172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L2161-L2172)

```diff
-   },
-   41496: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       d: () => Me,
-       f: () => He,
-       i: () => he,
-       j: () => ue,
-       k: () => Re,
-       l: () => Le,
-       n: () => Qe,
-       o: () => xe,
-       r: () => me
+     qm.create = EE => new qm({
+       typeName: rm.ZodUndefined,
+       ...WE(EE)
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L2174-L2178` → after: `L1590-L1600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR1590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L1590-L1600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L1590-L1600) · [Before (L2174-L2178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L2174-L2178)

```diff
-     class Me extends Error {
-       constructor(ee) {
-         super(`the join's code did not load: ${ee instanceof Error?ee.message:String(ee)}`, {
-           cause: ee
-         }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === ee || void 0 === ee ? void 0 : ee.request
+     class Cm extends xE {
+       _parse(EE) {
+         if (this._getType(EE) !== cE.null) {
+           const mE = this._getOrReturnCtx(EE);
+           return TE(mE, {
+             code: ME.invalid_type,
+             expected: cE.null,
+             received: mE.parsedType
+           }), bE
+         }
+         return hE(EE.data)
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L2181-L2191` → after: `L1603-L1609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR1603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L1603-L1609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L1603-L1609) · [Before (L2181-L2191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L2181-L2191)

```diff
-     let qe = null,
-       ye = null,
-       Ye = null;
-     const te = [];
-     let le = null;
- 
-     function se(ee, Pe) {
-       try {
-         ee(Pe)
-       } catch (Ne) {
-         console.error("[bloxd-wasm-client] the game chunk's listener failed", Ne)
+     Cm.create = EE => new Cm({
+       typeName: rm.ZodNull,
+       ...WE(EE)
+     });
+     class Im extends xE {
+       constructor() {
+         super(...arguments), this._any = !0
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L2193-L2217` → after: `L1611-L1612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR1611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L1611-L1612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L1611-L1612) · [Before (L2193-L2217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L2193-L2217)

```diff
-     }
- 
-     function Qe() {
-       return le
-     }
- 
-     function xe(ee) {
-       null === le ? te.push(ee) : se(ee, le)
-     }
- 
-     function Re(ee) {
-       return qe ??= Promise.all([Ne.e(104), Ne.e(139), Ne.e(219), Ne.e(110), Ne.e(260), Ne.e(296), Ne.e(137), Ne.e(315), Ne.e(132), Ne.e(351), Ne.e(294), Ne.e(352), Ne.e(115), Ne.e(116), Ne.e(264), Ne.e(61), Ne.e(128), Ne.e(363), Ne.e(337), Ne.e(354), Ne.e(168), Ne.e(314), Ne.e(3 … [truncated]
-         Pe.loadAudio(ee), le = Pe;
-         for (const ee of te.splice(0)) se(ee, Pe);
-         return Pe
-       })).catch((ee => {
- ... (9 more removed lines; see GitHub link above)
+       _parse(EE) {
+         return hE(EE.data)
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L2220-L2224` → after: `L1615-L1624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR1615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L1615-L1624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L1615-L1624) · [Before (L2220-L2224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L2220-L2224)

```diff
- 
-     function me(ee, Pe) {
-       ye = {
-         running: ee,
-         shell: Pe
+     Im.create = EE => new Im({
+       typeName: rm.ZodAny,
+       ...WE(EE)
+     });
+     class cm extends xE {
+       constructor() {
+         super(...arguments), this._unknown = !0
+       }
+       _parse(EE) {
+         return hE(EE.data)
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L2227-L2244` → after: `L1627-L1656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR1627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L1627-L1656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L1627-L1656) · [Before (L2227-L2244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L2227-L2244)

```diff
- 
-     function he() {
-       return Ye
-     }
-     async function ue(ee) {
-       const Pe = ye;
-       if ((null === Pe || void 0 === Pe ? void 0 : Pe.running) !== ee) throw new Error("the core's session has ended");
-       const Ne = await Re(Pe.shell.audio).catch((ee => {
-         throw new Me(ee)
-       }));
-       if (null !== Ye) return Ye;
-       if (ye !== Pe || ee.isStopped) throw new Error("the core stopped while the game code loaded");
-       if (Ye = Ne.startGameHost(ee, Pe.shell), null === Ye) throw new Error("the core's shared tables didn't read, so the game can't start");
-       return Ye
-     }
- 
- ... (2 more removed lines; see GitHub link above)
+     cm.create = EE => new cm({
+       typeName: rm.ZodUnknown,
+       ...WE(EE)
+     });
+     class Lm extends xE {
+       _parse(EE) {
+         const mE = this._getOrReturnCtx(EE);
+         return TE(mE, {
+           code: ME.invalid_type,
+           expected: cE.never,
+           received: mE.parsedType
+         }), bE
+       }
+     }
+     Lm.create = EE => new Lm({
+       typeName: rm.ZodNever,
+ ... (14 more added lines; see GitHub link above)
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L2246-L2258` → after: `L1658-L1660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR1658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L1658-L1660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L1658-L1660) · [Before (L2246-L2258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L2246-L2258)

```diff
-   },
-   41503: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       d: () => se,
-       f: () => ye,
-       h: () => Ye,
-       k: () => qe,
-       o: () => Le,
-       r: () => Qe,
-       s: () => le,
-       v: () => Re,
-       x: () => xe,
-       y: () => te
+     Mm.create = EE => new Mm({
+       typeName: rm.ZodVoid,
+       ...WE(EE)
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L2260-L2263` → after: `L1662-L1737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR1662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L1662-L1737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L1662-L1737) · [Before (L2260-L2263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L2260-L2263)

```diff
-     var Me = Ne(2506);
-     const qe = new Uint8Array([12]),
-       ye = 2e3,
-       Ye = 257;
+     class em extends xE {
+       _parse(EE) {
+         const {
+           ctx: mE,
+           status: XE
+         } = this._processInputParams(EE), uE = this._def;
+         if (mE.parsedType !== cE.array) return TE(mE, {
+           code: ME.invalid_type,
+           expected: cE.array,
+           received: mE.parsedType
+         }), bE;
+         if (null !== uE.exactLength) {
+           const EE = mE.data.length > uE.exactLength.value,
+             OE = mE.data.length < uE.exactLength.value;
+           (EE || OE) && (TE(mE, {
+             code: EE ? ME.too_big : ME.too_small,
+ ... (60 more added lines; see GitHub link above)
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L2266-L2269` → after: `L1740-L1764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR1740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L1740-L1764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L1740-L1764) · [Before (L2266-L2269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L2266-L2269)

```diff
-       const Pe = new Uint8Array(4);
-       return new DataView(Pe.buffer).setUint32(0, ee, !0), Pe
-     }
-     class le extends Error {
+       if (EE instanceof Pm) {
+         const mE = {};
+         for (const XE in EE.shape) {
+           const uE = EE.shape[XE];
+           mE[XE] = gm.create(Am(uE))
+         }
+         return new Pm({
+           ...EE._def,
+           shape: () => mE
+         })
+       }
+       return EE instanceof em ? new em({
+         ...EE._def,
+         type: Am(EE.element)
+       }) : EE instanceof gm ? gm.create(Am(EE.unwrap())) : EE instanceof Wm ? Wm.create(Am(EE.unwrap())) : EE instanceof Hm ? Hm.create(EE.items.map((EE => Am(EE)))) : EE
+     }
+ ... (9 more added lines; see GitHub link above)
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L2271` → after: `L1766-L1775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR1766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L1766-L1775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L1766-L1775) · [Before (L2271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L2271)

```diff
-         super("the game was left while it reconnected"), this.name = "AbortError"
+         super(...arguments), this._cached = null, this.nonstrict = this.passthrough, this.augment = this.extend
+       }
+       _getCached() {
+         if (null !== this._cached) return this._cached;
+         const EE = this._def.shape(),
+           mE = DE.objectKeys(EE);
+         return this._cached = {
+           shape: EE,
+           keys: mE
+         }
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L2273-L2279` → after: `L1777-L1872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR1777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L1777-L1872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L1777-L1872) · [Before (L2273-L2279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L2273-L2279)

```diff
-     }
-     class se extends Error {
-       constructor(ee, Pe) {
-         let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
-           Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
-           qe = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
-         super(ee), this.stage = Pe, this.code = Ne, this.serverText = Me, this.socketOpened = qe, this.name = "JoinError"
+       _parse(EE) {
+         if (this._getType(EE) !== cE.object) {
+           const mE = this._getOrReturnCtx(EE);
+           return TE(mE, {
+             code: ME.invalid_type,
+             expected: cE.object,
+             received: mE.parsedType
+           }), bE
+         }
+         const {
+           status: mE,
+           ctx: XE
+         } = this._processInputParams(EE), {
+           shape: uE,
+           keys: OE
+         } = this._getCached(), pE = [];
+ ... (80 more added lines; see GitHub link above)
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L2281-L2284` → after: `L1874-L1878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR1874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L1874-L1878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L1874-L1878) · [Before (L2281-L2284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L2281-L2284)

```diff
-     }
-     class Qe extends Error {
-       constructor(ee) {
-         super(ee), this.final = !0, this.name = "ResumeRefusedError"
+       strip() {
+         return new Pm({
+           ...this._def,
+           unknownKeys: "strip"
+         })
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L2286-L2291` → after: `L1880-L1884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR1880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L1880-L1884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L1880-L1884) · [Before (L2286-L2291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L2286-L2291)

```diff
-     }
-     class xe extends Error {
-       constructor(ee) {
-         super((0, Me.d)(ee), {
-           cause: ee
-         }), this.name = "TrafficCheckError"
+       passthrough() {
+         return new Pm({
+           ...this._def,
+           unknownKeys: "passthrough"
+         })
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L2293-L2299` → after: `L1886-L2050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR1886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L1886-L2050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L1886-L2050) · [Before (L2293-L2299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L2293-L2299)

```diff
-     }
-     class Re extends Error {
-       constructor(ee, Pe, Ne) {
-         let Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
-         super(ee, {
-           cause: Ne
-         }), this.networkLost = Pe, this.httpStatus = Me, this.name = "SeatRequestError"
+       extend(EE) {
+         return new Pm({
+           ...this._def,
+           shape: () => ({
+             ...this._def.shape(),
+             ...EE
+           })
+         })
+       }
+       merge(EE) {
+         return new Pm({
+           unknownKeys: EE._def.unknownKeys,
+           catchall: EE._def.catchall,
+           shape: () => ({
+             ...this._def.shape(),
+             ...EE._def.shape()
+ ... (149 more added lines; see GitHub link above)
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L2302-L2305` → after: `L2053-L2111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR2053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L2053-L2111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L2053-L2111) · [Before (L2302-L2305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L2302-L2305)

```diff
-     class Le extends Error {
-       constructor(ee, Pe) {
-         let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-         super(ee), this.code = Pe, this.serverText = Ne, this.name = "MatchmakeError"
+     om.create = (EE, mE) => new om({
+       options: EE,
+       typeName: rm.ZodUnion,
+       ...WE(mE)
+     });
+     const Jm = EE => EE instanceof Sm ? Jm(EE.schema) : EE instanceof Km ? Jm(EE.innerType()) : EE instanceof im ? [EE.value] : EE instanceof Rm ? EE.options : EE instanceof Bm ? DE.objectValues(EE.enum) : EE instanceof xm ? Jm(EE._def.innerType) : EE instanceof qm ? [void 0] : E … [truncated]
+     class Tm extends xE {
+       _parse(EE) {
+         const {
+           ctx: mE
+         } = this._processInputParams(EE);
+         if (mE.parsedType !== cE.object) return TE(mE, {
+           code: ME.invalid_type,
+           expected: cE.object,
+           received: mE.parsedType
+         }), bE;
+ ... (43 more added lines; see GitHub link above)
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L2332-L2334` → after: `L2116-L2120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR2116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L2116-L2120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L2116-L2120) · [Before (L2332-L2334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L2332-L2334)

```diff
-       if (ee instanceof Ye.d) return {
-         at: le[Pe],
-         code: 0
+       const XE = LE(EE),
+         uE = LE(mE);
+       if (EE === mE) return {
+         valid: !0,
+         data: EE
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L2336-L2340` → after: `L2122-L2160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR2122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L2122-L2160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L2122-L2160) · [Before (L2336-L2340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L2336-L2340)

```diff
-       const Ne = (0, ye.d)(ee),
-         Me = "number" === typeof Ne ? Ne : 0;
-       return null !== (0, te.i)(Me).name ? {
-         at: "refused",
-         code: Me
+       if (XE === cE.object && uE === cE.object) {
+         const XE = DE.objectKeys(mE),
+           uE = DE.objectKeys(EE).filter((EE => -1 !== XE.indexOf(EE))),
+           OE = {
+             ...EE,
+             ...mE
+           };
+         for (const pE of uE) {
+           const XE = ym(EE[pE], mE[pE]);
+           if (!XE.valid) return {
+             valid: !1
+           };
+           OE[pE] = XE.data
+         }
+         return {
+           valid: !0,
+ ... (23 more added lines; see GitHub link above)
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L2342-L2343` → after: `L2162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR2162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L2162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L2162) · [Before (L2342-L2343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L2342-L2343)

```diff
-         at: se[Pe],
-         code: Me
+         valid: !1
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L2346-L2356` → after: `L2165-L2199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR2165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L2165-L2199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L2165-L2199) · [Before (L2346-L2356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L2346-L2356)

```diff
-     var xe = Ne(41503),
-       Re = Ne(41522);
-     const Le = "seat reservation expired.",
-       me = "early_leave";
- 
-     function he(ee) {
-       if (ee instanceof Ye.d) return "expected";
-       if (ee instanceof xe.v) return ee.networkLost ? "expected" : "unrecognised";
-       if (ee instanceof xe.d) {
-         if ("closed" === ee.stage && (0 === ee.code || (0, qe.f)(ee.code))) return "expected";
-         if ("roomError" === ee.stage && (ee.serverText === Le || ee.serverText === me)) return "expected"
+     class bm extends xE {
+       _parse(EE) {
+         const {
+           status: mE,
+           ctx: XE
+         } = this._processInputParams(EE), uE = (EE, uE) => {
+           if (jE(EE) || jE(uE)) return bE;
+           const OE = ym(EE.value, uE.value);
+           return OE.valid ? ((zE(EE) || zE(uE)) && mE.JF(), {
+             status: mE.value,
+             value: OE.data
+           }) : (TE(XE, {
+             code: ME.invalid_intersection_types
+           }), bE)
+         };
+         return XE.common.async ? Promise.all([this._def.left._parseAsync({
+ ... (19 more added lines; see GitHub link above)
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L2360-L2429` → after: `L2202-L2206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR2202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L2202-L2206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L2202-L2206) · [Before (L2360-L2429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L2360-L2429)

```diff
- 
-     function ue(ee) {
-       return ee instanceof Ye.d ? "timedOut" : "expected" !== he(ee) || (0, Me.g)(ee) || ee instanceof xe.d && 1001 === ee.code ? void 0 : "failed"
-     }
- 
-     function He(ee) {
-       return ee instanceof xe.d && "attach" !== ee.stage ? Qe(ee, "closed" !== ee.stage || ee.socketOpened ? "socket" : "socket_unopened") : ee instanceof xe.v ? {
-         at: "seat_lost",
-         code: ee.httpStatus
-       } : ee instanceof xe.o || ee instanceof Ye.d ? Qe(ee, ee instanceof Ye.d ? ee.leg : "seat") : void 0
-     }
-   },
-   41530: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       c: () => Qe,
-       g: () => Re,
- ... (54 more removed lines; see GitHub link above)
+     bm.create = (EE, mE, XE) => new bm({
+       left: EE,
+       right: mE,
+       typeName: rm.ZodIntersection,
+       ...WE(XE)
```

#### 113. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L2431-L2442` → after: `L2208-L2246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR2208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L2208-L2246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L2208-L2246) · [Before (L2431-L2442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L2431-L2442)

```diff
-     var Me = Ne(3402),
-       qe = Ne(7847),
-       ye = Ne(41545),
-       Ye = Ne(41553),
-       te = Ne(41555),
-       le = Ne(41100);
-     const se = 395,
-       Qe = 2147483648,
-       xe = new Uint8Array(0);
-     class Re extends Error {
-       constructor() {
-         super(...arguments), this.name = "ModelRingError"
+     class Hm extends xE {
+       _parse(EE) {
+         const {
+           status: mE,
+           ctx: XE
+         } = this._processInputParams(EE);
+         if (XE.parsedType !== cE.array) return TE(XE, {
+           code: ME.invalid_type,
+           expected: cE.array,
+           received: XE.parsedType
+         }), bE;
+         if (XE.data.length < this._def.items.length) return TE(XE, {
+           code: ME.too_small,
+           minimum: this._def.items.length,
+           inclusive: !0,
+           exact: !1,
+ ... (23 more added lines; see GitHub link above)
```

#### 114. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L2445-L2447` → after: `L2249-L2299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR2249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L2249-L2299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L2249-L2299) · [Before (L2445-L2447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L2445-L2447)

```diff
-     class Le extends Error {
-       constructor() {
-         super(...arguments), this.name = "ModelPackRefusedError"
+     Hm.create = (EE, mE) => {
+       if (!Array.isArray(EE)) throw new Error("You must pass an array of schemas to z.tuple([ ... ])");
+       return new Hm({
+         items: EE,
+         typeName: rm.ZodTuple,
+         rest: null,
+         ...WE(mE)
+       })
+     };
+     class hm extends xE {
+       get keySchema() {
+         return this._def.keyType
+       }
+       get valueSchema() {
+         return this._def.valueType
+       }
+ ... (35 more added lines; see GitHub link above)
```

#### 115. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L2450-L2522` → after: `L2302-L2304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR2302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L2302-L2304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L2302-L2304) · [Before (L2450-L2522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L2450-L2522)

```diff
-     class me {
-       constructor(ee, Pe, Ne) {
-         var Me, qe, te, le, se;
-         let Qe = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
-         this.files = ee, this.onFailure = Ne, this.ready = [], this.pending = new Map, this.written = new Map, this.drawn = new Map, this.undrawn = new Set, this.Ax = new Map, this.keptTotal = 0, this.refusedPack = new Map, this.startupLeft = void 0, this.fetchFile = void 0, this … [truncated]
-         const xe = null !== (Me = Qe.pace) && void 0 !== Me ? Me : ye.f,
-           Re = null !== (qe = Qe.fetchFile) && void 0 !== qe ? qe : ee => (0, Ye.i)(ee);
-         this.fetchFile = ee => xe((() => Re(ee))), this.build = (ee, Ne) => xe((() => Pe(ee, Ne))), this.onWritten = null !== (te = Qe.onWritten) && void 0 !== te ? te : null, this.onTaken = null !== (le = Qe.onTaken) && void 0 !== le ? le : null, this.onPackFileFailed = null !== … [truncated]
-         for (const ye of ee.startup) this.request(ye)
-       }
-       get startupDone() {
-         return 0 === this.startupLeft.size
-       }
-       get waiting() {
-         return this.ready.length
-       }
- ... (57 more removed lines; see GitHub link above)
+     class jm extends xE {
+       get keySchema() {
+         return this._def.keyType
```

#### 116. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L2524-L2528` → after: `L2306-L2307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR2306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L2306-L2307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L2306-L2307) · [Before (L2524-L2528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L2524-L2528)

```diff
-       taken(ee, Pe) {
-         const Ne = new Set,
-           Me = new Set;
-         for (const qe of Array.from(Pe)) 0 === (qe & Qe) ? Ne.add(qe) : Me.add((qe & ~Qe) >>> 0);
-         for (const [qe, ye] of this.written) ye.seq > ee || (this.written.delete(qe), Ne.has(ye.seq) ? this.refusedFile(qe, ye) : this.takenFile(qe, ye, !ye.empty && !Me.has(ye.seq)))
+       get valueSchema() {
+         return this._def.valueType
```

#### 117. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L2530` → after: `L2309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR2309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L2309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L2309) · [Before (L2530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L2530)

```diff
-       takenFile(ee, Pe, Ne) {
+       _parse(EE) {
```

#### 118. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L2532-L2540` → after: `L2311-L2352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR2311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L2311-L2352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L2311-L2352) · [Before (L2532-L2540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L2532-L2540)

```diff
-           attempt: Me
-         } = Pe;
-         if (Ne) {
-           var qe;
-           this.drawn.set(ee, Pe.url), this.undrawn.delete(ee), void 0 !== Me.inPlaceOf ? this.refusedPack.set(ee, Me.inPlaceOf) : Me.held || this.refusedPack.delete(ee), null === (qe = this.onTaken) || void 0 === qe || qe.call(this, ee, !0);
-           const Ne = this.pending.get(ee);
-           if (!0 === (null === Ne || void 0 === Ne ? void 0 : Ne.held) && Ne.url !== Pe.url) {
-             const Ne = this.bx(ee, !0);
-             Ne.held = !0, Ne.recheck = !0, this.fetch(ee, Ne, Pe.url)
+           status: mE,
+           ctx: XE
+         } = this._processInputParams(EE);
+         if (XE.parsedType !== cE.map) return TE(XE, {
+           code: ME.invalid_type,
+           expected: cE.map,
+           received: XE.parsedType
+         }), bE;
+         const uE = this._def.keyType,
+           OE = this._def.valueType,
+           pE = [...XE.data.entries()].map(((EE, mE) => {
+             let [pE, lE] = EE;
+             return {
+               key: uE._parse(new KE(XE, pE, XE.path, [mE, "key"])),
+               value: OE._parse(new KE(XE, lE, XE.path, [mE, "value"]))
+             }
+ ... (26 more added lines; see GitHub link above)
```

#### 119. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L2554-L2560` → after: `L2356-L2401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR2356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L2356-L2401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L2356-L2401) · [Before (L2554-L2560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L2554-L2560)

```diff
-       async afterRefusal(ee, Pe, Ne) {
-         var Me;
-         let qe;
-         try {
-           qe = await this.wanted(ee)
-         } catch (ye) {
-           return void(this.pending.get(ee) === Pe && this.giveUp(ee, Pe, Ne, ye))
+     }
+     jm.create = (EE, mE, XE) => new jm({
+       valueType: mE,
+       keyType: EE,
+       typeName: rm.ZodMap,
+       ...WE(XE)
+     });
+     class zm extends xE {
+       _parse(EE) {
+         const {
+           status: mE,
+           ctx: XE
+         } = this._processInputParams(EE);
+         if (XE.parsedType !== cE.set) return TE(XE, {
+           code: ME.invalid_type,
+           expected: cE.set,
+ ... (30 more added lines; see GitHub link above)
```

#### 120. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L2562` → after: `L2403-L2413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR2403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L2403-L2413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L2403-L2413) · [Before (L2562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L2562)

```diff
-         this.pending.get(ee) === Pe && (qe.inPlaceOf !== Ne ? Pe.ask || (null !== (Me = qe.url) && void 0 !== Me ? Me : void 0) !== this.drawn.get(ee) ? this.fetch(ee, Pe, qe.url, qe.inPlaceOf) : this.pending.delete(ee) : this.fallBack(ee, Pe, Ne, he(Ne)))
+         const lE = [...XE.data.values()].map(((EE, mE) => OE._parse(new KE(XE, EE, XE.path, mE))));
+         return XE.common.async ? Promise.all(lE).then((EE => pE(EE))) : pE(lE)
+       }
+       min(EE, mE) {
+         return new zm({
+           ...this._def,
+           minSize: {
+             value: EE,
+             message: RE.toString(mE)
+           }
+         })
```

#### 121. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L2564-L2574` → after: `L2415-L2422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR2415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L2415-L2422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L2415-L2422) · [Before (L2564-L2574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L2564-L2574)

```diff
-       bx(ee, Pe) {
-         const Ne = {
-           url: void 0,
-           ask: Pe,
-           held: !1,
-           recheck: !1,
-           inPlaceOf: void 0
-         };
-         this.pending.set(ee, Ne);
-         for (let Me = this.ready.length - 1; Me >= 0; Me--) this.ready[Me].file === ee && this.ready.splice(Me, 1);
-         return Ne
+       max(EE, mE) {
+         return new zm({
+           ...this._def,
+           maxSize: {
+             value: EE,
+             message: RE.toString(mE)
+           }
+         })
```

#### 122. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L2576-L2584` → after: `L2424-L2425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR2424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L2424-L2425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L2424-L2425) · [Before (L2576-L2584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L2576-L2584)

```diff
-       async wanted(ee) {
-         const Pe = await this.files.url(ee);
-         return null !== Pe && this.refusedPack.get(ee) === Pe ? {
-           url: await this.files.shippedUrl(ee),
-           inPlaceOf: Pe
-         } : {
-           url: Pe,
-           inPlaceOf: void 0
-         }
+       size(EE, mE) {
+         return this.min(EE, mE).max(EE, mE)
```

#### 123. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L2586-L2633` → after: `L2427-L2428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR2427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L2427-L2428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L2427-L2428) · [Before (L2586-L2633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L2586-L2633)

```diff
-       fetchWanted(ee, Pe) {
-         const Ne = this.files.url(ee);
-         Ne instanceof Promise ? Ne.then((Ne => {
-           this.fetchFound(ee, Pe, Ne)
-         }), (Ne => {
-           this.pending.get(ee) === Pe && this.giveUp(ee, Pe, "", Ne)
-         })) : this.fetchFound(ee, Pe, Ne)
-       }
-       fetchFound(ee, Pe, Ne) {
-         null !== Ne && this.refusedPack.get(ee) === Ne ? Promise.resolve(this.files.shippedUrl(ee)).then((Me => {
-           this.fetch(ee, Pe, Me, Ne)
-         }), (Me => {
-           this.pending.get(ee) === Pe && this.giveUp(ee, Pe, Ne, Me)
-         })) : this.fetch(ee, Pe, Ne)
-       }
-       fetch(ee, Pe, Ne, Me) {
- ... (32 more removed lines; see GitHub link above)
+       nonempty(EE) {
+         return this.min(1, EE)
```

#### 124. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L2635-L2642` → after: `L2430-L2461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR2430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L2430-L2461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L2430-L2461) · [Before (L2635-L2642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L2635-L2642)

```diff
-       async fallBack(ee, Pe, Ne, Me) {
-         var qe;
-         let ye = null,
-           Ye = Me;
-         try {
-           ye = await this.files.shippedUrl(ee)
-         } catch (te) {
-           Ye = te
+     }
+     zm.create = (EE, mE) => new zm({
+       valueType: EE,
+       minSize: null,
+       maxSize: null,
+       typeName: rm.ZodSet,
+       ...WE(mE)
+     });
+     class Qm extends xE {
+       constructor() {
+         super(...arguments), this.validate = this.implement
+       }
+       _parse(EE) {
+         const {
+           ctx: mE
+         } = this._processInputParams(EE);
+ ... (16 more added lines; see GitHub link above)
```

#### 125. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L2644-L2693` → after: `L2463-L2471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR2463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L2463-L2471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L2463-L2471) · [Before (L2644-L2693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L2644-L2693)

```diff
-         this.pending.get(ee) === Pe && (null !== ye && ye !== Ne ? (null === (qe = this.onPackFileFailed) || void 0 === qe || qe.call(this, ee, Me), Pe.ask || this.drawn.get(ee) !== ye ? (Pe.url = ye, Pe.inPlaceOf = Ne, this.load(ee, Pe, ye)) : this.pending.delete(ee)) : this.giv … [truncated]
-       }
-       ringRefused(ee, Pe, Ne, Me) {
-         let qe = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
-         (0, Ye.l)(Ne) ? this.fallBack(ee, Pe, Ne, Me): this.giveUp(ee, Pe, Ne, Me, qe)
-       }
-       giveUp(ee, Pe, Ne, qe) {
-         let ye = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
-         this.onFailure({
-           file: ee,
-           url: ue(Ne),
-           error: qe,
-           startup: this.startupLeft.has(ee)
-         }), Pe.ask || !this.drawn.has(ee) ? (0, Me.G)(qe) ? this.queueRecord(ee, Pe, Ne, xe, Promise.resolve((0, te.l)(ee, (0, le.l)(qe))), ye) : this.buildFile(ee, Pe, Ne, xe, ye) : this.pending.delete(ee)
-       }
-       async resendIfChanged(ee) {
- ... (34 more removed lines; see GitHub link above)
+ 
+         function uE(EE, XE) {
+           return JE({
+             data: EE,
+             path: mE.path,
+             errorMaps: [mE.common.contextualErrorMap, mE.schemaErrorMap, oE(), AE].filter((EE => !!EE)),
+             issueData: {
+               code: ME.invalid_return_type,
+               returnTypeError: XE
```

#### 126. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L2695-L2700` → after: `L2473-L2502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR2473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L2473-L2502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L2473-L2502) · [Before (L2695-L2700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L2695-L2700)

```diff
-           } else {
-             if (null === Pe || 0 === Ye.glb.byteLength || Pe(Ye.payload.byteLength)) return;
-             this.ready.splice(Me, 1);
-             const ee = new Re(`${ue(Ye.url)}'s record is ${Ye.payload.byteLength-te.e} bytes, more than the cmd ring can grow to take`);
-             this.ringRefused(Ye.file, Ye.attempt, Ye.url, ee, !0)
-           }
+           })
+         }
+         const OE = {
+             errorMap: mE.common.contextualErrorMap
+           },
+           pE = mE.data;
+         if (this._def.returns instanceof fm) {
+           const EE = this;
+           return hE((async function() {
+             for (var mE = arguments.length, lE = new Array(mE), UE = 0; UE < mE; UE++) lE[UE] = arguments[UE];
+             const DE = new eE([]),
+               qE = await EE._def.args.parseAsync(lE, OE).catch((EE => {
+                 throw DE.addIssue(XE(lE, EE)), DE
+               })),
+               CE = await Reflect.apply(pE, this, qE);
+             return await EE._def.returns._def.type.parseAsync(CE, OE).catch((EE => {
+ ... (14 more added lines; see GitHub link above)
```

#### 127. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L2704-L2710` → after: `L2539-L2552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR2539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L2539-L2552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L2539-L2552) · [Before (L2704-L2710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L2704-L2710)

```diff
- 
-     function he(ee) {
-       return new Le(`presentation refused ${ue(ee)}`)
-     }
- 
-     function ue(ee) {
-       return ee.startsWith("data:") ? `${ee.slice(0,Math.min(Math.max(ee.indexOf(","),5),64))},...` : ee
+     class Sm extends xE {
+       get schema() {
+         return this._def.getter()
+       }
+       _parse(EE) {
+         const {
+           ctx: mE
+         } = this._processInputParams(EE);
+         return this._def.getter()._parse({
+           data: mE.data,
+           path: mE.path,
+           parent: mE
+         })
+       }
```

#### 128. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L2712-L2720` → after: `L2554-L2557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR2554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L2554-L2557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L2554-L2557) · [Before (L2712-L2720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L2712-L2720)

```diff
-   },
-   41553: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       c: () => Ye,
-       e: () => ye,
-       i: () => Qe,
-       l: () => te,
-       p: () => se,
-       s: () => le
+     Sm.create = (EE, mE) => new Sm({
+       getter: EE,
+       typeName: rm.ZodLazy,
+       ...WE(mE)
```

#### 129. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L2722-L2752` → after: `L2559-L2575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR2559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L2559-L2575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L2559-L2575) · [Before (L2722-L2752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L2722-L2752)

```diff
-     var Me = Ne(3402),
-       qe = Ne(6260);
-     const ye = 2147483648,
-       Ye = 1073741824;
- 
-     function te(ee) {
-       return ee.startsWith("data:")
-     }
- 
-     function le(ee) {
-       let {
-         onTableFailed: Pe,
-         packUrl: Ne
-       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-       const Me = se();
-       Me.catch((ee => {
- ... (15 more removed lines; see GitHub link above)
+     class im extends xE {
+       _parse(EE) {
+         if (EE.data !== this._def.value) {
+           const mE = this._getOrReturnCtx(EE);
+           return TE(mE, {
+             received: mE.data,
+             code: ME.invalid_literal,
+             expected: this._def.value
+           }), bE
+         }
+         return {
+           status: "valid",
+           value: EE.data
+         }
+       }
+       get value() {
+ ... (1 more added lines; see GitHub link above)
```

#### 130. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L2756-L2762` → after: `L2579-L2583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR2579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L2579-L2583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L2579-L2583) · [Before (L2756-L2762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L2756-L2762)

```diff
-     function se() {
-       return Ne.e(61).then((() => Ne(46251)))
-     }
-     async function Qe(ee) {
-       let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-       return ee.startsWith("data:") ? (0, qe.c)(ee.slice(ee.indexOf(",") + 1), Pe) : (0, Me.y)(ee, {
-         spare: Pe
+     function sm(EE, mE) {
+       return new Rm({
+         values: EE,
+         typeName: rm.ZodEnum,
+         ...WE(mE)
```

#### 131. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L2765-L2773` → after: `L2586-L2589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR2586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L2586-L2589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L2586-L2589) · [Before (L2765-L2773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L2765-L2773)

```diff
-   },
-   41555: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       e: () => le,
-       h: () => se,
-       i: () => me,
-       l: () => Re,
-       o: () => xe,
-       r: () => Le
+     im.create = (EE, mE) => new im({
+       value: EE,
+       typeName: rm.ZodLiteral,
+       ...WE(mE)
```

#### 132. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L2775-L2802` → after: `L2591-L2647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR2591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L2591-L2647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L2591-L2647) · [Before (L2775-L2802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L2775-L2802)

```diff
-     const Me = 826427981,
-       qe = 1,
-       ye = 2,
-       Ye = 44,
-       te = 58,
-       le = 8,
-       se = 4;
- 
-     function Qe(ee, Pe, Ne) {
-       const qe = (new TextEncoder).encode(Ne),
-         ye = le + 4 * (Pe.length + 2),
-         Ye = new Uint8Array(ye + (qe.byteLength + 3 & -4)),
-         te = new DataView(Ye.buffer);
-       return te.setUint32(0, ee, !0), te.setUint32(le, Me, !0), Pe.forEach(((ee, Pe) => {
-         te.setUint32(le + 4 * (Pe + 1), ee, !0)
-       })), te.setUint32(ye - 4, qe.byteLength, !0), Ye.set(qe, ye), Ye
- ... (12 more removed lines; see GitHub link above)
+     class Rm extends xE {
+       constructor() {
+         super(...arguments), BE.set(this, void 0)
+       }
+       _parse(EE) {
+         if ("string" !== typeof EE.data) {
+           const mE = this._getOrReturnCtx(EE),
+             XE = this._def.values;
+           return TE(mE, {
+             expected: DE.joinValues(XE),
+             received: mE.parsedType,
+             code: ME.invalid_type
+           }), bE
+         }
+         if (iE(this, BE) || sE(this, BE, new Set(this._def.values)), !iE(this, BE).has(EE.data)) {
+           const mE = this._getOrReturnCtx(EE),
+ ... (41 more added lines; see GitHub link above)
```

#### 133. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L2804-L2809` → after: `L2649-L2677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR2649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L2649-L2677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L2649-L2677) · [Before (L2804-L2809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L2804-L2809)

```diff
- 
-     function me(ee) {
-       const Pe = le;
-       if (ee.byteLength < Pe + 12) return !1;
-       const Ne = new DataView(ee.buffer, ee.byteOffset, ee.byteLength);
-       return Ne.getUint32(Pe, !0) === Me && Ne.getUint32(Pe + 4, !0) === qe && Ne.getUint32(Pe + 8, !0) === Ye
+     BE = new WeakMap, Rm.create = sm;
+     class Bm extends xE {
+       constructor() {
+         super(...arguments), fE.set(this, void 0)
+       }
+       _parse(EE) {
+         const mE = DE.getValidEnumValues(this._def.values),
+           XE = this._getOrReturnCtx(EE);
+         if (XE.parsedType !== cE.string && XE.parsedType !== cE.number) {
+           const EE = DE.objectValues(mE);
+           return TE(XE, {
+             expected: DE.joinValues(EE),
+             received: XE.parsedType,
+             code: ME.invalid_type
+           }), bE
+         }
+ ... (13 more added lines; see GitHub link above)
```

#### 134. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L2811-L2817` → after: `L2679-L2815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR2679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L2679-L2815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L2679-L2815) · [Before (L2811-L2817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L2811-L2817)

```diff
-   },
-   41330: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       d: () => qe,
-       g: () => Qe,
-       h: () => Ye,
-       k: () => le
+     fE = new WeakMap, Bm.create = (EE, mE) => new Bm({
+       values: EE,
+       typeName: rm.ZodNativeEnum,
+       ...WE(mE)
+     });
+     class fm extends xE {
+       unwrap() {
+         return this._def.type
+       }
+       _parse(EE) {
+         const {
+           ctx: mE
+         } = this._processInputParams(EE);
+         if (mE.parsedType !== cE.promise && !1 === mE.common.async) return TE(mE, {
+           code: ME.invalid_type,
+           expected: cE.promise,
+ ... (121 more added lines; see GitHub link above)
```

#### 135. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L2819-L2825` → after: `L2817-L2822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR2817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L2817-L2822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L2817-L2822) · [Before (L2819-L2825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L2819-L2825)

```diff
-     var Me = Ne(41100);
-     class qe extends Error {
-       constructor(ee, Pe) {
-         let Ne = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         super(`${ee}: the module trapped${Ne?" in an earlier call":""}: ${String(Pe)}`, {
-           cause: Pe
-         }), this.site = ee, this.trap = Pe, this.earlier = Ne, this.name = "ModuleTrapError", Pe instanceof Error && void 0 !== Pe.stack && (this.stack = `${this.name}: ${this.message}\n${Pe.stack}`)
+     class gm extends xE {
+       _parse(EE) {
+         return this._getType(EE) === cE.undefined ? hE(void 0) : this._def.innerType._parse(EE)
+       }
+       unwrap() {
+         return this._def.innerType
```

#### 136. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L2828-L2831` → after: `L2825-L2836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR2825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L2825-L2836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L2825-L2836) · [Before (L2828-L2831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L2828-L2831)

```diff
-     const ye = new WeakMap;
- 
-     function Ye(ee) {
-       return ye.has(ee)
+     gm.create = (EE, mE) => new gm({
+       innerType: EE,
+       typeName: rm.ZodOptional,
+       ...WE(mE)
+     });
+     class Wm extends xE {
+       _parse(EE) {
+         return this._getType(EE) === cE.null ? hE(null) : this._def.innerType._parse(EE)
+       }
+       unwrap() {
+         return this._def.innerType
+       }
```

#### 137. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L2833-L2835` → after: `L2838-L2857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR2838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L2838-L2857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L2838-L2857) · [Before (L2833-L2835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L2833-L2835)

```diff
- 
-     function te(ee, Pe) {
-       ye.has(ee) || ye.set(ee, Pe)
+     Wm.create = (EE, mE) => new Wm({
+       innerType: EE,
+       typeName: rm.ZodNullable,
+       ...WE(mE)
+     });
+     class xm extends xE {
+       _parse(EE) {
+         const {
+           ctx: mE
+         } = this._processInputParams(EE);
+         let XE = mE.data;
+         return mE.parsedType === cE.undefined && (XE = this._def.defaultValue()), this._def.innerType._parse({
+           data: XE,
+           path: mE.path,
+           parent: mE
+         })
+ ... (4 more added lines; see GitHub link above)
```

#### 138. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L2837-L2839` → after: `L2859-L2902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR2859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L2859-L2902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L2859-L2902) · [Before (L2837-L2839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L2837-L2839)

```diff
- 
-     function le(ee, Pe) {
-       return !!(0, Me.i)(Pe) && (te(ee, Pe), !0)
+     xm.create = (EE, mE) => new xm({
+       innerType: EE,
+       typeName: rm.ZodDefault,
+       defaultValue: "function" === typeof mE.default ? mE.default : () => mE.default,
+       ...WE(mE)
+     });
+     class Nm extends xE {
+       _parse(EE) {
+         const {
+           ctx: mE
+         } = this._processInputParams(EE), XE = {
+           ...mE,
+           common: {
+             ...mE.common,
+             issues: []
+           }
+ ... (28 more added lines; see GitHub link above)
```

#### 139. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L2841-L2870` → after: `L2904-L2918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR2904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L2904-L2918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L2904-L2918) · [Before (L2841-L2870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L2841-L2870)

```diff
-     const se = [
-       ["error", ee => ee.error],
-       ["unhandledrejection", ee => ee.reason]
-     ];
- 
-     function Qe(ee, Pe, Ne) {
-       let Ye = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "function" === typeof globalThis.addEventListener ? globalThis : null;
-       return ye.has(ee) ? Promise.reject(new qe(Pe, ye.get(ee), !0)) : new Promise(((ye, le) => {
-         const Qe = Ne => {
-             te(ee, Ne), Le(), le(new qe(Pe, Ne))
-           },
-           xe = ee => {
-             ee instanceof WebAssembly.RuntimeError ? Qe(ee) : (Le(), le(ee))
-           },
-           Re = se.map((ee => {
-             let [Pe, Ne] = ee;
- ... (14 more removed lines; see GitHub link above)
+     Nm.create = (EE, mE) => new Nm({
+       innerType: EE,
+       typeName: rm.ZodCatch,
+       catchValue: "function" === typeof mE.catch ? mE.catch : () => mE.catch,
+       ...WE(mE)
+     });
+     class Fm extends xE {
+       _parse(EE) {
+         if (this._getType(EE) !== cE.nan) {
+           const mE = this._getOrReturnCtx(EE);
+           return TE(mE, {
+             code: ME.invalid_type,
+             expected: cE.nan,
+             received: mE.parsedType
+           }), bE
```

#### 140. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L2872-L2875` → after: `L2920-L2924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR2920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L2920-L2924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L2920-L2924) · [Before (L2872-L2875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L2872-L2875)

```diff
-         me.then((ee => {
-           Le(), ye(ee)
-         }), xe)
-       }))
+         return {
+           status: "valid",
+           value: EE.data
+         }
+       }
```

#### 141. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L2877-L2898` → after: `L2926-L2928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR2926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L2926-L2928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L2926-L2928) · [Before (L2877-L2898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L2877-L2898)

```diff
-   },
-   41424: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       B: () => ge,
-       C: () => Ze,
-       G: () => Fe,
-       K: () => Se,
-       L: () => ce,
-       P: () => NP,
-       R: () => PP,
-       T: () => MP,
-       W: () => Ae,
-       Z: () => oe,
-       ab: () => pe,
-       d: () => we,
-       f: () => Ee,
- ... (6 more removed lines; see GitHub link above)
+     Fm.create = EE => new Fm({
+       typeName: rm.ZodNaN,
+       ...WE(EE)
```

#### 142. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L2900-L2942` → after: `L2930-L2944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR2930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L2930-L2944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L2930-L2944) · [Before (L2900-L2942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L2900-L2942)

```diff
-     var Me = Ne(916),
-       qe = Ne(7850),
-       ye = Ne(41431),
-       Ye = Ne(38598);
-     const te = 1,
-       le = 18,
-       se = 19,
-       Qe = 20,
-       xe = 21,
-       Re = 22,
-       Le = 25,
-       me = 23,
-       he = 24,
-       ue = {
-         [te]: "link",
-         2: "draw",
- ... (27 more removed lines; see GitHub link above)
+     const wm = Symbol("zod_brand");
+     class Gm extends xE {
+       _parse(EE) {
+         const {
+           ctx: mE
+         } = this._processInputParams(EE), XE = mE.data;
+         return this._def.type._parse({
+           data: XE,
+           path: mE.path,
+           parent: mE
+         })
+       }
+       unwrap() {
+         return this._def.type
+       }
```

#### 143. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L2944-L2957` → after: `L2946-L2987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR2946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L2946-L2987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L2946-L2987) · [Before (L2944-L2957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L2944-L2957)

```diff
-     const Xe = 6,
-       de = 7,
-       Ve = {
-         1: "renderer",
-         2: "sky",
-         3: "meshes",
-         4: "terrain",
-         5: "scene warm stuck",
-         [Xe]: "meshes pack retry recovered",
-         [de]: "meshes pack retry failed"
-       };
- 
-     function Fe(ee, Pe) {
-       return ee !== qe.k.RenderInternal ? null : Pe === Xe ? "recovered" : Pe === de ? "failed" : null
+     class nm extends xE {
+       _parse(EE) {
+         const {
+           status: mE,
+           ctx: XE
+         } = this._processInputParams(EE);
+         if (XE.common.async) {
+           return (async () => {
+             const EE = await this._def.in._parseAsync({
+               data: XE.data,
+               path: XE.path,
+               parent: XE
+             });
+             return "aborted" === EE.status ? bE : "JF" === EE.status ? (mE.JF(), HE(EE.value)) : this._def.out._parseAsync({
+               data: EE.value,
+               path: XE.path,
+ ... (26 more added lines; see GitHub link above)
```

#### 144. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L2959-L2961` → after: `L2989-L2997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR2989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L2989-L2997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L2989-L2997) · [Before (L2959-L2961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L2959-L2961)

```diff
- 
-     function Se(ee, Pe) {
-       return void 0 !== ee && null !== Pe && ee.includes("model code") ? `${Pe} pack: ${ee}` : ee
+     class Vm extends xE {
+       _parse(EE) {
+         const mE = this._def.innerType._parse(EE),
+           XE = EE => (QE(EE) && (EE.value = Object.freeze(EE.value)), EE);
+         return SE(mE) ? mE.then((EE => XE(EE))) : XE(mE)
+       }
+       unwrap() {
+         return this._def.innerType
+       }
```

#### 145. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L2965` → after: `L3001-L3019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR3001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L3001-L3019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L3001-L3019) · [Before (L2965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L2965)

```diff
-       return "recovered" === ee ? "CORE-ModelPackRetryRecovered" : "CORE-ModelPackRetryFailed"
+       let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
+         XE = arguments.length > 2 ? arguments[2] : void 0;
+       return EE ? Im.create().superRefine(((uE, OE) => {
+         var pE, lE;
+         if (!EE(uE)) {
+           const EE = "function" === typeof mE ? mE(uE) : "string" === typeof mE ? {
+               message: mE
+             } : mE,
+             UE = null === (lE = null !== (pE = EE.fatal) && void 0 !== pE ? pE : XE) || void 0 === lE || lE,
+             DE = "string" === typeof EE ? {
+               message: EE
+             } : EE;
+           OE.addIssue({
+             code: "custom",
+             ...DE,
+             fatal: UE
+ ... (3 more added lines; see GitHub link above)
```

#### 146. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L2968-L2979` → after: `L3027-L3066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR3027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L3027-L3066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L3027-L3066) · [Before (L2968-L2979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L2968-L2979)

```diff
-         0: "transform",
-         1: "object",
-         2: "instance batch",
-         3: "material",
-         4: "terrain part",
-         5: "particle system",
-         6: "geometry",
-         7: "texture",
-         9: "shader pack",
-         10: "text plane",
-         11: "object chunk"
-       },
+       object: Pm.lazycreate
+     };
+     var rm;
+     ! function(EE) {
+       EE.ZodString = "ZodString", EE.ZodNumber = "ZodNumber", EE.ZodNaN = "ZodNaN", EE.ZodBigInt = "ZodBigInt", EE.ZodBoolean = "ZodBoolean", EE.ZodDate = "ZodDate", EE.ZodSymbol = "ZodSymbol", EE.ZodUndefined = "ZodUndefined", EE.ZodNull = "ZodNull", EE.ZodAny = "ZodAny", EE.Zod … [truncated]
+     }(rm || (rm = {}));
+     const Zm = Xm.create,
+       dm = Om.create,
+       am = Fm.create,
+       tm = pm.create,
+       EX = lm.create,
+       mX = Um.create,
+       XX = Dm.create,
+       uX = qm.create,
+       OX = Cm.create,
+       pX = Im.create,
+ ... (24 more added lines; see GitHub link above)
```

#### 147. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L2981-L2985` → after: `L3068-L3087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR3068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L3068-L3087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L3068-L3087) · [Before (L2981-L2985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L2981-L2985)

```diff
-         1: "mesh undecodable",
-         2: "part refused",
-         3: "terrain ids full",
-         4: "unknown terrain id",
-         5: "buffer failed"
+         string: EE => Xm.create({
+           ...EE,
+           coerce: !0
+         }),
+         number: EE => Om.create({
+           ...EE,
+           coerce: !0
+         }),
+         boolean: EE => lm.create({
+           ...EE,
+           coerce: !0
+         }),
+         bigint: EE => pm.create({
+           ...EE,
+           coerce: !0
+         }),
+ ... (4 more added lines; see GitHub link above)
```

#### 148. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L2987-L2989` → after: `L3089-L3211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR3089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L3089-L3211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L3089-L3211) · [Before (L2987-L2989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L2987-L2989)

```diff
-       ze = 13,
-       We = 14,
-       ke = 15,
+       RX = bE;
+     var BX, fX = Object.freeze({
+         __proto__: null,
+         defaultErrorMap: AE,
+         setErrorMap: function(EE) {
+           PE = EE
+         },
+         getErrorMap: oE,
+         makeIssue: JE,
+         EMPTY_PATH: [],
+         addIssueToContext: TE,
+         ParseStatus: yE,
+         INVALID: bE,
+         DIRTY: HE,
+         OK: hE,
+         isAborted: jE,
+ ... (107 more added lines; see GitHub link above)
```

#### 149. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L2991-L2992` → after: `L3213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR3213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L3213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L3213) · [Before (L2991-L2992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L2991-L2992)

```diff
-         [ze]: "underwater twins path",
-         [ke]: "underwater twins built"
+         exports: {}
```

#### 150. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L2995-L2997` → after: `L3227-L3229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR3227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L3227-L3229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L3227-L3229) · [Before (L2995-L2997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L2995-L2997)

```diff
-     function Je(ee) {
-       return ee >>> 8 & 15
-     }
+           function DE(EE, mE) {
+             this.value = EE, this.sign = mE, this.isSmall = !1
+           }
```

#### 151. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L2999-L3002` → after: `L3231-L3233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR3231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L3231-L3233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L3231-L3233) · [Before (L2999-L3002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L2999-L3002)

```diff
-     function ve(ee) {
-       var Pe;
-       return null !== (Pe = Me._b[ee - 1]) && void 0 !== Pe ? Pe : null
-     }
+           function qE(EE) {
+             this.value = EE, this.sign = EE < 0, this.isSmall = !0
+           }
```

#### 152. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L3004-L3010` → after: `L3235-L3237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR3235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L3235-L3237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L3235-L3237) · [Before (L3004-L3010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L3004-L3010)

```diff
-     function pe(ee, Pe) {
-       if (ee !== qe.k.RenderSerialLinks || (255 & Pe) !== ze) return null;
-       const Ne = Je(Pe);
-       if (0 === Ne) return "twins_on";
-       const Me = ve(Ne);
-       return null === Me ? null : `twins_off_${Me}`
-     }
+           function CE(EE) {
+             this.value = EE
+           }
```

#### 153. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L3012-L3035` → after: `L3239-L3241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR3239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L3239-L3241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L3239-L3241) · [Before (L3012-L3035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L3012-L3035)

```diff
-     function Ae(ee) {
-       var Pe;
-       const Ne = null === (Pe = /\(([A-Za-z0-9_.:+-]{1,64}) \d+ ms\)$/.exec(null !== ee && void 0 !== ee ? ee : "")) || void 0 === Pe ? void 0 : Pe[1];
-       return null !== Ne && void 0 !== Ne ? Ne : null
-     }
-     const ne = {
-         11: "none read after view",
-         12: "some read after view"
-       },
-       Ue = {
-         1: "view waited drained",
-         2: "view waited capped",
-         3: "none after view",
-         4: "some after view",
-         5: "no wait no clock",
-         6: "no wait parallel links",
- ... (8 more removed lines; see GitHub link above)
+           function IE(EE) {
+             return -uE < EE && EE < uE
+           }
```

#### 154. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L3037-L3039` → after: `L3243-L3245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR3243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L3243-L3245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L3243-L3245) · [Before (L3037-L3039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L3037-L3039)

```diff
-     function oe(ee, Pe, Ne) {
-       return ee === qe.k.RenderSerialLinks && (Pe & (1 << Te) - 1) === Ne ? Pe >>> Te : null
-     }
+           function cE(EE) {
+             return EE < 1e7 ? [EE] : EE < 1e14 ? [EE % 1e7, Math.floor(EE / 1e7)] : [EE % 1e7, Math.floor(EE / 1e7) % 1e7, Math.floor(EE / 1e14)]
+           }
```

#### 155. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L3041-L3043` → after: `L3247-L3261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR3247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L3247-L3261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L3247-L3261) · [Before (L3041-L3043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L3041-L3043)

```diff
-     function ge(ee, Pe) {
-       return ee === qe.k.RenderSerialLinks && (255 & Pe) === We
-     }
+           function LE(EE) {
+             ME(EE);
+             var mE = EE.length;
+             if (mE < 4 && sE(EE, OE) < 0) switch (mE) {
+               case 0:
+                 return 0;
+               case 1:
+                 return EE[0];
+               case 2:
+                 return EE[0] + EE[1] * XE;
+               default:
+                 return EE[0] + (EE[1] + EE[2] * XE) * XE
+             }
+             return EE
+           }
```

#### 156. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L3045-L3052` → after: `L3263-L3266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR3263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L3263-L3266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L3263-L3266) · [Before (L3045-L3052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L3045-L3052)

```diff
-     function Ge(ee, Pe) {
-       return ee === qe.k.RenderSerialLinks && (void 0 !== De[255 & Pe] || null !== oe(ee, Pe, we) || null !== oe(ee, Pe, Ee))
-     }
-     const re = {
-       8: "view",
-       9: "minute",
-       10: "loss"
-     };
+           function ME(EE) {
+             for (var mE = EE.length; 0 === EE[--mE];);
+             EE.length = mE + 1
+           }
```

#### 157. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L3054-L3056` → after: `L3268-L3271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR3268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L3268-L3271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L3268-L3271) · [Before (L3054-L3056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L3054-L3056)

```diff
-     function Be(ee, Pe) {
-       return ee === qe.k.RenderSerialLinks && void 0 !== ne[Pe]
-     }
+           function eE(EE) {
+             for (var mE = new Array(EE), XE = -1; ++XE < EE;) mE[XE] = 0;
+             return mE
+           }
```

#### 158. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L3058-L3060` → after: `L3273-L3275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR3273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L3273-L3275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L3273-L3275) · [Before (L3058-L3060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L3058-L3060)

```diff
-     function Ce(ee, Pe) {
-       return ee === qe.k.RenderInternal && (Pe >>> 8 & 255) === Re
-     }
+           function AE(EE) {
+             return EE > 0 ? Math.floor(EE) : Math.ceil(EE)
+           }
```

#### 159. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L3062-L3064` → after: `L3277-L3286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR3277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L3277-L3286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L3277-L3286) · [Before (L3062-L3064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L3062-L3064)

```diff
-     function fe(ee, Pe) {
-       return ee === qe.k.RenderInternal && (Pe >>> 8 & 255) === Le
-     }
+           function PE(EE, mE) {
+             var uE, OE, pE = EE.length,
+               lE = mE.length,
+               UE = new Array(pE),
+               DE = 0,
+               qE = XE;
+             for (OE = 0; OE < lE; OE++) DE = (uE = EE[OE] + mE[OE] + DE) >= qE ? 1 : 0, UE[OE] = uE - DE * qE;
+             for (; OE < pE;) DE = (uE = EE[OE] + DE) === qE ? 1 : 0, UE[OE++] = uE - DE * qE;
+             return DE > 0 && UE.push(DE), UE
+           }
```

#### 160. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L3066-L3076` → after: `L3288-L3290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR3288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L3288-L3290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L3288-L3290) · [Before (L3066-L3076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L3066-L3076)

```diff
-     function Ie(ee, Pe) {
-       return ee === qe.k.RenderSerialLinks && void 0 !== re[15 & Pe]
-     }
-     const ie = {
-       1280: "invalid enum",
-       1281: "invalid value",
-       1282: "invalid operation",
-       1285: "out of memory",
-       1286: "invalid framebuffer operation",
-       37442: "context lost"
-     };
+           function oE(EE, mE) {
+             return EE.length >= mE.length ? PE(EE, mE) : PE(mE, EE)
+           }
```

#### 161. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L3078-L3081` → after: `L3292-L3299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR3292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L3292-L3299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L3292-L3299) · [Before (L3078-L3081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L3078-L3081)

```diff
-     function Oe(ee, Pe) {
-       var Ne;
-       return null !== (Ne = ee[Pe]) && void 0 !== Ne ? Ne : (0, Ye.e)(Pe)
-     }
+           function JE(EE, mE) {
+             var uE, OE, pE = EE.length,
+               lE = new Array(pE),
+               UE = XE;
+             for (OE = 0; OE < pE; OE++) uE = EE[OE] - UE + mE, mE = Math.floor(uE / UE), lE[OE] = uE - mE * UE, mE += 1;
+             for (; mE > 0;) lE[OE++] = mE % UE, mE = Math.floor(mE / UE);
+             return lE
+           }
```

#### 162. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L3083-L3085` → after: `L3301-L3317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR3301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L3301-L3317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L3301-L3317) · [Before (L3083-L3085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L3083-L3085)

```diff
-     function ce() {
-       return (0, Ye.e)((0, ye.d)())
-     }
+           function TE(EE, mE) {
+             var uE, OE, pE = EE.length,
+               lE = mE.length,
+               UE = new Array(pE),
+               DE = 0,
+               qE = XE;
+             for (uE = 0; uE < lE; uE++)(OE = EE[uE] - DE - mE[uE]) < 0 ? (OE += qE, DE = 1) : DE = 0, UE[uE] = OE;
+             for (uE = lE; uE < pE; uE++) {
+               if (!((OE = EE[uE] - DE) < 0)) {
+                 UE[uE++] = OE;
+                 break
+               }
+               OE += qE, UE[uE] = OE
+             }
+             for (; uE < pE; uE++) UE[uE] = EE[uE];
+             return ME(UE), UE
+ ... (1 more added lines; see GitHub link above)
```

#### 163. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L3087-L3099` → after: `L3319-L3325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR3319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L3319-L3325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L3319-L3325) · [Before (L3087-L3099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L3087-L3099)

```diff
-     function ae(ee, Pe) {
-       switch (ee) {
-         case qe.k.RenderSceneRowNotDrawn:
-           return {
-             words: ` ${Oe(je,Pe)}`, instance: String(Pe), group: String(ee)
-           };
-         case qe.k.RenderChunkMeshNotDrawn: {
-           const Ne = 0 === (128 & Pe) ? "" : " shortage",
-             Me = Pe >>> 8;
-           return {
-             words: ` ${Oe(Ke,127&Pe)}${Ne}${0===Me?"":` kind ${(0,Ye.e)(Me)}`}`,
-             instance: String(Pe),
-             group: String(ee)
+           function yE(EE, mE, uE) {
+             var OE, pE, lE = EE.length,
+               UE = new Array(lE),
+               CE = -mE,
+               IE = XE;
+             for (OE = 0; OE < lE; OE++) pE = EE[OE] + CE, CE = Math.floor(pE / IE), pE %= IE, UE[OE] = pE < 0 ? pE + IE : pE;
+             return "number" === typeof(UE = LE(UE)) ? (uE && (UE = -UE), new qE(UE)) : new DE(UE, uE)
```

#### 164. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L3101-L3117` → after: `L3327-L3335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR3327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L3327-L3335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L3327-L3335) · [Before (L3101-L3117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L3101-L3117)

```diff
-         }
-         case qe.k.RenderInternal: {
-           const Ne = Oe(Ve, 255 & Pe),
-             Me = Pe >>> 8 & 255;
-           if (0 === Me) {
-             const Me = Fe(ee, Pe);
-             return null !== Me ? {
-               words: ` ${Ne}`,
-               instance: String(Pe),
-               group: "model pack retry",
-               gpuDetails: {
-                 modelPackRetry: Me
-               }
-             } : {
-               words: ` ${Ne}`,
-               instance: String(Pe),
- ... (1 more removed lines; see GitHub link above)
+ 
+           function bE(EE, mE) {
+             var uE, OE, pE, lE, UE = EE.length,
+               DE = mE.length,
+               qE = eE(UE + DE),
+               CE = XE;
+             for (pE = 0; pE < UE; ++pE) {
+               lE = EE[pE];
+               for (var IE = 0; IE < DE; ++IE) uE = lE * mE[IE] + qE[pE + IE], OE = Math.floor(uE / CE), qE[pE + IE] = uE - OE * CE, qE[pE + IE + 1] += OE
```

#### 165. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L3120-L3128` → after: `L3339-L3381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR3339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L3339-L3381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L3339-L3381) · [Before (L3120-L3128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L3120-L3128)

```diff
-           const qe = Oe(ue, Me),
-             ye = Pe >>> 16;
-           return {
-             words: ` ${Ne} ${qe} program ${(0,Ye.e)(ye)}`,
-             instance: `${Ne} ${qe} ${ye}`,
-             group: He(Me, qe, Ne),
-             gpuDetails: {
-               programFailure: qe,
-               program: String(ye)
+ 
+           function HE(EE, mE) {
+             var uE, OE, pE = EE.length,
+               lE = new Array(pE),
+               UE = XE,
+               DE = 0;
+             for (OE = 0; OE < pE; OE++) uE = EE[OE] * mE + DE, DE = Math.floor(uE / UE), lE[OE] = uE - DE * UE;
+             for (; DE > 0;) lE[OE++] = DE % UE, DE = Math.floor(DE / UE);
+             return lE
+           }
+ 
+           function hE(EE, mE) {
+             for (var XE = []; mE-- > 0;) XE.push(0);
+             return XE.concat(EE)
+           }
+ 
+ ... (27 more added lines; see GitHub link above)
```

#### 166. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L3131-L3144` → after: `L3385-L3471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR3385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L3385-L3471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L3385-L3471) · [Before (L3131-L3144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L3131-L3144)

```diff
-         }
-         case qe.k.RenderSerialLinks: {
-           if (Ie(ee, Pe)) {
-             const ee = function(ee) {
-               const Pe = (Pe, Ne) => (0, Ye.e)(ee >>> Pe & (1 << Ne) - 1),
-                 Ne = ee >>> 30 & 1 ? " restored" : "";
-               return `link census ${re[15&ee]} linked ${Pe(22,8)} failed ${Pe(4,6)} retried ${Pe(10,6)} fallback ${Pe(16,6)}${Ne}`
-             }(Pe);
-             return {
-               words: ` ${ee}`,
-               instance: String(15 & Pe),
-               group: "link census",
-               gpuDetails: {
-                 linkCensus: ee
+ 
+           function SE(EE, mE) {
+             var uE, OE, pE, lE, UE = EE.length,
+               DE = eE(UE),
+               qE = XE;
+             for (pE = 0, uE = UE - 1; uE >= 0; --uE) pE = (lE = pE * qE + EE[uE]) - (OE = AE(lE / mE)) * mE, DE[uE] = 0 | OE;
+             return [DE, 0 | pE]
+           }
+ 
+           function iE(EE, mE) {
+             var uE, OE = dE(mE);
+             if (lE) return [new CE(EE.value / OE.value), new CE(EE.value % OE.value)];
+             var pE, IE = EE.value,
+               PE = OE.value;
+             if (0 === PE) throw new Error("Cannot divide by zero");
+             if (EE.isSmall) return OE.isSmall ? [new qE(AE(IE / PE)), new qE(IE % PE)] : [UE[0], EE];
+ ... (71 more added lines; see GitHub link above)
```

#### 167. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L3148-L3159` → after: `L3771-L3785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR3771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L3771-L3785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L3771-L3785) · [Before (L3148-L3159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L3148-L3159)

```diff
-           const Ne = 255 & Pe;
-           if (Ne === We || void 0 !== De[Ne]) {
-             const qe = Oe(Ue, Ne),
-               ye = Ne === We ? function(ee) {
-                 var Pe;
-                 const Ne = Je(ee),
-                   qe = {
-                     twinsTrip: null !== (Pe = ve(Ne)) && void 0 !== Pe ? Pe : String(Ne)
-                   },
-                   ye = Me.Zb[(ee >>> 12 & 15) - 1];
-                 return void 0 !== ye && (qe.twinsCall = ye, qe.twinsCallMs = String(ee >>> 16)), qe
-               }(Pe) : void 0;
+ 
+           function wE(EE, XE) {
+             if (XE.compareTo(EE) <= 0) {
+               var uE = wE(EE, XE.square(XE)),
+                 OE = uE.p,
+                 pE = uE.e,
+                 lE = OE.multiply(XE);
+               return lE.compareTo(EE) <= 0 ? {
+                 p: lE,
+                 e: 2 * pE + 1
+               } : {
+                 p: OE,
+                 e: 2 * pE
+               }
+             }
```

#### 168. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L3161-L3168` → after: `L3787-L3788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR3787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L3787-L3788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L3787-L3788) · [Before (L3161-L3168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L3161-L3168)

```diff
-               words: ` ${qe}`,
-               instance: String(Ne),
-               group: String(ee),
-               gpuDetails: {
-                 serialLinks: qe,
-                 ...ye
-               },
-               countContext: ye
+               p: mE(1),
+               e: 0
```

#### 169. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L3171-L3179` → after: `L3791-L3839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR3791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L3791-L3839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L3791-L3839) · [Before (L3171-L3179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L3171-L3179)

```diff
-           const qe = oe(ee, Pe, we),
-             ye = oe(ee, Pe, Ee),
-             te = null !== qe ? `underwater twins ready ${qe} ms after view` : null !== ye ? `underwater twins slowest step ${ye} ms` : Oe(Ue, Pe);
-           return {
-             words: ` ${te}`,
-             instance: String(Pe),
-             group: String(ee),
-             gpuDetails: {
-               serialLinks: te
+ 
+           function GE(EE, mE) {
+             return EE = dE(EE), mE = dE(mE), EE.greater(mE) ? EE : mE
+           }
+ 
+           function vE(EE, mE) {
+             return EE = dE(EE), mE = dE(mE), EE.lesser(mE) ? EE : mE
+           }
+ 
+           function nE(EE, mE) {
+             if (EE = dE(EE).abs(), mE = dE(mE).abs(), EE.equals(mE)) return EE;
+             if (EE.isZero()) return mE;
+             if (mE.isZero()) return EE;
+             for (var XE, uE, OE = UE[1]; EE.isEven() && mE.isEven();) XE = vE(FE(EE), FE(mE)), EE = EE.divide(XE), mE = mE.divide(XE), OE = OE.multiply(XE);
+             for (; EE.isEven();) EE = EE.divide(FE(EE));
+             do {
+ ... (33 more added lines; see GitHub link above)
```

#### 170. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L3182-L3193` → after: `L3850-L3877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR3850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L3850-L3877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L3850-L3877) · [Before (L3182-L3193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L3182-L3193)

```diff
-         }
-         case qe.k.RenderGlErrorAfterRestore: {
-           const Ne = Oe(ie, 65535 & Pe),
-             Me = Pe >>> 16,
-             qe = 65535 !== Me;
-           return {
-             words: ` ${Ne}${qe?` program ${(0,Ye.e)(Me)}`:""}`,
-             instance: String(Pe),
-             group: String(ee),
-             gpuDetails: qe ? {
-               glError: Ne,
-               program: String(Me)
+ 
+           function kE(EE, XE) {
+             if ((XE = mE(XE)).isZero()) {
+               if (EE.isZero()) return {
+                 value: [0],
+                 isNegative: !1
+               };
+               throw new Error("Cannot convert nonzero numbers to base 0.")
+             }
+             if (XE.equals(-1)) {
+               if (EE.isZero()) return {
+                 value: [0],
+                 isNegative: !1
+               };
+               if (EE.isNegative()) return {
+                 value: [].concat.apply([], Array.apply(null, Array(-EE.toJSNumber())).map(Array.prototype.valueOf, [1, 0])),
+ ... (12 more added lines; see GitHub link above)
```

#### 171. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L3195` → after: `L3879-L3889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR3879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L3879-L3889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L3879-L3889) · [Before (L3195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L3195)

```diff
-               glError: Ne
+               value: Array.apply(null, Array(EE.toJSNumber())).map(Number.prototype.valueOf, 1),
+               isNegative: OE
+             };
+             for (var pE, lE = [], UE = EE; UE.isNegative() || UE.compareAbs(XE) >= 0;) {
+               pE = UE.divmod(XE), UE = pE.quotient;
+               var DE = pE.remainder;
+               DE.isNegative() && (DE = XE.minus(DE).abs(), UE = UE.next()), lE.push(DE.toJSNumber())
+             }
+             return lE.push(UE.toJSNumber()), {
+               value: lE.reverse(),
+               isNegative: OE
```

#### 172. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L3214-L3216` → after: `L3893-L3900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR3893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L3893-L3900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L3893-L3900) · [Before (L3214-L3216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L3214-L3216)

```diff
-     function NP() {
-       return eP.size > 0
-     }
+           function rE(EE, mE, XE) {
+             var uE = kE(EE, mE);
+             return (uE.isNegative ? "-" : "") + uE.value.map((function(EE) {
+               return function(EE, mE) {
+                 return EE < (mE = mE || pE).length ? mE[EE] : "<" + EE + ">"
+               }(EE, XE)
+             })).join("")
+           }
```

#### 173. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L3218-L3236` → after: `L3902-L3924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR3902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L3902-L3924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L3902-L3924) · [Before (L3218-L3236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L3218-L3236)

```diff
-     function MP() {
-       eP.clear()
-     }
-   },
-   41522: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       b: () => ze,
-       c: () => Ae
-     });
-     var Me = Ne(5788),
-       qe = Ne(5792),
-       ye = Ne(2527),
-       Ye = Ne(29),
-       te = Ne(6731),
-       le = Ne(5944),
-       se = Ne(961),
- ... (3 more removed lines; see GitHub link above)
+           function ZE(EE) {
+             if (IE(+EE)) {
+               var mE = +EE;
+               if (mE === AE(mE)) return lE ? new CE(BigInt(mE)) : new qE(mE);
+               throw new Error("Invalid integer: " + EE)
+             }
+             var XE = "-" === EE[0];
+             XE && (EE = EE.slice(1));
+             var uE = EE.split(/e/i);
+             if (uE.length > 2) throw new Error("Invalid integer: " + uE.join("e"));
+             if (2 === uE.length) {
+               var OE = uE[1];
+               if ("+" === OE[0] && (OE = OE.slice(1)), (OE = +OE) !== AE(OE) || !IE(OE)) throw new Error("Invalid integer: " + OE + " is not a valid exponent.");
+               var pE = uE[0],
+                 UE = pE.indexOf(".");
+               if (UE >= 0 && (OE -= pE.length - UE - 1, pE = pE.slice(0, UE) + pE.slice(UE + 1)), OE < 0) throw new Error("Cannot include negative exponent part for integers");
+ ... (7 more added lines; see GitHub link above)
```

#### 174. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L3238-L3253` → after: `L3926-L3980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR3926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L3926-L3980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L3926-L3980) · [Before (L3238-L3253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L3238-L3253)

```diff
-     function Le() {
-       const ee = (0, se.w)(),
-         Pe = null === ee ? void 0 : function(ee) {
-           return "adreno_6" === ee ? (0, xe.g)() ? .1 : 1 : "adreno_7" === ee ? .1 : void 0
-         }(ee);
-       return void 0 !== Pe && function() {
-         const ee = Qe.k.getItem(Re);
-         if ("number" === typeof ee && ee >= 0 && ee < 1) return ee;
-         const Pe = Math.random();
-         return Qe.k.setItem(Re, Pe), Pe
-       }() >= Pe
-     }
-     var me = Ne(7850),
-       he = Ne(41530),
-       ue = Ne(41532),
-       He = Ne(10236);
+           function dE(EE) {
+             return "number" === typeof EE ? function(EE) {
+               if (lE) return new CE(BigInt(EE));
+               if (IE(EE)) {
+                 if (EE !== AE(EE)) throw new Error(EE + " is not an integer.");
+                 return new qE(EE)
+               }
+               return ZE(EE.toString())
+             }(EE) : "string" === typeof EE ? ZE(EE) : "bigint" === typeof EE ? new CE(EE) : EE
+           }
+           DE.prototype.toArray = function(EE) {
+             return kE(this, EE)
+           }, qE.prototype.toArray = function(EE) {
+             return kE(this, EE)
+           }, CE.prototype.toArray = function(EE) {
+             return kE(this, EE)
+ ... (39 more added lines; see GitHub link above)
```

#### 175. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L3255-L3270` → after: `L3982-L3987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR3982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L3982-L3987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L3982-L3987) · [Before (L3255-L3270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L3255-L3270)

```diff
-     function Xe(ee, Pe) {
-       const Ne = ue.l[Pe.policy];
-       if (void 0 !== Pe.builtIn) return ee.setShaderPackPreset((0, Me.f)(Pe.builtIn, Pe.plantless), Ne);
-       const qe = (0, He.c)(Pe.variants);
-       return ee.setShaderPack(qe.variantFlags, qe.hooks, qe.moduleCodes, (0, ue.I)(Pe.layers), Ne, Pe.keepCircleShadows)
-     }
-     var de = Ne(41538);
-     const Ve = 0,
-       Fe = 1,
-       Se = 2,
-       Ze = 3,
-       je = 4,
-       Ke = "shaderPack:failedToCompile";
-     class ze extends Error {
-       constructor(ee) {
-         super(`the shader pack can't run in this game: ${ee}`), this.messageKey = ee, this.name = "ShaderPackJoinError"
+     function xX(EE, mE, XE) {
+       let uE = 0;
+       for (let OE = 0; OE < XE; OE++) {
+         const XE = EE[mE + OE];
+         if (void 0 === XE) break;
+         uE += XE * 16 ** OE
```

#### 176. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L3277-L3278` → after: `L3993-L3998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR3993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L3993-L3998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L3993-L3998) · [Before (L3277-L3278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L3277-L3278)

```diff
-       var Pe;
-       return null !== (Pe = ee.harnessPolicy) && void 0 !== Pe ? Pe : ke
+       const mE = [];
+       for (let XE = 0; XE < EE.length; XE++) {
+         let uE = Number(EE[XE]);
+         for (let EE = 0; uE || EE < mE.length; EE++) uE += 10 * (mE[EE] || 0), mE[EE] = uE % 16, uE = (uE - mE[EE]) / 16
+       }
+       return mE
```

#### 177. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L3281-L3328` → after: `L4001-L4013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR4001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L4001-L4013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L4001-L4013) · [Before (L3281-L3328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L3281-L3328)

```diff
-       constructor(ee) {
-         this.deps = ee, this.pagePack = void 0, this.loaded = null, this.policy = ke, this.failedPolicies = new Set, this.fallbackPolicies = new Map, this.refused = !1, this.joined = !1, this.playing = !1, this.game = 0, this.replayGame = null, this.failedWhileJoining = !1, this. … [truncated]
-           status: "none"
-         }))).then((async ee => (this.loaded = ee, "active" === ee.status && (this.handOverToPreviews(ee.pack, De(ee)), this.policy = await this.homePolicy(ee), this.handOver()), ee)))
-       }
-       async join(ee) {
-         this.leave();
-         const Pe = this.game,
-           [Ne, ye] = await Promise.all([this.pagePack, this.policyOf(ee)]);
-         if (Pe !== this.game || "none" === Ne.status || We) return null;
-         const Ye = "active" === Ne.status ? (0, Me.t)(Ne.pack, ye) : (0, qe.p)(Ne.variants, ye);
-         if (Ye && "active" === Ne.status && null === this.packCore()) return this.joined = !0, this.offInThisGame = !0, this.couldntRun = this.deps.noWebGpu.messageKey, null;
-         if (Ye) {
-           const ee = this.cantRun(Ne, ye);
-           if (null !== ee) return ee
-         } else if ("blocked" === Ne.status || null === this.packCore()) return null;
- ... (32 more removed lines; see GitHub link above)
+       static fromString(EE) {
+         return new FX(function(EE) {
+           const mE = NX(EE),
+             XE = Array(4);
+           for (let uE = 0; uE < 4; uE++) XE[3 - uE] = xX(mE, 4 * uE, 4);
+           return XE
+         }(EE), EE)
+       }
+       static fromBit(EE) {
+         const mE = Array(4),
+           XE = Math.floor(EE / 16);
+         for (let uE = 0; uE < 4; uE++) mE[3 - uE] = uE === XE ? 1 << EE - 16 * XE : 0;
+         return new FX(mE)
```

#### 178. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L3330-L3343` → after: `L4015-L4016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR4015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L4015-L4016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L4015-L4016) · [Before (L3330-L3343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L3330-L3343)

```diff
-       reachInJoinedGame() {
-         const ee = this.codeInJoinedGame();
-         return null === ee ? null : (0, de.h)(ee, this.policy)
-       }
-       implInJoinedGame() {
-         const ee = this.codeInJoinedGame();
-         return null === ee ? null : (0, de.e)(ee)
-       }
-       codeInJoinedGame() {
-         var ee;
-         return this.runsInJoinedGame() && "active" === (null === (ee = this.loaded) || void 0 === ee ? void 0 : ee.status) ? this.loaded.pack : null
-       }
-       couldntRunInJoinedGame() {
-         return this.couldntRun
+       constructor(EE, mE) {
+         this.parts = EE, this.str = mE
```

#### 179. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L3345-L3351` → after: `L4018-L4022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR4018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L4018-L4022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L4018-L4022) · [Before (L3345-L3351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L3345-L3351)

```diff
-       playable() {
-         if (this.joined && !this.playing)
-           if (this.playing = !0, this.failedWhileJoining) this.fail(Ke);
-           else {
-             null !== this.couldntRun ? this.notify(te.d, this.couldntRun) : this.offInThisGame && this.notify("shaderPack:offInThisGame");
-             for (const [ee, Pe] of this.fallbackPolicies) Pe.has(this.policy) && this.notifyFallback(ee)
-           }
+       and(EE) {
+         let {
+           parts: mE
+         } = EE;
+         return new FX(this.parts.map(((EE, XE) => EE & mE[XE])))
```

#### 180. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L3353-L3354` → after: `L4024-L4028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR4024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L4024-L4028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L4024-L4028) · [Before (L3353-L3354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L3353-L3354)

```diff
-       leave() {
-         this.game++, this.joined = !1, this.playing = !1, this.failedWhileJoining = !1, this.offInThisGame = !1, this.couldntRun = null, this.notified.clear()
+       or(EE) {
+         let {
+           parts: mE
+         } = EE;
+         return new FX(this.parts.map(((EE, XE) => EE | mE[XE])))
```

#### 181. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L3356-L3379` → after: `L4030-L4034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR4030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L4030-L4034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L4030-L4034) · [Before (L3356-L3379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L3356-L3379)

```diff
-       coreErrors(ee) {
-         for (const {
-             code: Pe,
-             detail: Ne
-           }
-           of ee) {
-           if (Pe !== me.k.RenderShaderPackNotRun) continue;
-           const ee = 255 & Ne;
-           if (null === this.deps.looks || ee === Ze) switch (ee) {
-             case Ve:
-               this.refused = !0, this.failed();
-               break;
-             case Fe:
-               this.failedPolicies.add(this.policy), this.failed();
-               break;
-             case Se:
- ... (8 more removed lines; see GitHub link above)
+       xor(EE) {
+         let {
+           parts: mE
+         } = EE;
+         return new FX(this.parts.map(((EE, XE) => EE ^ mE[XE])))
```

#### 182. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L3381-L3399` → after: `L4036-L4037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR4036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L4036-L4037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L4036-L4037) · [Before (L3381-L3399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L3381-L3399)

```diff
-       dropToClassic() {
-         if (We) return;
-         We = !0, this.deps.droppedToClassic();
-         const {
-           looks: ee,
-           core: Pe,
-           previews: Ne
-         } = this.deps, Me = () => {
-           for (const ee of [Pe, Ne]) null !== ee && ee.setShaderPack(void 0, new Uint8Array, [], new Uint32Array, 0, !1)
-         };
-         if (null === ee) return void Me();
-         (async () => {
-           for (let Ne = 1;; Ne++) try {
-             return void await ee.ensure("classic")
-           } catch (Pe) {
-             if (3 === Ne) return void this.deps.warn("the default's WebGL2 look did not load: terrain waits for it", Pe);
- ... (3 more removed lines; see GitHub link above)
+       not() {
+         return new FX(this.parts.map((EE => ~EE)))
```

#### 183. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L3401-L3402` → after: `L4039-L4043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR4039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L4039-L4043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L4039-L4043) · [Before (L3401-L3402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L3401-L3402)

```diff
-       failed() {
-         this.runsInJoinedGame() && (this.playing ? this.fail(Ke) : this.failedWhileJoining = !0)
+       equals(EE) {
+         let {
+           parts: mE
+         } = EE;
+         return this.parts.every(((EE, XE) => EE === mE[XE]))
```

#### 184. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L3404-L3406` → after: `L4045-L4051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR4045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L4045-L4051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L4045-L4051) · [Before (L3404-L3406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L3404-L3406)

```diff
-       fail(ee) {
-         const Pe = this.replayGame !== this.game;
-         this.leave(), this.deps.failInGame(ee, Pe)
+       toString() {
+         if (null != this.str) return this.str;
+         const EE = new Array(16);
+         return this.parts.forEach(((mE, XE) => {
+           const uE = NX(mE.toString());
+           for (let OE = 0; OE < 4; OE++) EE[OE + 4 * XE] = uE[3 - OE] || 0
+         })), this.str = WX.CI(EE, 16).toString()
```

#### 185. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L3408-L3409` → after: `L4053-L4054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR4053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L4053-L4054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L4053-L4054) · [Before (L3408-L3409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L3408-L3409)

```diff
-       notifyFallback(ee) {
-         this.notified.has(ee) || (this.notified.add(ee), this.notify(te.g[ee].notice))
+       toJSON() {
+         return this.toString()
```

#### 186. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L3411-L3413` → after: `L4056-L4061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR4056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L4056-L4061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L4056-L4061) · [Before (L3411-L3413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L3411-L3413)

```diff
-       notify(ee, Pe) {
-         const Ne = this.game;
-         this.deps.notify(ee, (() => Ne === this.game && this.joined), Pe)
+     }
+     const wX = function() {
+       try {
+         return BigInt, !0
+       } catch (EE) {
+         return !1
```

#### 187. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L3415-L3417` → after: `L4063-L4126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR4063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L4063-L4126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L4063-L4126) · [Before (L3415-L3417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L3415-L3417)

```diff
-       packCore() {
-         const ee = this.loaded;
-         return null === this.deps.looks || "active" === (null === ee || void 0 === ee ? void 0 : ee.status) && void 0 !== ee.pack.builtIn ? this.deps.core : null
+     }();
+     wX && null == BigInt.prototype.toJSON && (BigInt.prototype.toJSON = function() {
+       return this.toString()
+     });
+     const GX = {},
+       vX = wX ? function(EE) {
+         return BigInt(EE)
+       } : function(EE) {
+         return EE instanceof FX ? EE : ("number" === typeof EE && (EE = EE.toString()), null != GX[EE] || (GX[EE] = FX.fromString(EE)), GX[EE])
+       },
+       nX = vX(0),
+       VX = wX ? function() {
+         return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : nX) & (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nX)
+       } : function() {
+         let EE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nX;
+         return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : nX).and(EE)
+ ... (48 more added lines; see GitHub link above)
```

#### 188. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L3419` → after: `L4128-L4194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR4128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L4128-L4194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L4128-L4194) · [Before (L3419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L3419)

```diff
-       handOver() {
+     };
+     ! function(EE) {
+       EE[EE.CLOSE_NORMAL = 1e3] = "CLOSE_NORMAL", EE[EE.CLOSE_UNSUPPORTED = 1003] = "CLOSE_UNSUPPORTED", EE[EE.CLOSE_ABNORMAL = 1006] = "CLOSE_ABNORMAL", EE[EE.INVALID_CLIENTID = 4e3] = "INVALID_CLIENTID", EE[EE.INVALID_ORIGIN = 4001] = "INVALID_ORIGIN", EE[EE.RATELIMITED = 4002] … [truncated]
+     }(ZX || (ZX = {})),
+     function(EE) {
+       EE[EE.INVALID_PAYLOAD = 4e3] = "INVALID_PAYLOAD", EE[EE.INVALID_COMMAND = 4002] = "INVALID_COMMAND", EE[EE.INVALID_GUILD = 4003] = "INVALID_GUILD", EE[EE.INVALID_EVENT = 4004] = "INVALID_EVENT", EE[EE.INVALID_CHANNEL = 4005] = "INVALID_CHANNEL", EE[EE.INVALID_PERMISSIONS =  … [truncated]
+     }(dX || (dX = {})),
+     function(EE) {
+       EE.LANDSCAPE = "landscape", EE.PORTRAIT = "portrait"
+     }(aX || (aX = {})),
+     function(EE) {
+       EE.MOBILE = "mobile", EE.DESKTOP = "desktop"
+     }(tX || (tX = {}));
+     Object.freeze({
+       CREATE_INSTANT_INVITE: Eu.getFlag(0),
+       KICK_MEMBERS: Eu.getFlag(1),
+ ... (51 more added lines; see GitHub link above)
```

#### 189. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L3421-L3442` → after: `L4196-L4201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR4196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L4196-L4201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L4196-L4201) · [Before (L3421-L3442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L3421-L3442)

```diff
-         const Pe = this.packCore();
-         null !== Pe && "active" === (null === (ee = this.loaded) || void 0 === ee ? void 0 : ee.status) && (Xe(Pe, {
-           ...this.loaded.pack,
-           policy: this.policy
-         }) || (this.refused = !0, this.deps.warn("the core refused the shader pack: the games it runs in fail", null)))
-       }
-       handOverToPreviews(ee, Pe) {
-         const {
-           previews: Ne
-         } = this.deps;
-         null === Ne || null !== this.deps.looks && void 0 === ee.builtIn || Xe(Ne, {
-           ...ee,
-           policy: Pe
-         })
-       }
-       homePolicy(ee) {
- ... (6 more removed lines; see GitHub link above)
+         const [uE] = null !== (XE = Object.entries(EE).find((EE => {
+           let [, XE] = EE;
+           return XE === mE
+         }))) && void 0 !== XE ? XE : [];
+         return null != mE && void 0 === uE ? EE.UNHANDLED : mE
+       }), Zm().or(dm()))
```

#### 190. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L3447-L3458` → after: `L4204-L4207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR4204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L4204-L4207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L4204-L4207) · [Before (L3447-L3458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L3447-L3458)

```diff
-     function Ae(ee, Pe, qe, ye, se) {
-       let Qe = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
-       const xe = Promise.all([Promise.resolve().then((() => Ne(5829))), Promise.resolve().then((() => Ne(5839)))]).then((Pe => {
-         let [{
-           noteShaderPackPresetRenderer: Ne
-         }, {
-           noteShaderPackPresetV2Renderer: Me,
-           presetV2RendererOf: qe
-         }] = Pe;
-         Ne((() => Promise.resolve(null !== ee && "webgpu" === (null === se || void 0 === se ? void 0 : se.backend)))), Me(qe(null !== ee, se))
-       })).catch((ee => {
-         ye("the shader pack preset test could not load", ee)
+     function Xu(EE) {
+       const mE = Ym().transform((mE => {
+         const XE = EE.safeParse(mE);
+         return XE.success ? XE.data : EE._def.defaultValue()
```

#### 191. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L3460-L3524` → after: `L4209-L4419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR4209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L4209-L4419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L4209-L4419) · [Before (L3460-L3524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L3460-L3524)

```diff
-       return pe || (pe = !0, Ye.l.subscribe(ve, (ee => {
-         let {
-           translationKey: Pe,
-           stillCurrent: Ne,
-           reasonKey: Me
-         } = ee;
-         Ne() && Ye.l.Dx("chat", (0, te.j)(Pe, Me))
-       }))), new Je({
-         load: async () => (await xe, async function(ee, Pe) {
-           const {
-             shaderPackPage: qe,
-             harnessShaderPackMode: ye
-           } = await Promise.resolve().then((() => Ne(5762))), Ye = await qe.load();
-           if ("active" !== Ye.status) return Ye;
-           const {
-             pack: te
- ... (49 more removed lines; see GitHub link above)
+       return mE.overlayType = EE, mE
+     }
+     const uu = fX.object({
+         image_url: fX.string()
+       }).describe('Response for "INITIATE_IMAGE_UPLOAD" Command'),
+       Ou = fX.object({
+         mediaUrl: fX.string().max(1024)
+       }).describe('Request for "OPEN_SHARE_MOMENT_DIALOG" Command'),
+       pu = fX.object({
+         access_token: fX.union([fX.string(), fX.null()]).optional()
+       }).describe('Request for "AUTHENTICATE" Command'),
+       lu = fX.object({
+         access_token: fX.string(),
+         user: fX.object({
+           username: fX.string(),
+           discriminator: fX.string(),
+ ... (195 more added lines; see GitHub link above)
```

#### 192. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L3526-L3534` → after: `L4421-L4423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR4421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L4421-L4423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L4421-L4423) · [Before (L3526-L3534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L3526-L3534)

```diff
-         failInGame: (ee, Pe) => {
-           Pe && Ne.e(330).then((() => Ne(43839))).then((ee => {
-             let {
-               reportShaderPackFailedInGame: Pe
-             } = ee;
-             Pe()
-           })).catch((ee => {
-             ye("the shader pack's failure could not be reported", ee)
-           })), Ye.l.Dx(te.f, ee)
+         [bu.OPEN_SHARE_MOMENT_DIALOG]: {
+           request: Ou,
+           response: Hu
```

#### 193. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L3536-L3545` → after: `L4425-L4427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR4425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L4425-L4427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L4425-L4427) · [Before (L3536-L3545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L3536-L3545)

```diff
-         looks: Qe,
-         droppedToClassic: () => {
-           (0, le.e)(), Ne.e(330).then((() => Ne(43839))).then((ee => {
-             let {
-               reportLowDroppedToClassic: Pe
-             } = ee;
-             Pe()
-           })).catch((ee => {
-             ye("the built-in Low's drop to the default look could not be reported", ee)
-           }))
+         [bu.AUTHENTICATE]: {
+           request: pu,
+           response: lu
```

#### 194. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L3547-L3576` → after: `L4429-L5082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR4429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L4429-L5082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L4429-L5082) · [Before (L3547-L3576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L3547-L3576)

```diff
-         warn: ye
-       })
-     }
-     async function ne(ee) {
-       var Pe;
-       const [{
-         shaderPackPage: Me,
-         harnessShaderPackMode: qe
-       }, {
-         getShaderPackPolicy: ye
-       }] = await Promise.all([Promise.resolve().then((() => Ne(5762))), Ne.e(331).then((() => Ne(54993)))]);
-       return await Me.load(), null !== (Pe = qe()) && void 0 !== Pe ? Pe : ye(ee)
-     }
-   },
-   41562: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
- ... (14 more removed lines; see GitHub link above)
+         [bu.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS]: {
+           request: hu,
+           response: Uu
+         },
+         [bu.SHARE_INTERACTION]: {
+           request: Du,
+           response: qu
+         },
+         [bu.SHARE_LINK]: {
+           request: Cu,
+           response: Iu
+         },
+         [bu.GET_RELATIONSHIPS]: {
+           request: hu,
+           response: cu
+         },
+ ... (638 more added lines; see GitHub link above)
```

#### 195. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L3578` → after: `L5084-L5166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR5084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L5084-L5166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L5084-L5166) · [Before (L3578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L3578)

```diff
-     }
+     };
+     const yO = CX({}).nullable(),
+       bO = CX({
+         code: Zm()
+       }),
+       HO = CX({
+         guilds: qX(CX({
+           id: Zm(),
+           name: Zm()
+         }))
+       }),
+       hO = CX({
+         id: Zm(),
+         name: Zm(),
+         icon_url: Zm().optional(),
+         members: qX(Ru)
+ ... (67 more added lines; see GitHub link above)
```

#### 196. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L3581-L3593` → after: `L5169-L5276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR5169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L5169-L5276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L5169-L5276) · [Before (L3581-L3593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L3581-L3593)

```diff
-       if (!ee.startsWith(ye)) return null;
-       const Pe = Number(ee.slice(ye.length));
-       return Number.isInteger(Pe) && Pe >= 0 ? Pe : null
-     }
-     async function se() {
-       const ee = await Ne.e(10).then((() => Ne(39170)));
-       return {
-         atlasSheets: ee.blockAtlasUrls,
-         texture: Pe => {
-           var Ne, Me, ye;
-           return null !== (Ne = null !== (Me = null !== (ye = ee.animatedBlockTextures[Pe]) && void 0 !== ye ? ye : ee.rotatedBlockTextures[Pe]) && void 0 !== Me ? Me : qe.b[Pe]) && void 0 !== Ne ? Ne : null
-         }
-       }
+       let {
+         cmd: mE,
+         data: XE
+       } = EE;
+       switch (mE) {
+         case Qu.AUTHORIZE:
+           return bO.parse(XE);
+         case Qu.CAPTURE_SHORTCUT:
+           return sO.parse(XE);
+         case Qu.ENCOURAGE_HW_ACCELERATION:
+           return xO.parse(XE);
+         case Qu.GET_CHANNEL:
+           return jO.parse(XE);
+         case Qu.GET_CHANNELS:
+           return zO.parse(XE);
+         case Qu.GET_CHANNEL_PERMISSIONS:
+ ... (92 more added lines; see GitHub link above)
```

#### 197. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L3595-L3612` → after: `L5278-L5283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR5278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L5278-L5283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L5278-L5283) · [Before (L3595-L3612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L3595-L3612)

```diff
-     async function Qe(ee) {
-       const Pe = new AbortController,
-         Ne = setTimeout((() => {
-           Pe.abort(new DOMException(`${ee} took over ${Ye} ms`, "TimeoutError"))
-         }), Ye);
-       let Me;
-       try {
-         const Ne = await fetch(ee, {
-           signal: Pe.signal
-         });
-         if (!Ne.ok) throw new te(ee, Ne.status);
-         Me = await Ne.blob()
-       } finally {
-         clearTimeout(Ne)
-       }
-       const qe = await createImageBitmap(Me, {
- ... (2 more removed lines; see GitHub link above)
+ 
+     function kO(EE, mE, XE) {
+       let uE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {};
+       const OE = Su.extend({
+         cmd: yX(mE),
+         data: XE
```

#### 198. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L3614-L3617` → after: `L5285-L5291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR5285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L5285-L5291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L5285-L5291) · [Before (L3614-L3617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L3614-L3617)

```diff
-       try {
-         return Re(qe)
-       } finally {
-         qe.close()
+       return async XE => {
+         const pE = await EE({
+           cmd: mE,
+           args: XE,
+           transfer: uE(XE)
+         });
+         return OE.parse(pE).data
```

#### 199. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L3623-L3661` → after: `L5296-L5354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR5296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L5296-L5354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L5296-L5354) · [Before (L3623-L3661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L3623-L3661)

```diff
-       const {
-         width: Pe,
-         height: Ne
-       } = ee, qe = Math.max(1, Math.min(Ne, xe)), ye = (0, Me.h)(Pe, qe, {
-         willReadFrequently: !0
-       });
-       if (!ye) throw new Error("no 2D context to read the texture back");
-       ye.globalCompositeOperation = "copy";
-       const Ye = new Uint8Array(Pe * Ne * 4);
-       for (let Me = 0; Me < Ne; Me += qe) {
-         const te = Math.min(qe, Ne - Me);
-         ye.drawImage(ee, 0, Me, Pe, te, 0, 0, Pe, te), Ye.set(ye.getImageData(0, 0, Pe, te).data, Me * Pe * 4)
-       }
-       return {
-         width: Pe,
-         height: Ne,
- ... (23 more removed lines; see GitHub link above)
+       let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
+       const XE = ju[EE].response,
+         uE = Su.extend({
+           cmd: yX(EE),
+           data: XE
+         });
+       return XE => async OE => {
+         const pE = await XE({
+           cmd: EE,
+           args: OE,
+           transfer: mE(OE)
+         });
+         return uE.parse(pE).data
+       }
+     }
+     const ZO = EE => kO(EE, Qu.AUTHORIZE, bO),
+ ... (43 more added lines; see GitHub link above)
```

#### 200. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L3663-L3668` → after: `L5356-L5361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR5356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L5356-L5361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L5356-L5361) · [Before (L3663-L3668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L3663-L3668)

```diff
-             const Pe = await Qe;
-             if (Pe.pixels.byteLength !== Pe.width * Pe.height * 4) throw new Error(`decoded ${Pe.pixels.byteLength} bytes for ${Pe.width}x${Pe.height} texels`);
-             return {
-               name: ee,
-               texture: Pe
-             }
+             const uE = await mE({
+               cmd: XE,
+               args: EE,
+               transfer: pE(EE)
+             });
+             return lE.parse(uE).data
```

#### 201. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L3670-L3674` → after: `L5363-L5372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR5363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L5363-L5372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L5363-L5372) · [Before (L3670-L3674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L3670-L3674)

```diff
-             return Me.push({
-               name: ee,
-               url: se,
-               error: xe
-             }), null
+             if (uE.code === dX.INVALID_PAYLOAD) {
+               const uE = OE(EE),
+                 UE = await mE({
+                   cmd: XE,
+                   args: uE,
+                   transfer: pE(uE)
+                 });
+               return lE.parse(UE).data
+             }
+             throw uE
```

#### 202. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L3676-L3701` → after: `L5374-L5399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR5374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L5374-L5399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L5374-L5399) · [Before (L3676-L3701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L3676-L3701)

```diff
-         }))),
-         Ye = qe.filter((ee => null !== ee)),
-         te = new Uint32Array(2 * Ye.length);
-       Ye.forEach(((ee, Pe) => {
-         let {
-           texture: Ne
-         } = ee;
-         te[2 * Pe] = Ne.width, te[2 * Pe + 1] = Ne.height
-       }));
-       return {
-         handOver: {
-           names: Ye.map((ee => {
-             let {
-               name: Pe
-             } = ee;
-             return Pe
- ... (10 more removed lines; see GitHub link above)
+         }
+       }({
+         sendCommand: EE,
+         cmd: Qu.SET_ORIENTATION_LOCK_STATE,
+         response: yO,
+         fallbackTransform: qp
+       }),
+       Ip = EE => kO(EE, Qu.START_PURCHASE, KO),
+       cp = EE => kO(EE, Qu.USER_SETTINGS_GET_LOCALE, WO),
+       Lp = rO(bu.AUTHENTICATE),
+       Mp = rO(bu.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS),
+       ep = rO(bu.GET_QUEST),
+       Ap = rO(bu.GET_QUEST_ENROLLMENT_STATUS),
+       Pp = rO(bu.GET_RELATIONSHIPS),
+       op = rO(bu.GET_USER),
+       Jp = rO(bu.INITIATE_IMAGE_UPLOAD),
+ ... (10 more added lines; see GitHub link above)
```

#### 203. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L3704` → after: `L5402-L5409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR5402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L5402-L5409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L5402-L5409) · [Before (L3704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L3704)

```diff
-     const me = [2e3, 1e4, 3e4, 6e4, 12e4];
+     const Qp = ["log", "warn", "debug", "info", "error"];
+     var Sp = {
+       randomUUID: "undefined" !== typeof crypto && crypto.randomUUID && crypto.randomUUID.bind(crypto)
+     };
+     let ip;
+     const sp = new Uint8Array(16);
+     const Rp = [];
+     for (let Tl = 0; Tl < 256; ++Tl) Rp.push((Tl + 256).toString(16).slice(1));
```

#### 204. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L3706` → after: `L5411-L5431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR5411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L5411-L5431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L5411-L5431) · [Before (L3706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L3706)

```diff
-     function he() {}
+     function Bp(EE, mE, XE) {
+       if (Sp.randomUUID && !mE && !EE) return Sp.randomUUID();
+       const uE = (EE = EE || {}).random ?? EE.rng?.() ?? function() {
+         if (!ip) {
+           if ("undefined" === typeof crypto || !crypto.getRandomValues) throw new Error("crypto.getRandomValues() not supported. See https://github.com/uuidjs/uuid#getrandomvalues-not-supported");
+           ip = crypto.getRandomValues.bind(crypto)
+         }
+         return ip(sp)
+       }();
+       if (uE.length < 16) throw new Error("Random bytes length must be >= 16");
+       return uE[6] = 15 & uE[6] | 64, uE[8] = 63 & uE[8] | 128,
+         function(EE) {
+           let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+           return (Rp[EE[mE + 0]] + Rp[EE[mE + 1]] + Rp[EE[mE + 2]] + Rp[EE[mE + 3]] + "-" + Rp[EE[mE + 4]] + Rp[EE[mE + 5]] + "-" + Rp[EE[mE + 6]] + Rp[EE[mE + 7]] + "-" + Rp[EE[mE + 8]] + Rp[EE[mE + 9]] + "-" + Rp[EE[mE + 10]] + Rp[EE[mE + 11]] + Rp[EE[mE + 12]] + Rp[EE[mE + 13] … [truncated]
+         }(uE)
+     }
+ ... (5 more added lines; see GitHub link above)
```

#### 205. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L3708-L3731` → after: `L5433-L5503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR5433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L5433-L5503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L5433-L5503) · [Before (L3708-L3731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L3708-L3731)

```diff
-       constructor(ee) {
-         let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : me,
-           Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1048576;
-         this.core = ee, this.retryMs = Pe, this.keepBelow = Ne, this.started = 0, this.landed = 0, this.current = null, this.restoring = null
-       }
-       async swap(ee) {
-         let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : se,
-           Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-         const Me = ++this.started,
-           qe = {
-             decode: Ne.decode,
-             wholeAtlas: Ne.wholeAtlas
-           };
-         return this.loadAndHandOver(Pe, qe, ee, (() => {
-           var ee;
-           return Me < this.landed || !1 === (null === (ee = Ne.wanted) || void 0 === ee ? void 0 : ee.call(Ne))
- ... (8 more removed lines; see GitHub link above)
+       getTransfer(EE) {
+         var mE;
+         switch (EE.cmd) {
+           case Qu.SUBSCRIBE:
+           case Qu.UNSUBSCRIBE:
+             return;
+           default:
+             return null !== (mE = EE.transfer) && void 0 !== mE ? mE : void 0
+         }
+       }
+       constructor(EE, mE) {
+         var XE;
+         if (this.sdkVersion = "2.5.0", this.mobileAppVersion = null, this.source = null, this.sourceOrigin = "", this.eventBus = new IE, this.pendingCommands = new Map, this.sendCommand = EE => {
+             var mE;
+             if (null == this.source) throw new Error("Attempting to send message before initialization");
+             const XE = Bp();
+ ... (55 more added lines; see GitHub link above)
```

#### 206. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L3733-L3734` → after: `L5505-L5521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR5505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L5505-L5521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L5505-L5521) · [Before (L3733-L3734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L3733-L3734)

```diff
-           }
-         })
+           }, this.isReady = !1, this.clientId = EE, this.configuration = null !== mE && void 0 !== mE ? mE : {
+             disableConsoleLogOverride: !1
+           }, "undefined" !== typeof window && window.addEventListener("message", this.handleMessage), "undefined" === typeof window) return this.frameId = "", this.instanceId = "", this.customId = null, this.referrerId = null, this.platform = tX.DESKTOP, this.guildId = null, this … [truncated]
+         const uE = new URLSearchParams(this._getSearch()),
+           OE = uE.get("frame_id");
+         if (!OE) throw new Error("frame_id query param is not defined");
+         this.frameId = OE;
+         const pE = uE.get("instance_id");
+         if (!pE) throw new Error("instance_id query param is not defined");
+         this.instanceId = pE;
+         const lE = uE.get("platform");
+         if (!lE) throw new Error("platform query param is not defined");
+         if (lE !== tX.DESKTOP && lE !== tX.MOBILE) throw new Error(`Invalid query param "platform" of "${lE}". Valid values are "${tX.DESKTOP}" or "${tX.MOBILE}"`);
+         this.platform = lE, this.customId = uE.get("custom_id"), this.referrerId = uE.get("referrer_id"), this.guildId = uE.get("guild_id"), this.channelId = uE.get("channel_id"), this.locationId = uE.get("location_id"), this.mobileAppVersion = uE.get("mobile_app_version"), [this … [truncated]
+           var EE;
+           return [null !== (EE = window.parent.opener) && void 0 !== EE ? EE : window.parent, document.referrer ? document.referrer : "*"]
+ ... (1 more added lines; see GitHub link above)
```

#### 207. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L3736` → after: `L5523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR5523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L5523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L5523) · [Before (L3736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L3736)

```diff
-       restore(ee) {
+       close(EE, mE) {
```

#### 208. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L3738-L3747` → after: `L5525-L5554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR5525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L5525-L5554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L5525-L5554) · [Before (L3738-L3747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L3738-L3747)

```diff
-         const Ne = this.current;
-         if (null === Ne) return Promise.resolve(null);
-         if ((null === (Pe = this.restoring) || void 0 === Pe ? void 0 : Pe.mine) === Ne.mine) return this.restoring.done;
-         const Me = {
-           mine: Ne.mine,
-           done: this.restoreLanded(Ne, ee).finally((() => {
-             this.restoring === Me && (this.restoring = null)
-           }))
-         };
-         return this.restoring = Me, Me.done
+         window.removeEventListener("message", this.handleMessage);
+         const uE = Bp();
+         null === (XE = this.source) || void 0 === XE || XE.postMessage([fp.CLOSE, {
+           code: EE,
+           message: mE,
+           nonce: uE
+         }], this.sourceOrigin)
+       }
+       async subscribe(EE, mE) {
+         for (var XE = arguments.length, uE = new Array(XE > 2 ? XE - 2 : 0), OE = 2; OE < XE; OE++) uE[OE - 2] = arguments[OE];
+         const [pE] = uE, lE = this.eventBus.listenerCount(EE), UE = this.eventBus.on(EE, mE);
+         return Object.values(eO).includes(EE) && EE !== eO.READY && 0 === lE && await this.sendCommand({
+           cmd: Qu.SUBSCRIBE,
+           args: pE,
+           evt: EE
+         }), UE
+ ... (14 more added lines; see GitHub link above)
```

#### 209. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L3749-L3765` → after: `L5556-L5560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR5556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L5556-L5560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L5556-L5560) · [Before (L3749-L3765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L3749-L3765)

```diff
-       async restoreLanded(ee, Pe) {
-         const Ne = () => this.landed !== ee.mine,
-           {
-             Ax: Me
-           } = ee;
-         if (null !== Me) return this.stopped() ? null : this.core.setTerrainTextures(Me.names, Me.textures, Me.sizes);
-         let qe = Pe;
-         for (let ye = 0;; ye++) {
-           const Pe = this.retryMs.at(ye),
-             Me = {
-               allOrNothingExcept: void 0 === Pe ? void 0 : ee.failed
-             },
-             Ye = await this.loadAndHandOver(ee.sources, ee.load, qe, Ne, Me);
-           if (!1 !== Ye || void 0 === Pe || this.stopped()) return Ye;
-           if (qe = he, await new Promise((ee => {
-               setTimeout(ee, Pe)
- ... (1 more removed lines; see GitHub link above)
+       parseMajorMobileVersion() {
+         if (this.mobileAppVersion && this.mobileAppVersion.includes(".")) try {
+           return parseInt(this.mobileAppVersion.split(".")[0])
+         } catch (EE) {
+           return -1
```

#### 210. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L3768-L3774` → after: `L5564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR5564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L5564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L5564) · [Before (L3768-L3774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L3768-L3774)

```diff
-       stopped() {
-         return !0 === this.core.isStopped
-       }
-       async loadAndHandOver(ee, Pe, Ne, Me) {
-         let qe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
-         if (this.stopped()) return null;
-         const ye = this.core.terrainTextureNames();
+       handshake() {
```

#### 211. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L3776-L3777` → after: `L5566-L5606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR5566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L5566-L5606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L5566-L5606) · [Before (L3776-L3777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L3776-L3777)

```diff
-         if (0 === ye.length) return null === (Ye = qe.onTaken) || void 0 === Ye || Ye.call(qe, null, new Set), !0;
-         let te, se;
+         const mE = {
+             v: 1,
+             encoding: "json",
+             client_id: this.clientId,
+             frame_id: this.frameId
+           },
+           XE = this.parseMajorMobileVersion();
+         (this.platform === tX.DESKTOP || XE >= 250) && (mE.sdk_version = this.sdkVersion), null === (EE = this.source) || void 0 === EE || EE.postMessage([fp.HANDSHAKE, mE], this.sourceOrigin)
+       }
+       addOnReadyListener() {
+         this.eventBus.once(eO.READY, (() => {
+           this.overrideConsoleLogging(), this.isReady = !0
+         }))
+       }
+       overrideConsoleLogging() {
+         if (this.configuration.disableConsoleLogOverride) return;
+ ... (25 more added lines; see GitHub link above)
```

#### 212. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L3779` → after: `L5608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR5608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L5608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L5608) · [Before (L3779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L3779)

```diff
-           te = await ee(), se = await Le(ye, te, Pe.decode)
+           uE = YO(EE)
```

#### 213. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L3781-L3785` → after: `L5610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR5610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L5610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L5610) · [Before (L3781-L3785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L3781-L3785)

```diff
-           return Me() ? null : (Ne({
-             name: null,
-             url: null,
-             error: ue
-           }), !1)
+           return console.error("Failed to parse", EE), void console.error(OE)
```

#### 214. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L3787-L3826` → after: `L5612-L5619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR5612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L5612-L5619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L5612-L5619) · [Before (L3787-L3826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L3787-L3826)

```diff
-         if (Me() || this.stopped()) return null;
-         for (const le of se.failures) Ne(le);
-         const Qe = qe.allOrNothingExcept;
-         if (void 0 !== Qe && se.failures.some((ee => {
-             let {
-               name: Pe
-             } = ee;
-             return null === Pe || !Qe.has(Pe)
-           })) || !0 === Pe.wholeAtlas && se.failures.some((ee => {
-             let {
-               name: Pe
-             } = ee;
-             return null === Pe || null !== le(Pe)
-           }))) return !1;
-         const {
-           handOver: xe
- ... (24 more removed lines; see GitHub link above)
+         if ("DISPATCH" === uE.cmd) this.eventBus.emit(uE.evt, uE.data);
+         else {
+           if (uE.evt === MO) {
+             if (null != uE.nonce) return null === (mE = this.pendingCommands.get(uE.nonce)) || void 0 === mE || mE.reject(uE.data), void this.pendingCommands.delete(uE.nonce);
+             this.eventBus.emit("error", new zp(uE.data.code, uE.data.message))
+           }
+           if (null == uE.nonce) return void console.error("Missing nonce", EE);
+           null === (XE = this.pendingCommands.get(uE.nonce)) || void 0 === XE || XE.resolve(uE), this.pendingCommands.delete(uE.nonce)
```

#### 215. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L3828` → after: `L5621-L5623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR5621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L5621-L5623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L5621-L5623) · [Before (L3828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L3828)

```diff
-         return me
+       }
+       _getSearch() {
+         return "undefined" === typeof window ? "" : window.location.search
```

#### 216. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L3831-L3846` → after: `L5626-L5637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR5626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L5626-L5637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L5626-L5637) · [Before (L3831-L3846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L3831-L3846)

```diff
-   },
-   41575: (ee, Pe, Ne) => {
-     function Me(ee) {
-       return "fetch" === ee || "timeout" === ee || "integrity" === ee ? "download" : "browser"
-     }
-     Ne.d(Pe, {
-       d: () => qe,
-       h: () => le,
-       j: () => Qe,
-       k: () => te,
-       n: () => Ye,
-       p: () => se,
-       s: () => Me,
-       u: () => ye
-     });
-     const qe = "https://discord.gg/playbloxd";
+     var Wp, xp = 1e9,
+       Np = !0,
+       Fp = "[DecimalError] ",
+       wp = Fp + "Invalid argument: ",
+       Gp = Fp + "Exponent out of range: ",
+       vp = Math.floor,
+       np = Math.pow,
+       Vp = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i,
+       Yp = 1e7,
+       kp = 9007199254740991,
+       rp = vp(1286742750677284.5),
+       Zp = {};
```

#### 217. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L3849-L3872` → after: `L5640-L5645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR5640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L5640-L5645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L5640-L5645) · [Before (L3849-L3872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L3849-L3872)

```diff
-       return "download" === ee ? {
-         icon: "wifi",
-         title: "wasmScreens:downloadFailedTitle",
-         help: "wasmScreens:downloadFailedHelp",
-         helpValues: {},
-         discordLink: !1,
-         confirm: "general:tryAgain",
-         cancel: "general:back"
-       } : "memory" === ee || "noContext" === ee || "graphicsLost" === ee ? {
-         icon: "face-dizzy",
-         title: `wasmUnsupported:${ee}Title`,
-         help: `wasmUnsupported:${ee}Help${Pe?"App":""}`,
-         helpValues: {},
-         discordLink: !1,
-         confirm: "general:tryAgain",
-         cancel: "general:back"
- ... (8 more removed lines; see GitHub link above)
+       var XE, uE, OE, pE, lE, UE, DE, qE, CE = EE.constructor,
+         IE = CE.precision;
+       if (!EE.s || !mE.s) return mE.s || (mE = new CE(EE)), Np ? Ul(mE, IE) : mE;
+       if (DE = EE.d, qE = mE.d, lE = EE.e, OE = mE.e, DE = DE.slice(), pE = lE - OE) {
+         for (pE < 0 ? (uE = DE, pE = -pE, UE = qE.length) : (uE = qE, OE = lE, UE = DE.length), pE > (UE = (lE = Math.ceil(IE / 7)) > UE ? lE + 1 : UE + 1) && (pE = UE, uE.length = 1), uE.reverse(); pE--;) uE.push(0);
+         uE.reverse()
```

#### 218. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L3876-L3880` → after: `L5652-L5653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR5652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L5652-L5653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L5652-L5653) · [Before (L3876-L3880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L3876-L3880)

```diff
-     function Ye(ee, Pe) {
-       return {
-         ...ye(ee, Pe),
-         help: Pe ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${ee}StillHelp`
-       }
+     function ap(EE, mE, XE) {
+       if (EE !== ~~EE || EE < mE || EE > XE) throw Error(wp + EE)
```

#### 219. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L3884-L3891` → after: `L5657-L5800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR5657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L5657-L5800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L5657-L5800) · [Before (L3884-L3891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L3884-L3891)

```diff
-       return {
-         icon: "face-dizzy",
-         title: `wasmUnsupported:${ee}Title`,
-         help: "wasmScreens:noContextHelp",
-         helpValues: {},
-         discordLink: !1,
-         confirm: "general:tryAgain",
-         cancel: "general:back"
+       var mE, XE, uE, OE = EE.length - 1,
+         pE = "",
+         lE = EE[0];
+       if (OE > 0) {
+         for (pE += lE, mE = 1; mE < OE; mE++)(XE = 7 - (uE = EE[mE] + "").length) && (pE += Ol(XE)), pE += uE;
+         (XE = 7 - (uE = (lE = EE[mE]) + "").length) && (pE += Ol(XE))
+       } else if (0 === lE) return "0";
+       for (; lE % 10 === 0;) lE /= 10;
+       return pE + lE
+     }
+     Zp.absoluteValue = Zp.abs = function() {
+       var EE = new this.constructor(this);
+       return EE.s && (EE.s = 1), EE
+     }, Zp.comparedTo = Zp.cmp = function(EE) {
+       var mE, XE, uE, OE, pE = this;
+       if (EE = new pE.constructor(EE), pE.s !== EE.s) return pE.s || -EE.s;
+ ... (128 more added lines; see GitHub link above)
```

#### 220. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L3893` → after: `L5802-L5868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR5802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L5802-L5868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L5802-L5868) · [Before (L3893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L3893)

```diff
-     }
+       if (UE.eq(Wp)) return UE;
+       if (uE = DE.precision, EE.eq(Wp)) return Ul(UE, uE);
+       if (lE = (mE = EE.e) >= (XE = EE.d.length - 1), pE = UE.s, lE) {
+         if ((XE = qE < 0 ? -qE : qE) <= kp) {
+           for (OE = new DE(Wp), mE = Math.ceil(uE / 7 + 4), Np = !1; XE % 2 && Cl((OE = OE.times(UE)).d, mE), 0 !== (XE = vp(XE / 2));) Cl((UE = UE.times(UE)).d, mE);
+           return Np = !0, EE.s < 0 ? new DE(Wp).div(OE) : Ul(OE, uE)
+         }
+       } else if (pE < 0) throw Error(Fp + "NaN");
+       return pE = pE < 0 && 1 & EE.d[Math.max(mE, XE)] ? -1 : 1, UE.s = 1, Np = !1, OE = EE.times(pl(UE, uE + 12)), Np = !0, (OE = ml(OE)).s = pE, OE
+     }, Zp.toPrecision = function(EE, mE) {
+       var XE, uE, OE = this,
+         pE = OE.constructor;
+       return void 0 === EE ? uE = ql(OE, (XE = Xl(OE)) <= pE.toExpNeg || XE >= pE.toExpPos) : (ap(EE, 1, xp), void 0 === mE ? mE = pE.rounding : ap(mE, 0, 8), uE = ql(OE = Ul(new pE(OE), EE, mE), EE <= (XE = Xl(OE)) || XE <= pE.toExpNeg, EE)), uE
+     }, Zp.toSignificantDigits = Zp.tosd = function(EE, mE) {
+       var XE = this.constructor;
+       return void 0 === EE ? (EE = XE.precision, mE = XE.rounding) : (ap(EE, 1, xp), void 0 === mE ? mE = XE.rounding : ap(mE, 0, 8)), Ul(new XE(this), EE, mE)
+ ... (51 more added lines; see GitHub link above)
```

#### 221. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L3896-L3905` → after: `L5871-L5883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR5871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L5871-L5883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L5871-L5883) · [Before (L3896-L3905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L3896-L3905)

```diff
-       return {
-         icon: "face-dizzy",
-         title: "wasmScreens:crashTitle",
-         help: Pe ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
-         helpValues: {
-           code: ee.code
-         },
-         discordLink: Pe,
-         confirm: "general:reload",
-         cancel: "general:back"
+       var XE, uE, OE, pE, lE, UE = 0,
+         DE = 0,
+         qE = EE.constructor,
+         CE = qE.precision;
+       if (Xl(EE) > 16) throw Error(Gp + Xl(EE));
+       if (!EE.s) return new qE(Wp);
+       for (null == mE ? (Np = !1, lE = CE) : lE = mE, pE = new qE(.03125); EE.abs().gte(.1);) EE = EE.times(pE), DE += 5;
+       for (lE += Math.log(np(2, DE)) / Math.LN10 * 2 + 5 | 0, XE = uE = OE = new qE(Wp), qE.precision = lE;;) {
+         if (uE = Ul(uE.times(EE), lE), XE = XE.times(++UE), tp((pE = OE.plus(El(uE, XE, lE))).d).slice(0, lE) === tp(OE.d).slice(0, lE)) {
+           for (; DE--;) OE = Ul(OE.times(OE), lE);
+           return qE.precision = CE, null == mE ? (Np = !0, Ul(OE, CE)) : OE
+         }
+         OE = pE
```

#### 222. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L3909-L3918` → after: `L5887-L5889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR5887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L5887-L5889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L5887-L5889) · [Before (L3909-L3918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L3909-L3918)

```diff
-     function se() {
-       return {
-         icon: "face-dizzy",
-         title: "wasmScreens:turnstilePageTitle",
-         help: "wasmScreens:turnstilePageHelp",
-         helpValues: {},
-         discordLink: !1,
-         confirm: "general:ok",
-         cancel: null
-       }
+     function Xl(EE) {
+       for (var mE = 7 * EE.e, XE = EE.d[0]; XE >= 10; XE /= 10) mE++;
+       return mE
```

#### 223. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L3922-L3932` → after: `L5893-L5894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR5893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L5893-L5894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L5893-L5894) · [Before (L3922-L3932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L3922-L3932)

```diff
-       return {
-         icon: "wifi",
-         title: "wasmScreens:disconnectedTitle",
-         help: Ne ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
-         helpValues: {
-           reason: ee.reason
-         },
-         discordLink: null === ee.name,
-         confirm: Pe ? "general:reconnect" : ee.requiresRefresh ? "general:reload" : "general:ok",
-         cancel: null
-       }
+       if (mE > EE.LN10.sd()) throw Np = !0, XE && (EE.precision = XE), Error(Fp + "LN10 precision limit exceeded");
+       return Ul(new EE(EE.LN10), mE)
```

#### 224. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L3945-L3955` → after: `L5898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR5898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L5898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L5898) · [Before (L3945-L3955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L3945-L3955)

```diff
-       return ee.split(".").slice(0, 2).join("_").replace(/[^0-9_]/g, "")
-     }
-     let te = null;
- 
-     function le() {
-       if (null === te) try {
-         ee = (0, Me.getBrowserName)(), Pe = (0, Me.getBrowserVersion)(), Ne = (0, Me.getOperatingSystem)(), qe = (0, Me.getOperatingSystemVersion)(), te = `${ee.toLowerCase().replace(/[^a-z0-9]/g,"")}_${void 0===Pe?"unknown":Ye(Pe)}-${Ne}${void 0===qe?"":`_${Ye(qe)}`}`
-       } catch (ye) {
-         console.warn("The user agent couldn't be read for its browser code", ye), te = "unknown"
-       }
-       var ee, Pe, Ne, qe;
+       for (var mE = ""; EE--;) mE += "0";
```

#### 225. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L3959-L4000` → after: `L5902-L5915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR5902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L5902-L5915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L5902-L5915) · [Before (L3959-L4000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L3959-L4000)

```diff
-     function se() {
-       let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GPUDevice.prototype;
-       const Pe = `WGPU-${le()}`,
-         Me = (ee, Me) => {
-           const {
-             reason: Ye,
-             message: te
-           } = Me, le = String(te);
-           if ((0, qe.s)(Ye, le)) return;
-           const se = {
-             pipeline: null !== ee && void 0 !== ee ? ee : "",
-             reason: String(Ye),
-             browserMessage: le
-           };
-           Promise.resolve().then((() => Ne(41408))).then((ee => {
-             let {
- ... (26 more removed lines; see GitHub link above)
+     function pl(EE, mE) {
+       var XE, uE, OE, pE, lE, UE, DE, qE, CE, IE = 1,
+         cE = EE,
+         LE = cE.d,
+         ME = cE.constructor,
+         eE = ME.precision;
+       if (cE.s < 1) throw Error(Fp + (cE.s ? "NaN" : "-Infinity"));
+       if (cE.eq(Wp)) return new ME(0);
+       if (null == mE ? (Np = !1, qE = eE) : qE = mE, cE.eq(10)) return null == mE && (Np = !0), ul(ME, qE);
+       if (qE += 10, ME.precision = qE, uE = (XE = tp(LE)).charAt(0), pE = Xl(cE), !(Math.abs(pE) < 15e14)) return DE = ul(ME, qE + 2, eE).times(pE + ""), cE = pl(new ME(uE + "." + XE.slice(1)), qE - 10).plus(DE), ME.precision = eE, null == mE ? (Np = !0, Ul(cE, eE)) : cE;
+       for (; uE < 7 && 1 != uE || 1 == uE && XE.charAt(1) > 3;) uE = (XE = tp((cE = cE.times(EE)).d)).charAt(0), IE++;
+       for (pE = Xl(cE), uE > 1 ? (cE = new ME("0." + XE), pE++) : cE = new ME(uE + "." + XE.slice(1)), UE = lE = cE = El(cE.minus(Wp), cE.plus(Wp), qE), CE = Ul(cE.times(cE), qE), OE = 3;;) {
+         if (lE = Ul(lE.times(CE), qE), tp((DE = UE.plus(El(lE, new ME(OE), qE))).d).slice(0, qE) === tp(UE.d).slice(0, qE)) return UE = UE.times(2), 0 !== pE && (UE = UE.plus(ul(ME, qE + 2, eE).times(pE + ""))), UE = El(UE, new ME(IE), qE), ME.precision = eE, null == mE ? (Np = ! … [truncated]
+         UE = DE, OE += 2
```

#### 226. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L4030-L4033` → after: `L5919-L5930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR5919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L5919-L5930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L5919-L5930) · [Before (L4030-L4033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L4030-L4033)

```diff
-     function Fe(ee) {
-       if (!ee) return 0;
-       const Pe = Ve.indexOf(ee);
-       if (Pe <= 0) throw new Error(`"${ee}" is not a shader pack hook function`);
+     function ll(EE, mE) {
+       var XE, uE, OE;
+       for ((XE = mE.indexOf(".")) > -1 && (mE = mE.replace(".", "")), (uE = mE.search(/e/i)) > 0 ? (XE < 0 && (XE = uE), XE += +mE.slice(uE + 1), mE = mE.substring(0, uE)) : XE < 0 && (XE = mE.length), uE = 0; 48 === mE.charCodeAt(uE);) ++uE;
+       for (OE = mE.length; 48 === mE.charCodeAt(OE - 1);) --OE;
+       if (mE = mE.slice(uE, OE)) {
+         if (OE -= uE, XE = XE - uE - 1, EE.e = vp(XE / 7), EE.d = [], uE = (XE + 1) % 7, XE < 0 && (uE += 7), uE < OE) {
+           for (uE && EE.d.push(+mE.slice(0, uE)), OE -= 7; uE < OE;) EE.d.push(+mE.slice(uE, uE += 7));
+           uE = 7 - (mE = mE.slice(uE)).length
+         } else uE -= OE;
+         for (; uE--;) mE += "0";
+         if (EE.d.push(+mE), Np && (EE.e > rp || EE.e < -rp)) throw Error(Gp + XE)
+       } else EE.s = 0, EE.e = 0, EE.d = [0];
```

#### 227. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L4037-L4040` → after: `L5934-L5954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR5934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L5934-L5954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L5934-L5954) · [Before (L4037-L4040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L4037-L4040)

```diff
-     function Se(ee) {
-       if (0 === ee) return null;
-       const Pe = Ve[ee];
-       if (void 0 === Pe) throw new Error(`${ee} is not a shader pack hook function id`);
+     function Ul(EE, mE, XE) {
+       var uE, OE, pE, lE, UE, DE, qE, CE, IE = EE.d;
+       for (lE = 1, pE = IE[0]; pE >= 10; pE /= 10) lE++;
+       if ((uE = mE - lE) < 0) uE += 7, OE = mE, qE = IE[CE = 0];
+       else {
+         if ((CE = Math.ceil((uE + 1) / 7)) >= (pE = IE.length)) return EE;
+         for (qE = pE = IE[CE], lE = 1; pE >= 10; pE /= 10) lE++;
+         OE = (uE %= 7) - 7 + lE
+       }
+       if (void 0 !== XE && (UE = qE / (pE = np(10, lE - OE - 1)) % 10 | 0, DE = mE < 0 || void 0 !== IE[CE + 1] || qE % pE, DE = XE < 4 ? (UE || DE) && (0 == XE || XE == (EE.s < 0 ? 3 : 2)) : UE > 5 || 5 == UE && (4 == XE || DE || 6 == XE && (uE > 0 ? OE > 0 ? qE / np(10, lE - OE … [truncated]
+       if (0 == uE ? (IE.length = CE, pE = 1, CE--) : (IE.length = CE + 1, pE = np(10, 7 - uE), IE[CE] = OE > 0 ? (qE / np(10, lE - OE) % np(10, OE) | 0) * pE : 0), DE)
+         for (;;) {
+           if (0 == CE) {
+             (IE[0] += pE) == Yp && (IE[0] = 1, ++EE.e);
+             break
+           }
+ ... (5 more added lines; see GitHub link above)
```

#### 228. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L4044-L4048` → after: `L5958-L5978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR5958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L5958-L5978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L5958-L5978) · [Before (L4044-L4048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L4044-L4048)

```diff
-     function Ze(ee) {
-       const Pe = Me.e.length;
-       return {
-         strict: ee >= Pe,
-         program: Me.e[ee % Pe]
+     function Dl(EE, mE) {
+       var XE, uE, OE, pE, lE, UE, DE, qE, CE, IE, cE = EE.constructor,
+         LE = cE.precision;
+       if (!EE.s || !mE.s) return mE.s ? mE.s = -mE.s : mE = new cE(EE), Np ? Ul(mE, LE) : mE;
+       if (DE = EE.d, IE = mE.d, uE = mE.e, qE = EE.e, DE = DE.slice(), lE = qE - uE) {
+         for ((CE = lE < 0) ? (XE = DE, lE = -lE, UE = IE.length) : (XE = IE, uE = qE, UE = DE.length), lE > (OE = Math.max(Math.ceil(LE / 7), UE) + 2) && (lE = OE, XE.length = 1), XE.reverse(), OE = lE; OE--;) XE.push(0);
+         XE.reverse()
+       } else {
+         for ((CE = (OE = DE.length) < (UE = IE.length)) && (UE = OE), OE = 0; OE < UE; OE++)
+           if (DE[OE] != IE[OE]) {
+             CE = DE[OE] < IE[OE];
+             break
+           } lE = 0
+       }
+       for (CE && (XE = DE, DE = IE, IE = XE, mE.s = -mE.s), UE = DE.length, OE = IE.length - UE; OE > 0; --OE) DE[UE++] = 0;
+       for (OE = IE.length; OE > lE;) {
+ ... (5 more added lines; see GitHub link above)
```
