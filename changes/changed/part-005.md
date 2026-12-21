# Changed — Bundle Modifications Report (Part 005 / 077)

- **Updated at**: `2026-12-22T00:54 JST`
- **Part**: `5 / 77` (**297** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 004](part-004.md) · [Part 006 →](part-006.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/142.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/142.js` (72 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088)

#### 45. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L823` → after: `L476-L517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L476-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/142.js#L476-L517) · [Before (L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/142.js#L823)

```diff
-       return ee.playerHasRank("developer") || ee.playerHasRank("admin")
+       let {
+         id: mE,
+         isSelected: XE,
+         setSelected: lE,
+         disabled: CE = !1
+       } = EE;
+       const [IE, cE] = (0, pE.useState)(!0), [LE, eE] = (0, pE.useState)(""), [AE, PE] = (0, pE.useState)(""), [oE, JE] = (0, pE.useState)(""), TE = (0, pE.useRef)({});
+       return (0, pE.useEffect)((() => {
+         (0, uE.k)(mE).then((EE => {
+           var mE;
+           EE && (TE.current = EE, cE(!1), eE(TE.current.metaData.name), PE(TE.current.metaData.author), JE(null !== (mE = TE.current.metaData.previewImage) && void 0 !== mE ? mE : ""))
+         })).catch((EE => {
+           console.warn(`Failed to fetch texture pack ${mE}`, EE)
+         }))
+       }), [mE]), (0, ME.jsxs)(DE.e, {
+         level: 3,
+ ... (26 more added lines; see GitHub link above)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L825-L833` → after: `L519-L527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L519-L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/142.js#L519-L527) · [Before (L825-L833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/142.js#L825-L833)

```diff
-     const he = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
-       ue = {
-         terrain: "shaderPackListing:filterTerrain",
-         water: "shaderPackListing:filterWater",
-         models: "shaderPackListing:filterModels",
-         sky: "shaderPackListing:filterSky",
-         sunShadows: "shaderPackListing:filterShadows",
-         strict: "shaderPackListing:filterAllGames"
-       };
+   },
+   8089: (EE, mE, XE) => {
+     XE.d(mE, {
+       d: () => UE,
+       f: () => lE,
+       h: () => pE
+     });
+     var uE = XE(5766);
+     const OE = [EE => EE.strict ? "strict" : "nonStrict", EE => EE.program];
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L836` → after: `L530-L533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L530-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/142.js#L530-L533) · [Before (L836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/142.js#L836)

```diff
-       return ee.withFeatures.includes(Pe) ? "with" : ee.withoutFeatures.includes(Pe) ? "without" : null
+       let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+       const uE = {};
+       for (const OE in XE) uE[OE] = `\0${OE}\0`;
+       return EE(mE, uE).replace(/\0(\w+)\0/g, ((EE, mE) => XE[mE]))
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L840` → after: `L537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/142.js#L537) · [Before (L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/142.js#L840)

```diff
-       return null === ee ? "with" : "with" === ee ? "without" : null
+       return null === EE.file ? null : EE.line > 0 ? `${EE.file}:${EE.line}` : EE.file
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L844` → after: `L541-L544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L541-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/142.js#L541-L544) · [Before (L844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/142.js#L844)

```diff
-       return "with" === ee ? "only" : null === ee ? "include" : void 0
+       const mE = new Map(EE.map((EE => [DE(EE).join("."), EE])));
+       if (0 === mE.size) return [];
+       const XE = CE([...mE.values()]);
+       return 0 === XE[0].length ? [] : XE
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L847-L853` → after: `L547-L548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L547-L548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/142.js#L547-L548) · [Before (L847-L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/142.js#L847-L853)

```diff
-     function Ve(ee, Pe) {
-       const Ne = He(ee, Pe),
-         Me = ee => ee.filter((ee => ee !== Pe));
-       return {
-         withFeatures: null === Ne ? [...ee.withFeatures, Pe] : Me(ee.withFeatures),
-         withoutFeatures: "with" === Ne ? [...ee.withoutFeatures, Pe] : Me(ee.withoutFeatures)
-       }
+     function DE(EE) {
+       return OE.map((mE => mE(EE)))
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L855-L861` → after: `L550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/142.js#L550) · [Before (L855-L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/142.js#L855-L861)

```diff
-     const Fe = "section",
-       Se = "sort",
-       Ze = "filters",
-       je = "q",
-       Ke = "banned",
-       ze = "popular",
-       We = "strict";
+     const qE = OE.map((EE => new Set(uE.e.map(EE)).size));
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L864-L875` → after: `L553-L561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L553-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/142.js#L553-L561) · [Before (L864-L875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/142.js#L864-L875)

```diff
-       var Pe, Ne, qe;
-       const Ye = ee.get(Fe),
-         te = (null !== (Pe = ee.get(Ze)) && void 0 !== Pe ? Pe : We).split(","),
-         le = ee.get(Ke);
-       return {
-         section: "favourites" === Ye || "mine" === Ye ? Ye : "explore",
-         sort: null !== (Ne = Me.D.find((Pe => Pe === ee.get(Se)))) && void 0 !== Ne ? Ne : ze,
-         withFeatures: he.filter((ee => te.includes(ee) && !te.includes(`-${ee}`))),
-         withoutFeatures: he.filter((ee => te.includes(`-${ee}`))),
-         searchQuery: (null === (qe = ee.get(je)) || void 0 === qe ? void 0 : qe.slice(0, Me.M)) || null,
-         pageNumber: (0, ye.f)(ee.get(ye.e)),
-         banned: "only" === le ? "with" : "include" === le ? null : "without"
+       const mE = OE.map((mE => new Set(EE.map(mE)))),
+         XE = mE.reduce(((EE, mE) => EE * mE.size), 1),
+         uE = mE.every(((EE, mE) => 1 === EE.size || EE.size === qE[mE]));
+       if (XE === EE.length && uE) return [OE.filter(((EE, XE) => 1 === mE[XE].size)).map((mE => mE(EE[0])))];
+       let pE = null;
+       for (let lE = 0; lE < OE.length; lE++) {
+         if (1 === mE[lE].size) continue;
+         const XE = IE(EE, OE[lE]).flatMap(CE);
+         (null === pE || XE.length < pE.length) && (pE = XE)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L880-L882` → after: `L567-L573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L567-L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/142.js#L567-L573) · [Before (L880-L882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/142.js#L880-L882)

```diff
-       var Ne;
-       const Me = Ae(Pe);
-       (0, ye.h)(ee, Fe, "explore" === Pe.section ? null : Pe.section), (0, ye.h)(ee, Se, Pe.sort === ze ? null : Pe.sort), (0, ye.h)(ee, Ze, Me === We ? null : Me), (0, ye.h)(ee, je, Pe.searchQuery), (0, ye.h)(ee, Ke, null !== (Ne = de(Pe.banned)) && void 0 !== Ne ? Ne : null), ( … [truncated]
+       const XE = new Map;
+       for (const OE of EE) {
+         var uE;
+         const EE = mE(OE);
+         XE.set(EE, [...null !== (uE = XE.get(EE)) && void 0 !== uE ? uE : [], OE])
+       }
+       return [...XE.values()]
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L886-L895` → after: `L599-L659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L599-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/142.js#L599-L659) · [Before (L886-L895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/142.js#L886-L895)

```diff
-       const Pe = new URLSearchParams;
-       return De(Pe, {
-         section: "explore",
-         sort: ze,
-         withFeatures: "strict" === ee ? [ee] : [ee, "strict"],
-         withoutFeatures: [],
-         searchQuery: null,
-         pageNumber: 1,
-         banned: "without"
-       }), `${Ye}?${Pe.toString()}`
+       let {
+         onFilePicked: mE
+       } = EE;
+       const {
+         t: XE
+       } = (0, eE.F)(), [uE, OE] = (0, IE.useState)(null), {
+         getRootProps: pE,
+         getInputProps: lE,
+         isDragActive: UE
+       } = (0, DE.d)({
+         onDrop: EE => {
+           EE.length > 0 && OE(EE[0])
+         },
+         useFsAccessApi: !1
+       }), qE = uE && uE.size > 1024 * ME.Hc;
+       return (0, JE.jsxs)("div", {
+ ... (45 more added lines; see GitHub link above)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L899` → after: `L663-L708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L663-L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/142.js#L663-L708) · [Before (L899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/142.js#L899)

```diff
-       return Ae(ee) === We
+       let {
+         ownedSchematics: mE,
+         onClose: XE,
+         onChosenPreset: uE,
+         onChosenFile: OE
+       } = EE;
+       const {
+         t: pE
+       } = (0, eE.F)();
+       return (0, JE.jsxs)(JE.Fragment, {
+         children: [(0, JE.jsx)(oE.b, {
+           role: "heading",
+           "aria-level": 1,
+           children: pE("worldBuilder:loadSchematic")
+         }), (0, JE.jsxs)("div", {
+           className: "SchematicPopupBody",
+ ... (30 more added lines; see GitHub link above)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L903` → after: `L716-L780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L716-L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/142.js#L716-L780) · [Before (L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/142.js#L903)

```diff
-       return null !== ee.searchQuery || "with" === ee.banned || Ae(ee) !== We
+       var mE;
+       let {
+         ownedSchematics: XE,
+         onClose: uE,
+         onChosenEdit: OE,
+         onChosenNew: pE,
+         onChosenDownload: lE
+       } = EE;
+       const {
+         t: DE
+       } = (0, eE.F)(), [qE, CE] = (0, IE.useState)("choose"), [cE, ME] = (0, IE.useState)(null), [AE, TE] = (0, IE.useState)(null);
+       return (0, JE.jsxs)(JE.Fragment, {
+         children: [(0, JE.jsx)(oE.b, {
+           role: "heading",
+           "aria-level": 1,
+           children: DE("worldBuilder:saveSchematic")
+ ... (49 more added lines; see GitHub link above)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L907-L922` → after: `L784-L797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L784-L797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/142.js#L784-L797) · [Before (L907-L922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/142.js#L907-L922)

```diff
-       return he.flatMap((Pe => {
-         const Ne = He(ee, Pe);
-         return "with" === Ne ? [Pe] : "without" === Ne ? [`-${Pe}`] : []
-       })).join(",")
-     }
-     const ne = {
-         popular: "shaderPackListing:sortPopular",
-         updated: "shaderPackListing:sortUpdated",
-         newest: "shaderPackListing:sortNewest"
-       },
-       Ue = {
-         forest: "shaderPackListing:viewForest",
-         desert: "shaderPackListing:viewDesert",
-         water: "shaderPackListing:viewWater",
-         night: "shaderPackListing:viewNight",
-         cave: "shaderPackListing:viewCave"
+       let {
+         type: mE,
+         prepopName: XE,
+         ownedSchematics: uE,
+         onSubmit: OE,
+         onBack: pE
+       } = EE;
+       const {
+         t: lE
+       } = (0, eE.F)(), [UE, DE] = (0, IE.useState)(""), [qE, cE] = (0, IE.useState)(""), [ME, AE] = (0, IE.useState)(null), [PE, oE] = (0, IE.useState)(!0), TE = EE => {
+         var OE;
+         EE = null !== (OE = EE) && void 0 !== OE ? OE : UE;
+         const pE = (0, jE.gb)(EE, "new" === mE || "existing" === mE && EE !== XE);
+         return pE ? (AE(lE(pE.translationKey, pE.params)), !1) : "new" === mE && uE.find((mE => mE.name === EE)) ? (AE(lE("worldBuilder:schematicAlreadyExists")), !1) : (AE(null), !0)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L924-L926` → after: `L799-L864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L799-L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/142.js#L799-L864) · [Before (L924-L926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/142.js#L924-L926)

```diff
- 
-     function we(ee) {
-       return Math.round(100 * Math.max(0, 1 - 1 / ee))
+       return (0, JE.jsxs)("div", {
+         className: "SaveSchematicWindow",
+         children: [(0, JE.jsx)("h2", {
+           className: "SchematicPopupSubtitle",
+           children: lE("general:name")
+         }), (0, JE.jsx)(HE.e, {
+           className: CE()("SaveSchematicName", {
+             Error: ME
+           }),
+           forcedText: XE,
+           onValueChange: EE => {
+             DE(EE), TE(EE)
+           },
+           placeholderText: lE("worldBuilder:schematicNamePlaceholder"),
+           maxLength: jE._
+         }), (0, JE.jsx)("h2", {
+ ... (50 more added lines; see GitHub link above)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L928-L957` → after: `L866-L875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L866-L875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/142.js#L866-L875) · [Before (L928-L957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/142.js#L928-L957)

```diff
- 
-     function Ee(ee, Pe, Ne, qe) {
-       const ye = [];
-       ee.isBanned && ye.push({
-         tone: "warning",
-         text: qe("shaderPackListing:ownerBanned"),
-         detail: null
-       });
-       const {
-         pending: Ye
-       } = ee;
-       if (null === ee.brokenError || Ye && !Ye.error || ye.push({
-           tone: "warning",
-           text: qe("shaderPackListing:ownerBroken"),
-           detail: ee.brokenError
-         }), null !== Ye && void 0 !== Ye && Ye.error) ye.push({
- ... (14 more removed lines; see GitHub link above)
+     var SE = XE(2032),
+       iE = XE(1580),
+       sE = XE(1448);
+     async function RE(EE) {
+       var mE;
+       let XE;
+       try {
+         const mE = await sE.userContextManager.getCurrentUserContext();
+         XE = await SE.b.makeSocialApiRequest("/social/get-custom-game-live-counts", mE, {
+           schematicId: EE
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L960-L972` → after: `L880-L903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L880-L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/142.js#L880-L903) · [Before (L960-L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/142.js#L960-L972)

```diff
-       return ee.listed || ye.push({
-         tone: "info",
-         text: qe("shaderPackListing:ownerUnlisted"),
-         detail: null
-       }), ye
-     }
- 
-     function Te(ee) {
-       return Math.max(1, Math.round(ee / 1024))
-     }
- 
-     function oe(ee, Pe, Ne) {
-       return ee instanceof qe.b && ee.errorMessageForUser ? ee.errorMessageForUser : Pe(Ne)
+       if (!((null === (mE = XE) || void 0 === mE ? void 0 : mE.players) >= 1)) return !0;
+       const uE = function(EE) {
+           let {
+             lobbies: mE,
+             players: XE
+           } = EE;
+           return mE > 1 ? "worldBuilder:gameUpdateRestartsLobbies" : XE > 1 ? "worldBuilder:gameUpdateRestartsOneLobby" : "worldBuilder:gameUpdateRestartsOneLobbyOnePlayer"
+         }(XE),
+         OE = (0, eE.q)(iE.c.get().getCurrentLanguageCode(), uE);
+       return !0 === await cE.NotificationProvider.showPromptPopup({
+         icon: "rocket-launch",
+         title: uE,
+         textOpts: {
+           title: {
+             lobbies: XE.lobbies.toLocaleString(OE),
+             players: XE.players.toLocaleString(OE)
+ ... (8 more added lines; see GitHub link above)
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L974-L987` → after: `L905-L909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L905-L909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/142.js#L905-L909) · [Before (L974-L987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/142.js#L974-L987)

```diff
-   },
-   10244: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       e: () => Qe,
-       h: () => Le,
-       l: () => xe
-     });
-     var Me = Ne(5773),
-       qe = Ne(10251),
-       ye = Ne(10258),
-       Ye = Ne(5842),
-       te = Ne(806);
-     const le = 100,
-       se = ["Not implemented as constant expression", "invalid `switch` case selector value"];
+     var BE = XE(2630),
+       fE = XE(1547),
+       KE = XE(2391),
+       gE = XE(42084);
+     let WE = null;
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L990-L1001` → after: `L912-L915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L912-L915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/142.js#L912-L915) · [Before (L990-L1001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/142.js#L990-L1001)

```diff
-       var Pe;
-       const Ne = null !== (Pe = ee.warnings) && void 0 !== Pe ? Pe : [],
-         Me = ee.errors.length > 0 && 0 === ee.moreErrors && ee.errors.every((ee => null !== ee.file && se.some((Pe => ee.message.includes(Pe))) && Ne.some((Pe => Pe.file === ee.file && Pe.line === ee.line))));
-       return Me ? {
-         forWarnings: Me,
-         errors: Ne,
-         warnings: []
-       } : {
-         forWarnings: Me,
-         errors: ee.errors,
-         warnings: Ne
-       }
+       BE.gameBridge.send("sendChatMessage", {
+         iD: `//export ${EE}`,
+         channelName: null
+       })
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L1004-L1064` → after: `L918-L932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L918-L932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/142.js#L918-L932) · [Before (L1004-L1064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/142.js#L1004-L1064)

```diff
-     function xe(ee, Pe, Ne) {
-       let Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, te.y)();
-       return Re(ee, ee.fn(Pe, (0, Ye.shaderPackTextures)()), Ne, Me)
-     }
-     async function Re(ee, Pe, Ne, qe) {
-       if (Pe.errors.length > 0) return me(ee, Pe.errors, Pe);
-       const ye = await
-       function(ee) {
-         return (0, te.c)(ee, "validate the shader pack")
-       }(qe);
-       if (!ye) return null;
-       if (void 0 !== Ne && (0, Me.v)(Ne)) return me(ee, [], Pe);
-       const Ye = await async function(ee) {
-         try {
-           return await ee.requestDevice()
-         } catch (Pe) {
- ... (45 more removed lines; see GitHub link above)
+     function NE(EE, mE) {
+       if ("devDownloadJson" !== EE) ! function(EE, mE) {
+         const XE = fE.clientSideServerUrls.getHttpUrlFromWebSocketUrl((0, lE.d)().websocketUrl);
+         let DE = !1;
+         const qE = async (EE, mE) => {
+           if (DE) return;
+           DE = !0;
+           const {
+             gameNameWithVariation: uE,
+             lobbyName: OE
+           } = (0, lE.d)(), UE = {
+             gameNameWithVariation: uE,
+             lobbyName: OE
+           };
+           return await (0, sE.postJsonWithMetricsCookiesAndJsonResponse)(`${XE}/schematic/${EE}`, pE.p[EE].toBuffer({
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L1066-L1067` → after: `L934-L937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L934-L937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/142.js#L934-L937) · [Before (L1066-L1067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/142.js#L1066-L1067)

```diff
-             fromRecheck: !0
-           }
+             ...mE
+           }), {
+             retries: 1
+           })
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L1069-L1079` → after: `L939-L1085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L939-L1085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/142.js#L939-L1085) · [Before (L1069-L1079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/142.js#L1069-L1079)

```diff
-       return await (0, ye.replaceShaderPack)(ee, xe, Pe) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), xe
-     }
- 
-     function me(ee, Pe, Ne) {
-       return {
-         headerVersion: (0, ye.pageShaderPackValidationVersion)(ee),
-         ok: 0 === Pe.length,
-         errors: Pe.slice(0, le),
-         moreErrors: Math.max(0, Pe.length - le),
-         offInStrict: Ne.offInStrict,
-         warnings: Ne.warnings
+         if ("Plugin|WorldBuilder|SaveSchematic" === EE) {
+           let EE = !1;
+           ! function(EE) {
+             let {
+               ownedSchematics: mE,
+               onChosenDownload: XE,
+               onChosenEdit: uE,
+               onChosenNew: OE,
+               onClose: pE
+             } = EE;
+             cE.NotificationProvider.showCustomPopup({
+               body: EE => (0, JE.jsx)(zE, {
+                 ownedSchematics: mE,
+                 onChosenDownload: XE,
+                 onChosenEdit: uE,
+                 onChosenNew: OE,
+ ... (131 more added lines; see GitHub link above)
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L1083-L1124` → after: `L1089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R1089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L1089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/142.js#L1089) · [Before (L1083-L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/142.js#L1083-L1124)

```diff
-   7942: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       D: () => ye,
-       E: () => te,
-       F: () => Ye,
-       J: () => Me,
-       L: () => Re,
-       M: () => Qe,
-       Q: () => Fe,
-       R: () => xe,
-       S: () => se,
-       e: () => he,
-       f: () => He,
-       j: () => ue,
-       m: () => Le,
-       p: () => Ve,
- ... (26 more removed lines; see GitHub link above)
+   8105: (EE, mE, XE) => {
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L1126-L1135` → after: `L1091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R1091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L1091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/142.js#L1091) · [Before (L1126-L1135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/142.js#L1126-L1135)

```diff
-       return ee.slice(0, Pe).replace(/[\uD800-\uDBFF]$/, "")
-     }
-     const Qe = 64,
-       xe = 512,
-       Re = 18e5;
- 
-     function Le(ee) {
-       const Pe = ee,
-         Ne = null === Pe || void 0 === Pe ? void 0 : Pe.files;
-       return "number" === typeof(null === Pe || void 0 === Pe ? void 0 : Pe.apiVersion) && "string" === typeof Pe.name && (null === Pe.author || "string" === typeof Pe.author) && (void 0 === Pe.keepCircleShadows || "boolean" === typeof Pe.keepCircleShadows) && "object" === typeof … [truncated]
+       return lE(EE, mE)
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L1139-L1145` → after: `L1095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R1095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L1095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/142.js#L1095) · [Before (L1139-L1145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/142.js#L1139-L1145)

```diff
-       return {
-         apiVersion: Pe.apiVersion,
-         name: ee.name,
-         author: ee.ownerName,
-         description: ee.description || null,
-         keepCircleShadows: !0 === Pe.keepCircleShadows
-       }
+       return lE(pE(EE), pE(mE))
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L1151-L1158` → after: `L1099-L1109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R1099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L1099-L1109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/142.js#L1099-L1109) · [Before (L1151-L1158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/142.js#L1151-L1158)

```diff
-       return `https://bloxdhub.com/workshop/${encodeURIComponent(ee)}`
-     }
-     const Xe = "Screenshot generation failed.",
-       de = "Its screenshots couldn't be generated:";
- 
-     function Ve(ee) {
-       var Pe;
-       return ee === Xe || null !== (Pe = null === ee || void 0 === ee ? void 0 : ee.startsWith(de)) && void 0 !== Pe && Pe
+       var mE, XE, uE, OE, pE;
+       return {
+         textureOverrides: null !== (mE = EE.textureOverrides) && void 0 !== mE ? mE : {},
+         modelOverrides: null !== (XE = EE.modelOverrides) && void 0 !== XE ? XE : {},
+         skyBoxes: null !== (uE = EE.skyBoxes) && void 0 !== uE ? uE : {},
+         customCss: null !== (OE = EE.customCss) && void 0 !== OE ? OE : {
+           fontFaces: [],
+           classStyles: {}
+         },
+         animations: null !== (pE = EE.animations) && void 0 !== pE ? pE : {}
+       }
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L1162` → after: `L1113-L1118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R1113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L1113-L1118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/142.js#L1113-L1118) · [Before (L1162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/142.js#L1162)

```diff
-       return `shaderPacks/${ee}/${Pe}.json`
+       if (EE === mE) return !0;
+       if ("object" !== typeof EE || "object" !== typeof mE || null === EE || null === mE || Array.isArray(EE) !== Array.isArray(mE)) return !1;
+       const XE = EE,
+         uE = mE,
+         OE = Object.keys(XE);
+       return OE.length === Object.keys(uE).length && OE.every((EE => Object.prototype.hasOwnProperty.call(uE, EE) && lE(XE[EE], uE[EE])))
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L1165-L1166` → after: `L1134-L1137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R1134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L1134-L1137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/142.js#L1134-L1137) · [Before (L1165-L1166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/142.js#L1165-L1166)

```diff
-     function Se(ee, Pe, Ne, Me) {
-       return null === Pe.renderId ? Ze(ee, Pe.baselineVersion, Ne, Me) : `${ee}/${function(ee,Pe,Ne,Me){return`shaderPacks/${ee}/${Pe}/${Ne}-${Me}.webp`}(Pe.packId,Pe.renderId,Ne,Me)}`
+     function lE(EE) {
+       pE = {
+         pack: EE.metaData.id === uE.e ? null : EE
+       }
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L1169-L1170` → after: `L1140-L1141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R1140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L1140-L1141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/142.js#L1140-L1141) · [Before (L1169-L1170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/142.js#L1169-L1170)

```diff
-     function Ze(ee, Pe, Ne, Me) {
-       return `${ee}/${function(ee,Pe,Ne){return`shaderPacks/baseline/${ee}/${Pe}-${Ne}.webp`}(Pe,Ne,Me)}`
+     function UE(EE) {
+       return !(null === pE || !(0, OE.g)(pE.pack, EE)) && (pE = null, !0)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/143.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/143.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2)

#### 1. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L4` → after: `L4-L497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L4-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/143.js#L4-L497) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/143.js#L4)

```diff
-   38568: (ee, Pe, Ne) => {
+   9938: (EE, mE, XE) => {
+     XE.r(mE), XE.d(mE, {
+       default: () => GE
+     });
+     var uE = XE(86),
+       OE = XE(2714),
+       pE = XE(9945),
+       lE = XE(9950),
+       UE = XE(9956),
+       DE = XE(9958),
+       qE = XE(7593),
+       CE = XE(1530),
+       IE = XE(1897),
+       cE = XE(2001),
+       LE = XE(9963),
+       ME = XE(1991),
+ ... (478 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L6` → after: `L499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/143.js#L499) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/143.js#L6)

```diff
-       startHarnessShaderPack: () => xe
+       c: () => cE
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L8-L78` → after: `L501-L665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L501-L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/143.js#L501-L665) · [Before (L8-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/143.js#L8-L78)

```diff
-     var Me = Ne(7942),
-       qe = Ne(5816),
-       ye = Ne(5792),
-       Ye = Ne(10217),
-       te = Ne(5808),
-       le = Ne(5762),
-       se = Ne(5842),
-       Qe = Ne(10244);
-     async function xe(ee, Pe) {
-       const {
-         stored: Ne,
-         info: xe
-       } = await async function(ee, Pe) {
-         const Ne = await async function(ee) {
-           const Pe = await fetch(ee);
-           if (!Pe.ok) throw new Error(`Couldn't fetch the shader pack at ${ee}: HTTP ${Pe.status}`);
- ... (55 more removed lines; see GitHub link above)
+     var uE = XE(1392),
+       OE = XE.n(uE),
+       pE = XE(1897),
+       lE = XE(2001),
+       UE = XE(5207),
+       DE = XE(848),
+       qE = XE(5154),
+       CE = XE(6553),
+       IE = XE(1412);
+ 
+     function cE(EE) {
+       let {
+         game: mE
+       } = EE;
+       const XE = (0, DE.is99NightsCrazyGamesBundle)() ? "large" : "small",
+         uE = (0, qE.e)(mE, XE),
+ ... (149 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/144.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/144.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/144.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/144.js#L2)

```diff
- export const ids = [144, 203];
+ export const ids = [144];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L4-L35` → after: `L4-L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L4-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/144.js#L4-L234) · [Before (L4-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/144.js#L4-L35)

```diff
-   43607: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       d: () => Le,
-       installListedShaderPack: () => Re
-     });
-     var Me = Ne(7942),
-       qe = Ne(5816),
-       ye = Ne(1541),
-       Ye = Ne(10217),
-       te = Ne(5808),
-       le = Ne(5800),
-       se = Ne(5839),
-       Qe = Ne(10258),
-       xe = Ne(10244);
-     async function Re(ee) {
-       const Pe = await (0, Ye.loadPageShaderPackCompiler)();
- ... (16 more removed lines; see GitHub link above)
+   39076: (EE, mE, XE) => {
+     XE.d(mE, {
+       b: () => AE,
+       c: () => PE,
+       f: () => DE,
+       h: () => CE,
+       l: () => cE,
+       m: () => eE
+     });
+     var uE = XE(86),
+       OE = XE(1652),
+       pE = XE(25);
+     let lE = !1;
+     const UE = new OE.c;
+ 
+     function DE() {
+ ... (215 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L37-L44` → after: `L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/144.js#L236) · [Before (L37-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/144.js#L37-L44)

```diff
-           const ee = await fetch(`${ye.clientSideServerUrls.s3Url}/${(0,Me.Q)(Pe,Ne)}`, {
-             headers: {
-               Accept: "application/json"
-             }
-           });
-           if (!ee.ok) return console.error(`Failed to download shader pack ${Pe} (${ee.status})`), null;
-           const qe = await ee.json();
-           return "object" !== typeof qe || null === qe ? (console.error(`Shader pack ${Pe}'s source isn't an object`), null) : qe
+           await mE()
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L107-L134` → after: `L239-L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L239-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/144.js#L239-L317) · [Before (L107-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/144.js#L107-L134)

```diff
-           if (void 0 === Ne || "unlisted" === Ne.status) return {
-             kind: "none"
-           };
-           if ("banned" === Ne.status) return {
-             kind: "remove"
-           };
-           if (!(0, le.i)(Ne.apiVersion)) return {
-             kind: "none"
-           };
-           const {
-             sourceHash: qe,
-             name: ye,
-             ownerName: Ye,
-             description: te
-           } = Ne;
-           return qe !== Pe.sourceHash && qe !== Pe.rejectedSourceHash ? {
- ... (12 more removed lines; see GitHub link above)
+           throw this.opening.delete(OE), null === (lE = this.scanning.get(OE)) || void 0 === lE || lE.abort(), this.showSettled(), qE
+         }
+         this.opening.delete(OE);
+         const UE = this.replayId(),
+           DE = this.playbackMark();
+         null !== UE && OE > (null !== (XE = null === (uE = this.settled) || void 0 === uE ? void 0 : uE.open) && void 0 !== XE ? XE : this.shownOpen) && (this.settled = {
+           open: OE,
+           replayId: UE,
+           scan: pE,
+           openedMark: DE
+         }), this.showSettled()
+       }
+       noteCrop(EE, mE, XE) {
+         var uE;
+         const OE = (null === (uE = this.shown) || void 0 === uE ? void 0 : uE.replayId) === EE ? this.shown : null;
+         this.crop = OE && {
+ ... (63 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L136-L185` → after: `L319-L408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L319-L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/144.js#L319-L408) · [Before (L136-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/144.js#L136-L185)

```diff
-         }(ee, Pe, (0, Me.e)(me, Pe.packId));
-       if ("update" === he.kind && "landingPage" !== qe.d.get("gameState")) return !1;
-       const ue = "update" === he.kind || "rename" === he.kind,
-         He = ue ? await (0, te.loadPageShaderPackCompiler)() : null;
-       if (ue && null === He) return console.warn(`Didn't follow shader pack ${Pe.packId}'s listing: the shader pack compiler couldn't load`), !0;
-       const Xe = await async function(ee, Pe, Ne, Me) {
-         switch (Ne.kind) {
-           case "none":
-             return;
-           case "remove":
-             return null;
-           case "rename":
-             return {
-               ...ee, manifest: {
-                 ...ee.manifest,
-                 name: Ne.name,
- ... (34 more removed lines; see GitHub link above)
+         }(EE, mE.start, mE.end)), mE.found);
+         this.shown = {
+           replayId: EE,
+           scan: mE,
+           crops: XE,
+           moments: OE,
+           openedMark: uE
+         }, this.changed()
+       }
+       changed() {
+         this.listeners.forEach((EE => {
+           EE()
+         }))
+       }
+     }((async function(EE, mE) {
+       var uE;
+ ... (74 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L189-L197` → after: `L412-L466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L412-L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/144.js#L412-L466) · [Before (L189-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/144.js#L189-L197)

```diff
-       l: () => xe
-     });
-     var Me = Ne(5773),
-       qe = Ne(10251),
-       ye = Ne(10258),
-       Ye = Ne(5842),
-       te = Ne(806);
-     const le = 100,
-       se = ["Not implemented as constant expression", "invalid `switch` case selector value"];
+       k: () => AE
+     });
+     var uE = XE(2630),
+       OE = XE(2656),
+       pE = XE(12867),
+       lE = XE(12875),
+       UE = XE(6635),
+       DE = XE(39044),
+       qE = XE(39056),
+       CE = XE(39070),
+       IE = XE(2200);
+     let cE = !1;
+     const LE = new Set;
+ 
+     function ME(EE) {
+       return LE.has(EE)
+ ... (39 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L201-L295` → after: `L470-L548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L470-L548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/144.js#L470-L548) · [Before (L201-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/144.js#L201-L295)

```diff
-       const Ne = null !== (Pe = ee.warnings) && void 0 !== Pe ? Pe : [],
-         Me = ee.errors.length > 0 && 0 === ee.moreErrors && ee.errors.every((ee => null !== ee.file && se.some((Pe => ee.message.includes(Pe))) && Ne.some((Pe => Pe.file === ee.file && Pe.line === ee.line))));
-       return Me ? {
-         forWarnings: Me,
-         errors: Ne,
-         warnings: []
-       } : {
-         forWarnings: Me,
-         errors: ee.errors,
-         warnings: Ne
-       }
-     }
- 
-     function xe(ee, Pe, Ne) {
-       let Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, te.y)();
-       return Re(ee, ee.fn(Pe, (0, Ye.shaderPackTextures)()), Ne, Me)
- ... (79 more removed lines; see GitHub link above)
+       return (null === (mE = OE.d.values.matchReplay) || void 0 === mE ? void 0 : mE.key) === EE && oE() && !(0, UE.d)()
+     }
+ 
+     function oE() {
+       const {
+         websocketUrl: EE,
+         replay: mE
+       } = uE.gameBridge.latest("connectedGame");
+       return null !== EE && !mE
+     }
+     async function JE(EE) {
+       (0, UE.f)(!0), await (0, DE.g)(EE.bytes, EE.source), uE.gameBridge.send("setReplayPlaying", !0)
+     }
+   },
+   7961: (EE, mE, XE) => {
+     XE.d(mE, {
+ ... (63 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L298-L299` → after: `L551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/144.js#L551) · [Before (L298-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/144.js#L298-L299)

```diff
-       J: () => Me,
-       L: () => Re,
+       I: () => AE,
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L301-L305` → after: `L553-L555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L553-L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/144.js#L553-L555) · [Before (L301-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/144.js#L301-L305)

```diff
-       Q: () => Fe,
-       R: () => xe,
-       S: () => se,
-       e: () => he,
-       f: () => He,
+       P: () => ME,
+       c: () => bE,
+       g: () => yE,
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L311-L312` → after: `L561-L563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L561-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/144.js#L561-L563) · [Before (L311-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/144.js#L311-L312)

```diff
-       u: () => le,
-       w: () => qe,
+       s: () => qE,
+       v: () => IE,
+       x: () => cE,
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L315` → after: `L566-L642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L566-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/144.js#L566-L642) · [Before (L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/144.js#L315)

```diff
-     const Me = ["forest", "desert", "water", "night", "cave"];
+     var uE = XE(86),
+       OE = XE(4989),
+       pE = XE(4396),
+       lE = XE(33),
+       UE = XE(6663);
+     const DE = 8,
+       qE = "InGameHeaderContainer",
+       CE = "TopLeftStack",
+       IE = `.${qE}, .${CE}`,
+       cE = "TopRightElements",
+       LE = "--InGameHeaderRowsHeight";
+ 
+     function ME(EE, mE, XE) {
+       const uE = new ResizeObserver((() => {
+         const uE = `${EE.offsetHeight}px`;
+         mE.style.getPropertyValue(XE) !== uE && mE.style.setProperty(XE, uE)
+ ... (61 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L317-L380` → after: `L644-L848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L644-L848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/144.js#L644-L848) · [Before (L317-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/144.js#L317-L380)

```diff
-         full: {
-           width: 3840,
-           height: 2160
-         },
-         large: {
-           width: 1920,
-           height: 1080
-         },
-         thumb: {
-           width: 640,
-           height: 360
-         }
-       },
-       ye = ["popular", "updated", "newest"],
-       Ye = 3,
-       te = 32,
- ... (48 more removed lines; see GitHub link above)
+       top: null,
+       bottom: null,
+       belowToasts: null
+     };
+ 
+     function iE(EE) {
+       let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : EE,
+         XE = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+         OE = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+       const [UE, qE] = (0, uE.useState)(SE), CE = (0, uE.useRef)(null);
+       return (0, uE.useLayoutEffect)((() => {
+         if (!EE) return;
+         const uE = new ResizeObserver((() => {
+           ME()
+         }));
+         uE.observe(EE), mE && mE !== EE && uE.observe(mE);
+ ... (189 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/145.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/145.js` (33 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31)

#### 1. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/145.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/145.js#L2)

```diff
- export const ids = [145];
+ export const ids = [145, 264];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/145.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/145.js#L4)

```diff
-   7958: (ee, Pe, Ne) => {
+   42256: (EE, mE, XE) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L6-L7` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/145.js#L6-L8) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/145.js#L6-L7)

```diff
-       e: () => me,
-       h: () => Re,
+       d: () => oE,
+       g: () => HE,
+       k: () => bE,
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L9-L11` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/145.js#L10) · [Before (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/145.js#L9-L11)

```diff
-       m: () => Le,
-       p: () => Qe,
-       t: () => xe
+       p: () => yE
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L13-L31` → after: `L12-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L12-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/145.js#L12-L43) · [Before (L13-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/145.js#L13-L31)

```diff
-     var Me = Ne(64),
-       qe = Ne(2006),
-       ye = Ne(4825),
-       Ye = Ne(1458);
-     const te = {
-         kind: "loading"
-       },
-       le = "own";
-     const se = new class {
-       constructor() {
-         this.states = new Map, this.listeners = new Set, this.fetching = new Set, this.generations = new Map, this.userContext = null
-       }
-       getState() {
-         return this.states
-       }
-       subscribe(ee) {
- ... (3 more removed lines; see GitHub link above)
+     var uE = XE(86),
+       OE = XE(105),
+       pE = XE(4019),
+       lE = XE(41795),
+       UE = XE(12680),
+       DE = XE(2630),
+       qE = XE(4950),
+       CE = XE(1726),
+       IE = XE(25),
+       cE = XE(452),
+       LE = XE(1401),
+       ME = XE(1979),
+       eE = XE(12689),
+       AE = (XE(41784), XE(1412));
+     const PE = Object.entries(pE.h),
+       oE = 3e4;
+ ... (16 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L33-L42` → after: `L45-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L45-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/145.js#L45-L79) · [Before (L33-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/145.js#L33-L42)

```diff
-       load(ee, Pe, Ne) {
-         ee !== this.userContext && (this.userContext = ee, this.states = new Map, this.fetching.clear(), this.generations.clear());
-         const Me = this.states.get(Pe);
-         if (this.fetching.has(Pe) || "loaded" === (null === Me || void 0 === Me ? void 0 : Me.kind) && !Ne) return;
-         this.fetching.add(Pe), "loaded" !== (null === Me || void 0 === Me ? void 0 : Me.kind) && this.set(Pe, te);
-         const ye = Pe === le ? {} : {
-             dbId: Pe
-           },
-           Ye = this.generations.get(Pe),
-           se = Ne => {
+       return PE.flatMap((EE => {
+         let [mE] = EE;
+         return XE.has(mE) ? [mE] : []
+       }))
+     }
+ 
+     function yE(EE) {
+       var mE;
+       const XE = JE(),
+         uE = TE(EE, XE).filter((EE => !(0, qE.m)((0, qE.e)(EE)))),
+         OE = null === XE ? void 0 : function(EE) {
+           var mE, XE, uE;
+           return null === EE.localId ? void 0 : null !== (mE = null === (XE = EE.byId[EE.localId]) || void 0 === XE || null === (uE = XE.cosmetics) || void 0 === uE ? void 0 : uE.profileEffect) && void 0 !== mE ? mE : void 0
+         }(XE),
+         pE = null !== (mE = uE.find((EE => EE === OE))) && void 0 !== mE ? mE : uE[0];
+       return void 0 === pE ? void 0 : PE.findIndex((EE => {
+ ... (19 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L44` → after: `L81-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L81-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/145.js#L81-L126) · [Before (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/145.js#L44)

```diff
-             ee === this.userContext && (this.fetching.delete(Pe), Ye === this.generations.get(Pe) && ("loaded" !== Ne.kind && "loaded" === (null === (Me = this.states.get(Pe)) || void 0 === Me ? void 0 : Me.kind) || this.set(Pe, Ne)))
+             if (bE) return;
+             bE = !0;
+             const mE = HE ? pE : 0 === TE(uE).length ? "found no effect worn" : "drew in the join's waits";
+             (0, eE.y)("chat effect", mE, performance.now() - (null !== (EE = DE) && void 0 !== EE ? EE : performance.now()))
+           },
+           jE = () => {
+             JE = !1, hE()
+           },
+           zE = () => {
+             const EE = yE(uE);
+             if (void 0 !== EE) return {
+               index: EE,
+               why: "worn"
+             };
+             const mE = function() {
+               const EE = (0, LE.x)(IE.e.get("menuStack"));
+ ... (30 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L46-L58` → after: `L128-L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L128-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/145.js#L128-L133) · [Before (L46-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/145.js#L46-L58)

```diff
-         qe.c.makeSocialApiRequest("/social/creator-monetisation/status", ee, ye, {
-           retries: 2
-         }).then((ee => {
-           se("ok" === ee.outcome ? {
-             kind: "loaded",
-             status: ee.status
-           } : {
-             kind: "error"
-           })
-         })).catch((ee => {
-           console.error("Failed to load creator monetisation status", ee), se({
-             kind: "error"
-           })
+         XE.current = () => {
+           !AE || JE || EE.over() || EE.paused() || QE()
+         }, EE.whenShown((() => {
+           JE = !1, AE = !1, mE(null), DE ??= performance.now(), OE.then((mE => {
+             EE.over() || EE.paused() || AE || (ME || (ME = !0, pE = "decoded" === mE ? "drew" : "drew, its pictures timed out", (0, eE.f)(uE, TE("present"))), AE = !0, XE.current())
+           }))
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L60-L75` → after: `L135-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L135-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/145.js#L135-L146) · [Before (L60-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/145.js#L60-L75)

```diff
-       }
-       answered(ee, Pe) {
-         ee === this.userContext && (this.setAnswer(Pe.dbId, Pe), this.setAnswer(le, Pe))
-       }
-       setAnswer(ee, Pe) {
-         var Ne;
-         this.generations.set(ee, (null !== (Ne = this.generations.get(ee)) && void 0 !== Ne ? Ne : 0) + 1), this.set(ee, {
-           kind: "loaded",
-           status: Pe
-         })
-       }
-       set(ee, Pe) {
-         this.states = new Map(this.states).set(ee, Pe);
-         for (const Ne of this.listeners) Ne()
-       }
-     };
+       }), {
+         drawsOnShow: !0,
+         keepsWatching: !0
+       });
+       return (0, uE.useEffect)((() => DE.gameBridge.subscribe("players", (() => {
+         XE.current()
+       }))), []), (0, ME.c)("appManagerUpdated|menuStack", (() => {
+         XE.current()
+       })), OE && null !== EE ? (0, AE.jsx)(HE, {
+         index: EE
+       }) : null
+     }
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L80-L88` → after: `L150-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L150-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/145.js#L150-L171) · [Before (L80-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/145.js#L80-L88)

```diff
-         refresh: Ne = !1
-       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-       const {
-         userContext: qe,
-         isUserContextUpdating: Qe
-       } = (0, Ye.d)(), xe = null !== ee && void 0 !== ee ? ee : le, Re = (0, ye.e)(se);
-       return (0, Me.useEffect)((() => {
-         Qe || se.load(qe, xe, Ne)
-       }), [qe, Qe, xe, Ne]), null !== (Pe = Re.get(xe)) && void 0 !== Pe ? Pe : te
+         index: mE
+       } = EE;
+       const XE = PE[mE];
+       if (void 0 === XE) return null;
+       const [, uE] = XE;
+       return (0, OE.createPortal)((0, AE.jsx)("div", {
+         className: "ChatMessages ChatEffectPrewarm",
+         "aria-hidden": !0,
+         children: (0, AE.jsxs)("div", {
+           className: "MessageWrapper ChatMsgSelectWrapper Still",
+           children: [(0, AE.jsx)(uE, {
+             className: "ChatMessageBackground",
+             simple: !0
+           }), (0, AE.jsx)("div", {
+             className: "TextFromServer",
+             children: (0, AE.jsx)("div", {
+ ... (6 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L91-L93` → after: `L223-L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L223-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/145.js#L223-L228) · [Before (L91-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/145.js#L91-L93)

```diff
-     function xe(ee, Pe) {
-       const Ne = Qe();
-       return Pe || !ee ? Pe : "loaded" === Ne.kind ? null !== Ne.status.tab : null
+     function zE() {
+       (0, uE.useEffect)((() => {
+         (0, hE.g)((() => {
+           for (const EE of Object.values(jE))(0, HE.m)(EE)
+         }))
+       }), [])
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L95-L102` → after: `L230-L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L230-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/145.js#L230-L298) · [Before (L95-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/145.js#L95-L102)

```diff
-     const Re = new class {
-       constructor() {
-         this.prefetched = null
-       }
-       prefetch(ee) {
-         const Pe = {
-           userContext: ee,
-           response: this.fetch(ee)
+   },
+   41734: (EE, mE, XE) => {
+     XE.d(mE, {
+       b: () => YP
+     });
+     XE(41732);
+     var uE = XE(2521),
+       OE = XE(86),
+       pE = XE(1392),
+       lE = XE.n(pE),
+       UE = XE(3406),
+       DE = XE(1979),
+       qE = XE(2599),
+       CE = XE(1412);
+ 
+     function IE() {
+ ... (53 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L104-L106` → after: `L300-L384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L300-L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/145.js#L300-L384) · [Before (L104-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/145.js#L104-L106)

```diff
-         this.prefetched = Pe;
-         const Ne = () => {
-           this.prefetched === Pe && (this.prefetched = null)
+       return window.addEventListener("focus", XE), window.addEventListener("blur", mE), () => {
+         window.removeEventListener("blur", mE), window.removeEventListener("focus", XE), clearTimeout(EE)
+       }
+     }
+     var PE = XE(41738),
+       oE = XE(25),
+       JE = XE(4247),
+       TE = XE(51),
+       yE = XE(1530);
+     const bE = "SeenSurvivalTouchArm";
+ 
+     function HE() {
+       return (0, CE.jsx)("svg", {
+         className: "TouchHand",
+         viewBox: "0 0 64 64",
+         "aria-hidden": !0,
+ ... (69 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L108-L110` → after: `L386-L549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L386-L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/145.js#L386-L549) · [Before (L108-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/145.js#L108-L110)

```diff
-         return Pe.response.then((ee => {
-           "ok" !== ee.outcome && Ne()
-         }), Ne), Ne
+         const UE = null !== XE;
+         (0, OE.useEffect)((() => {
+           if (UE) return (0, QE.f)()
+         }), [UE]), (0, OE.useEffect)((() => {
+           if (!UE) return;
+           const EE = new Map,
+             mE = new Map,
+             XE = XE => {
+               if (pE.current.covered) return;
+               const OE = SE();
+               for (const qE of Array.from(XE.changedTouches)) {
+                 const XE = (lE = OE, UE = qE.clientX, DE = qE.clientY, UE >= lE.left && UE <= lE.right && DE >= lE.top && DE <= lE.bottom);
+                 mE.set(qE.identifier, {
+                   x: qE.clientX,
+                   onStick: XE
+                 }), "break" !== pE.current.step || XE || EE.set(qE.identifier, setTimeout((() => {
+ ... (148 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L112-L114` → after: `L551-L556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L551-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/145.js#L551-L556) · [Before (L112-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/145.js#L112-L114)

```diff
-       load(ee) {
-         const Pe = this.prefetched;
-         return this.prefetched = null, (null === Pe || void 0 === Pe ? void 0 : Pe.userContext) === ee ? Pe.response : this.fetch(ee)
+       componentDidMount() {
+         this.sub = cE.n.subscribe("TopRightHelper", (EE => {
+           this.showQueue.push(EE), this.setState({
+             showQueue: this.showQueue
+           })
+         }))
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L116-L122` → after: `L558-L613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L558-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/145.js#L558-L613) · [Before (L116-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/145.js#L116-L122)

```diff
-       fetch(ee) {
-         const Pe = qe.c.makeSocialApiRequest("/social/creator-monetisation/agreement", ee, {}, {
-           retries: 2
-         });
-         return Pe.catch((ee => {
-           console.error("Failed to load the creator agreement", ee)
-         })), Pe
+       componentWillUnmount() {
+         cE.n.unsubscribe(this.sub), clearTimeout(this.slideOutTimeout), clearTimeout(this.hidingMessageTimeout)
+       }
+       componentDidUpdate(EE, mE) {
+         this.justShowed && (this.justShowed = !1, this.setState({
+           currState: "slideIn"
+         }), this.slideOutTimeout = setTimeout((() => {
+           this.setState({
+             currState: "slideOut"
+           })
+         }), 1e3 * ((this.currMessage.duration || 8) - 1)), this.hidingMessageTimeout = setTimeout((() => {
+           this.showQueue.shift(), this.currMessage = null, this.setState({
+             showQueue: this.showQueue,
+             currState: null
+           })
+         }), 1e3 * (this.currMessage.duration || 8)))
+ ... (40 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L126-L136` → after: `L648-L665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L648-L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/145.js#L648-L665) · [Before (L126-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/145.js#L126-L136)

```diff
-     function Le(ee, Pe) {
-       var Ne;
-       return ee("creatorMonetise:creatorTitle", {
-         name: null !== (Ne = Pe.name) && void 0 !== Ne ? Ne : Pe.dbId
-       })
-     }
-     async function me(ee, Pe) {
-       return await qe.c.makeSocialApiRequest("/social/creator-monetisation/accept", ee, {
-         agreementVersion: Pe
-       }, {
-         retries: 1
+     function tE(EE) {
+       let {
+         idx: mE,
+         draggedInfo: XE,
+         specialItemInfo: uE,
+         craftFlyHoldbackInfo: OE,
+         ...pE
+       } = EE;
+       const lE = mE === YE ? uE : null;
+       return (0, CE.jsx)(Em, {
+         idx: mE,
+         draggedHeld: ZE(XE, mE),
+         specialHeld: ZE(uE, mE),
+         craftHeld: ZE(OE, mE),
+         specialName: null === lE || void 0 === lE ? void 0 : lE.name,
+         specialAmount: null === lE || void 0 === lE ? void 0 : lE.amount,
+ ... (2 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L139-L169` → after: `L668-L687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L668-L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/145.js#L668-L687) · [Before (L139-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/145.js#L139-L169)

```diff
-   },
-   7950: (ee, Pe, Ne) => {
-     Ne.r(Pe), Ne.d(Pe, {
-       default: () => ze
-     });
-     var Me = Ne(2034),
-       qe = Ne(64),
-       ye = Ne(1535),
-       Ye = Ne(1458),
-       te = Ne(1449),
-       le = Ne(2914),
-       se = Ne(2028),
-       Qe = Ne(1982),
-       xe = Ne(1445),
-       Re = Ne(1381),
-       Le = Ne(6617),
- ... (15 more removed lines; see GitHub link above)
+     const Em = (0, OE.memo)((function(EE) {
+       var mE, XE, uE;
+       let {
+         idx: OE,
+         setHovered: pE,
+         pointerDown: UE,
+         pointerUp: DE,
+         draggedHeld: qE,
+         specialHeld: IE,
+         craftHeld: cE,
+         specialName: ME,
+         specialAmount: eE,
+         specialAttributes: AE,
+         defaultIconB64: PE = null,
+         variation: oE,
+         isSelected: JE = !1,
+ ... (4 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L171-L178` → after: `L689-L718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L689-L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/145.js#L689-L718) · [Before (L171-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/145.js#L171-L178)

```diff
-       const te = (0, se.useNavigatePreserveSearch)(),
-         le = qe ? He.Q : He.Z;
-       return (0, de.jsxs)(le, {
-         className: ye,
-         active: Me,
-         href: ue.w[Pe],
-         onClick: () => {
-           te(ue.w[Pe])
+       const hE = (0, VE.j)("inventory", (EE => OE === YE ? null : (0, kE.k)(EE, OE)));
+       let jE, zE, QE, SE;
+       if (OE === YE) void 0 !== ME && (jE = ME, QE = eE, SE = AE);
+       else if (hE) {
+         var iE;
+         jE = hE.name, zE = hE.icon, QE = null !== (iE = hE.amount) && void 0 !== iE ? iE : 0, SE = hE.attributes
+       }
+       const sE = null === (mE = SE) || void 0 === mE || null === (XE = mE.customAttributes) || void 0 === XE ? void 0 : XE.enchantmentTier,
+         BE = (0, nE.g)(SE),
+         {
+           displayedAmt: fE,
+           shown: KE
+         } = dE(QE, [qE, IE, cE]),
+         gE = jE && KE,
+         WE = void 0 !== oE && function(EE, mE) {
+           const {
+ ... (14 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L180-L182` → after: `L720-L740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L720-L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/145.js#L720-L740) · [Before (L180-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/145.js#L180-L182)

```diff
-         children: [(0, de.jsx)(Xe.b, {
-           name: Ne
-         }), Ye]
+         onPointerLeave: () => {
+           null === pE || void 0 === pE || pE(!1)
+         },
+         onPointerDown: UE,
+         onPointerUp: DE,
+         "data-inven-idx": OE,
+         children: [gE && (0, CE.jsx)(RE.e, {
+           itemName: null !== (uE = zE) && void 0 !== uE ? uE : jE,
+           amount: fE,
+           enchantmentTier: sE,
+           bar: BE
+         }), gE && HE && (0, CE.jsx)("div", {
+           className: "InvenItemNewDot"
+         }), bE && (0, CE.jsx)(aE, {
+           idx: OE
+         }), PE && !gE && (0, CE.jsx)("div", {
+ ... (5 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L184-L187` → after: `L742-L744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L742-L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/145.js#L742-L744) · [Before (L184-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/145.js#L184-L187)

```diff
-     }
-     var Fe = Ne(1373),
-       Se = Ne.n(Fe),
-       Ze = Ne(7958);
+     }));
+     var mm = XE(12504),
+       Xm = XE(41747);
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L190` → after: `L747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/145.js#L747) · [Before (L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/145.js#L190)

```diff
-       var Pe;
+       var mE, XE, uE, pE;
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L192-L193` → after: `L749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/145.js#L749) · [Before (L192-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/145.js#L192-L193)

```diff
-         active: Ne,
-         isPortrait: Me
+         slotIdx: UE
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L195-L206` → after: `L751-L813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L751-L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/145.js#L751-L813) · [Before (L195-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/145.js#L195-L206)

```diff
-       const {
-         t: qe
-       } = (0, ye.D)(), Ye = (0, Ze.p)(), te = "loaded" === Ye.kind ? Ye.status : null, le = null !== (Pe = null === te || void 0 === te ? void 0 : te.tab) && void 0 !== Pe ? Pe : null;
-       if (null === le && !0 !== (null === te || void 0 === te ? void 0 : te.viewerIsDeveloper)) return null;
-       const se = "monetiseOnboarding" === le;
-       return (0, de.jsxs)(Ve, {
-         tab: "monetise",
-         icon: "sparkle",
-         active: Ne,
-         rainbow: se,
-         className: Se()({
-           StudioMonetiseTab: se
+       const IE = (0, VE.j)("hotbar", (EE => {
+           var mE;
+           return null !== (mE = EE.items[UE]) && void 0 !== mE ? mE : null
+         })),
+         cE = (0, VE.j)("hotbar", (EE => EE.ammo)),
+         [LE, ME] = (0, OE.useState)(!1),
+         eE = (0, OE.useRef)(null),
+         [AE, PE] = (0, OE.useState)(null),
+         [oE, TE] = (0, OE.useState)(null),
+         yE = (0, JE.d)("maxAuraLevel"),
+         bE = (0, wE.e)(),
+         HE = (0, WE.c)(),
+         hE = (0, OE.useCallback)((() => {
+           if (clearTimeout(eE.current), IE) {
+             var EE, mE, XE, uE;
+             const UE = IE.displayName,
+ ... (47 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L208-L210` → after: `L815-L822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L815-L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/145.js#L815-L822) · [Before (L208-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/145.js#L208-L210)

```diff
-         children: [se && (0, de.jsx)("span", {
-           className: Se()("StudioMonetiseTabLabel", {
-             StudioMonetiseTabLabelShimmer: !Ne
+         QE = (0, mm.j)();
+       (0, DE.c)(Xm.c, HE);
+       const SE = IE && null !== (XE = null === (uE = (0, Xm.h)()) || void 0 === uE ? void 0 : uE(IE)) && void 0 !== XE ? XE : null;
+       return (0, CE.jsx)(CE.Fragment, {
+         children: LE && IE && !QE.showing && !bE ? (0, CE.jsxs)("div", {
+           className: lE()("SelectedItemName SmallTextBold", {
+             NoAuraBar: 0 === yE,
+             Enchanted: null !== oE
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L212-L213` → after: `L824-L839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L824-L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/145.js#L824-L839) · [Before (L212-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/145.js#L212-L213)

```diff
-           children: qe("creatorMonetise:tab")
-         }), !se && !Me && qe("creatorMonetise:tab")]
+           style: {
+             "--enchantmentColour": null !== (pE = GE.Y[oE]) && void 0 !== pE ? pE : GE.Y.None,
+             "--duration": oE ? (0, GE.U)(oE) + "s" : void 0
+           },
+           children: [SE, null === SE && oE && (0, CE.jsxs)("div", {
+             className: "SelectedItemNameGradient",
+             children: [(0, CE.jsx)(qE.c, {
+               text: AE
+             }), zE]
+           }), null === SE && (0, CE.jsxs)("div", {
+             className: "SelectedItemNameNormal",
+             children: [(0, CE.jsx)(qE.c, {
+               text: AE
+             }), zE]
+           })]
+         }) : null
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L216-L228` → after: `L842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/145.js#L842) · [Before (L216-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/145.js#L216-L228)

```diff
-     const Ke = [{
-       id: "myGames",
-       icon: "joystick",
-       title: "studio:myGames"
-     }, {
-       id: "leaderboard",
-       icon: "trophy",
-       title: "studio:leaderboard"
-     }, {
-       id: "docs",
-       icon: "file-lines",
-       title: "general:docs"
-     }];
+     let Om = 0;
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L231-L250` → after: `L845-L868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L845-L868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/145.js#L845-L868) · [Before (L231-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/145.js#L231-L250)

```diff
-       var ee;
-       const {
-         t: Pe
-       } = (0, ye.D)(), Ne = (0, se.useNavigatePreserveSearch)(), He = (0, Me.s)(), {
-         isUserContextUpdating: Xe
-       } = (0, Ye.d)(), Fe = (0, le.l)("studio"), Se = (0, te.q)(), Ze = (ze = He.pathname).startsWith(ue.v) ? null : ze.startsWith(ue.w.docs) ? "docs" : ze.startsWith(ue.w.leaderboard) ? "leaderboard" : ze.startsWith(ue.w.monetise) ? "monetise" : "myGames";
-       var ze;
-       const We = null === (ee = (0, me.p)()) || void 0 === ee ? void 0 : ee.pageNav,
-         ke = function(ee) {
-           return ee.startsWith(ue.v) ? {
-             title: "studio:backToStudio",
-             icon: "arrow-left",
-             to: ue.w.myGames
-           } : {
-             title: "studio:leaveStudio",
-             icon: "left-from-bracket",
- ... (4 more removed lines; see GitHub link above)
+       return Om += 1, Om
+     }
+ 
+     function lm(EE, mE) {
+       let XE = 0;
+       for (const uE of EE) "ingredient" !== uE.kind && uE.yC === mE && (XE += uE.amount);
+       return XE > 0 ? {
+         idx: mE,
+         amount: XE
+       } : null
+     }
+ 
+     function Um(EE) {
+       var mE, XE;
+       let {
+         anim: uE,
+ ... (8 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L252-L261` → after: `L870-L1070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L870-L1070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/145.js#L870-L1070) · [Before (L252-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/145.js#L252-L261)

```diff
-         Re.h.close({
-           gameState: "studio"
-         })
-       }), []), (0, de.jsxs)("div", {
-         className: "StudioLayout AnimFadeIn",
-         children: [Fe && void 0 === We && (0, de.jsx)("aside", {
-           className: "StudioLayoutLeft",
-           children: (0, de.jsx)(he.c, {})
-         }), (0, de.jsxs)("div", {
-           className: "StudioLayoutRight",
+         let EE, mE;
+         const XE = () => {
+             AE.current = !0, LE(!0), EE = requestAnimationFrame((() => {
+               mE = requestAnimationFrame((() => {
+                 IE({
+                   x: uE.to.x,
+                   y: uE.to.y
+                 }), eE(!0)
+               }))
+             }))
+           },
+           OE = AE.current ? 0 : UE;
+         let lE;
+         OE > 0 ? lE = setTimeout(XE, OE) : XE();
+         const qE = setTimeout((() => {
+           pE(uE.id)
+ ... (185 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L263-L280` → after: `L1072-L1103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R1072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L1072-L1103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/145.js#L1072-L1103) · [Before (L263-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/145.js#L263-L280)

```diff
-             className: "StudioTop",
-             children: [void 0 === We && (0, de.jsx)(xe.d, {
-               show: !0,
-               socialBarIsDocked: Fe
-             }), (0, de.jsxs)("nav", {
-               className: "StudioNav",
-               children: [De && (0, de.jsx)(Le.d, {
-                 fallback: () => {
-                   Ne(ke.to, {
-                     replace: !0
-                   })
-                 }
-               }), !De && (0, de.jsx)(Le.b, {
-                 icon: ke.icon,
-                 onClick: () => {
-                   Ne(ke.to)
- ... (2 more removed lines; see GitHub link above)
+             className: lE()("HotBar", {
+               HoverDisabled: QE
+             }),
+             children: [pE && (0, CE.jsx)(Wm, {
+               useFullInventory: XE,
+               inventoryOpen: ME,
+               bagHidden: eE
+             }), !pE && (0, CE.jsxs)(CE.Fragment, {
+               children: [(0, CE.jsx)("div", {
+                 className: "HotBarEndRoom"
+               }), (0, CE.jsx)("div", {
+                 className: "HotBarFiller"
+               })]
+             }), (0, CE.jsx)("div", {
+               className: "HotBarGameItemsContainer",
+               children: new Array(10).fill(0).map(((EE, mE) => (0, CE.jsx)(tE, {
+ ... (16 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L282-L290` → after: `L1105-L1117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R1105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L1105-L1117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/145.js#L1105-L1117) · [Before (L282-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/145.js#L282-L290)

```diff
-                 className: "StudioNavTabs",
-                 children: [Ke.map((ee => (0, de.jsx)(Ve, {
-                   tab: ee.id,
-                   icon: ee.icon,
-                   active: Ze === ee.id,
-                   children: !Se && Pe(ee.title)
-                 }, ee.id))), (0, de.jsx)(je, {
-                   active: "monetise" === Ze,
-                   isPortrait: Se
+                 className: lE()("HotBarBagStack", {
+                   NoBag: !XE
+                 }),
+                 children: [(0, CE.jsx)(xm, {
+                   holdingItem: null !== RE
+                 }), (0, CE.jsx)("div", {
+                   className: lE()("HotBarItem ButtonHotBarItem BagButtonHotBarItem", {
+                     HiddenButtonHotBarItem: !XE || eE
+                   }),
+                   onPointerDown: () => {
+                     Dm.f.toggleDialog("inventory")
+                   },
+                   children: (0, CE.jsx)(wm, {})
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L294-L302` → after: `L1121-L1122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R1121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L1121-L1122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/145.js#L1121-L1122) · [Before (L294-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/145.js#L294-L302)

```diff
-           }), (0, de.jsxs)("main", {
-             className: "StudioBottom",
-             children: [Xe && (0, de.jsx)("div", {
-               className: "StudioCentredMessage",
-               children: (0, de.jsx)(Qe.b, {})
-             }), !Xe && (0, de.jsx)("div", {
-               className: "StudioContent",
-               children: (0, de.jsx)(Me.h, {})
-             })]
+           }), (0, CE.jsx)(um, {
+             slotIdx: HE
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L304` → after: `L1124-L1343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R1124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L1124-L1343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/145.js#L1124-L1343) · [Before (L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/145.js#L304)

```diff
-         }), void 0 !== We && (0, de.jsx)(We, {})]
+         })
+       })),
+       Wm = (0, OE.memo)((function(EE) {
+         let {
+           useFullInventory: mE,
+           inventoryOpen: XE,
+           bagHidden: uE
+         } = EE;
+         const pE = (0, JE.d)("maxAuraLevel"),
+           UE = (0, OE.useRef)(null),
+           DE = (0, wE.h)(),
+           qE = (0, FE.b)() && !DE;
+         return function(EE, mE, XE) {
+             (0, OE.useLayoutEffect)((() => (document.documentElement.classList.toggle("TouchHotbarHasShop", mE), cE.n.DI(cm.e), () => {
+               document.documentElement.classList.remove("TouchHotbarHasShop")
+             })), [mE]), (0, OE.useLayoutEffect)((() => {
+ ... (204 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/146.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/146.js` (57 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af)

#### 1. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/146.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/146.js#L4-L6)

```diff
-   9667: (ee, Pe, Ne) => {
-     Ne.r(Pe), Ne.d(Pe, {
-       default: () => ie
+   38840: (EE, mE, XE) => {
+     XE.d(mE, {
+       e: () => cE
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L8-L26` → after: `L8-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L8-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/146.js#L8-L26) · [Before (L8-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/146.js#L8-L26)

```diff
-     Ne(7968);
-     var Me = Ne(64),
-       qe = Ne(2034),
-       ye = Ne(1535),
-       Ye = Ne(1982),
-       te = Ne(1458),
-       le = Ne(9672),
-       se = Ne(7958),
-       Qe = Ne(9679),
-       xe = (Ne(9676), Ne(9692)),
-       Re = Ne(1874),
-       Le = Ne(2028),
-       me = Ne(1623),
-       he = Ne(2058),
-       ue = Ne(9700),
-       He = Ne(9687),
- ... (3 more removed lines; see GitHub link above)
+     var uE = XE(1607),
+       OE = XE(1392),
+       pE = XE.n(OE),
+       lE = XE(2018),
+       UE = XE(2015),
+       DE = XE(2804),
+       qE = XE(2599),
+       CE = XE(1412);
+ 
+     function IE(EE) {
+       return Array.isArray(EE) ? EE.map((EE => "object" === typeof EE && "style" in EE && EE.style ? {
+         ...EE,
+         style: {
+           ...EE.style,
+           colour: void 0,
+           color: void 0
+ ... (3 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L30` → after: `L31-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L31-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/146.js#L31-L36) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/146.js#L30)

```diff
-         canEdit: Pe
+         title: OE,
+         buttonText: cE,
+         onClick: LE,
+         analyticsClick: ME,
+         touchPressOn: eE,
+         compact: AE = !1
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L37-L48` → after: `L40-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L40-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/146.js#L40-L59) · [Before (L37-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/146.js#L37-L48)

```diff
-         surface: "panel",
-         className: "StudioMonetiseSection StudioMonetiseNoGames",
-         children: [(0, de.jsx)(Re.b, {
-           name: "gamepad"
-         }), (0, de.jsx)("p", {
-           children: Ne(Pe ? "creatorMonetise:noGames" : "creatorMonetise:noGamesDev")
-         }), Pe && (0, de.jsxs)(Le.LinkPreserveSearch, {
-           className: "StudioMonetiseLink StudioMonetiseNoGamesLink",
-           to: he.w.myGames,
-           children: [Ne("creatorMonetise:noGamesLink"), (0, de.jsx)(Re.b, {
-             name: "arrow-right"
-           })]
+         className: pE()("ShopHyperOffer", {
+           Compact: AE
+         }),
+         "data-pad-focusable": !0,
+         ...(0, lE.getAnalyticsClickAttributes)(ME),
+         ...eE ? (0, UE.c)(LE, eE) : {
+           onClick: LE
+         },
+         children: [(0, CE.jsx)(DE.e, {
+           className: "ShopHyperOfferLogo"
+         }), (0, CE.jsx)("div", {
+           className: "ShopHyperOfferTitle",
+           children: (0, CE.jsx)(qE.c, {
+             text: null !== (mE = IE(OE)) && void 0 !== mE ? mE : ""
+           })
+         }), !AE && void 0 !== cE && (0, CE.jsx)("div", {
+ ... (4 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L55` → after: `L75-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L75-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/146.js#L75-L79) · [Before (L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/146.js#L55)

```diff
-         game: Pe
+         columns: mE,
+         rows: XE,
+         getRowKey: OE,
+         renderRow: UE,
+         className: DE
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L57-L86` → after: `L81-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L81-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/146.js#L81-L93) · [Before (L57-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/146.js#L57-L86)

```diff
-       const {
-         t: Ne
-       } = (0, ye.D)(), Me = Pe.products.filter((ee => "membership" === ee.kind)).length, qe = Pe.products.filter(xe.d).length;
-       return (0, de.jsx)("li", {
-         children: (0, de.jsxs)(Le.LinkPreserveSearch, {
-           className: "StudioMonetiseGame",
-           to: (0, Xe.f)(Pe.schematicId),
-           children: [(0, de.jsxs)("span", {
-             className: "StudioMonetiseGameText",
-             children: [(0, de.jsx)("span", {
-               className: "StudioMonetiseGameTitle",
-               children: Pe.published ? Pe.name : Ne("creatorMonetise:gameDraft", {
-                 name: Pe.name
-               })
-             }), (0, de.jsxs)("span", {
-               className: "StudioMonetiseGameCounts",
- ... (14 more removed lines; see GitHub link above)
+       return (0, lE.jsxs)("table", {
+         className: pE()("Table", DE),
+         children: [(0, lE.jsx)("thead", {
+           children: (0, lE.jsx)("tr", {
+             children: mE.map((EE => (0, lE.jsx)("th", {
+               children: EE.header
+             }, EE.key)))
+           })
+         }), (0, lE.jsx)("tbody", {
+           children: XE.map(((EE, mE) => (0, lE.jsx)(uE.Fragment, {
+             children: UE(EE, mE)
+           }, OE(EE))))
+         })]
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L92-L94` → after: `L179-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L179-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/146.js#L179-L181) · [Before (L92-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/146.js#L92-L94)

```diff
-         owner: Pe,
-         justAccepted: Ne,
-         state: Me
+         place: mE,
+         hidden: XE = !1,
+         children: uE
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L96-L104` → after: `L183-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L183-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/146.js#L183-L193) · [Before (L96-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/146.js#L96-L104)

```diff
-       const {
-         t: qe
-       } = (0, ye.D)(), te = null === Pe, le = "loaded" === Me.status ? Me.data : null, Qe = null === le ? 0 : (0, He.c)(le);
-       return (0, de.jsxs)(de.Fragment, {
-         children: [(0, de.jsx)("div", {
-           className: "StudioPageHeader",
-           children: (0, de.jsx)("h1", {
-             className: "StudioPageTitle",
-             children: null === Pe ? qe("creatorMonetise:tab") : (0, se.m)(qe, Pe)
+       return "OverHotbar" !== mE ? (0, lE.jsx)("div", {
+         className: OE()("ClientGameCentreSlot", mE, {
+           Hidden: XE
+         }),
+         children: uE
+       }) : (0, lE.jsx)(pE.g, {
+         children: (0, lE.jsx)("div", {
+           className: "ClientGameOverHotbar",
+           children: (0, lE.jsx)("div", {
+             className: "ClientGameCentreSlot OverHotbar",
+             children: uE
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L106-L148` → after: `L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/146.js#L195) · [Before (L106-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/146.js#L106-L148)

```diff
-         }), Ne && (0, de.jsxs)("div", {
-           className: "StudioMonetiseNotice StudioMonetiseNoticeSuccess",
-           children: [(0, de.jsx)(Re.b, {
-             name: "circle-check"
-           }), qe("creatorMonetise:accepted")]
-         }), "monetiseRevoked" === (null === Pe || void 0 === Pe ? void 0 : Pe.tab) && (0, de.jsxs)("div", {
-           className: "StudioMonetiseNotice",
-           children: [(0, de.jsx)(Re.b, {
-             name: "ban"
-           }), qe("creatorMonetise:offForCreator")]
-         }), "loading" === Me.status && (0, de.jsx)("div", {
-           className: "StudioPageLoader",
-           children: (0, de.jsx)(Ye.b, {})
-         }), "error" === Me.status && (0, de.jsx)("div", {
-           className: "StudioPageMessage",
-           children: qe("creatorMonetise:productsFailed")
- ... (27 more removed lines; see GitHub link above)
+         })
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L151-L160` → after: `L198-L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L198-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/146.js#L198-L273) · [Before (L151-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/146.js#L151-L160)

```diff
-     var je = Ne(1373),
-       Ke = Ne.n(je);
-     const ze = !1;
-     var We = Ne(1381),
-       ke = Ne(2991),
-       De = Ne(4217),
-       Je = Ne(3237),
-       ve = Ne(1974),
-       pe = Ne(1838),
-       Ae = Ne(8050);
+   },
+   64473: (EE, mE, XE) => {
+     XE.d(mE, {
+       c: () => lE,
+       f: () => DE
+     });
+     var uE = XE(64475),
+       OE = XE(44831),
+       pE = XE(33);
+     const lE = "clientGame:mapVote";
+     class UE {
+       constructor(EE, mE) {
+         this.DI = EE, this.api = mE, this.view = {
+           hidden: !1,
+           pending: null
+         }, this.unsent = !1, this.spacingTimer = null, this.cardsKey = "", this.pendingTimer = null, this.vote = EE => {
+ ... (60 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L163-L166` → after: `L276-L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L276-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/146.js#L276-L343) · [Before (L163-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/146.js#L163-L166)

```diff
-       let {
-         close: Pe,
-         onAccepted: Ne
-       } = ee;
+       return new UE((EE => {
+         pE.n.DI(lE, EE, !0)
+       }), EE)
+     }
+   },
+   64527: (EE, mE, XE) => {
+     XE.d(mE, {
+       b: () => um
+     });
+     var uE = XE(86),
+       OE = XE(1392),
+       pE = XE.n(OE),
+       lE = XE(64475),
+       UE = XE(41932),
+       DE = XE(1897),
+       qE = XE(38840),
+ ... (52 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L169-L175` → after: `L346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/146.js#L346) · [Before (L169-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/146.js#L169-L175)

```diff
-       } = (0, ye.D)(), {
-         userContext: le
-       } = (0, te.d)(), [Qe, xe] = (0, Me.useState)(null), [Re, Le] = (0, Me.useState)(0), [me, he] = (0, Me.useState)(null), [ue, He] = (0, Me.useState)(!1), [Xe, Ve] = (0, Me.useState)(null), Fe = "ok" === (null === Qe || void 0 === Qe ? void 0 : Qe.outcome) ? Qe.agreement.versi … [truncated]
-         he(Fe)
-       }), [Fe]), je = () => {
-         Le((ee => ee + 1))
-       }, Ke = "refused" === (null === Xe || void 0 === Xe ? void 0 : Xe.kind) ? "ok" === (null === Qe || void 0 === Qe ? void 0 : Qe.outcome) && (Qe.agreement.version === Xe.version ? "creatorMonetise:acceptFailed" : "creatorMonetise:agreementReplaced") : Xe && "creatorMonetise:a … [truncated]
+       } = (0, hE.F)(), [UE, DE] = (0, uE.useState)(!1), [qE, CE] = (0, uE.useState)(!1), IE = OE && "open" === (null === EE || void 0 === EE ? void 0 : EE[0]) ? EE[1] : null, cE = OE && "pending" === (null === EE || void 0 === EE ? void 0 : EE[0]);
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L177-L185` → after: `L348-L362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L348-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/146.js#L348-L362) · [Before (L177-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/146.js#L177-L185)

```diff
-         let ee = !0;
-         return xe(null), se.h.load(le).then((Pe => {
-           ee && xe(Pe)
-         })).catch((() => {
-           ee && xe({
-             outcome: "failed"
-           })
-         })), () => {
-           ee = !1
+         if (!OE) return;
+         mE.showAddMap(!0);
+         const EE = setInterval((() => {
+           mE.showAddMap(!0)
+         }), wE);
+         return () => {
+           clearInterval(EE), mE.showAddMap(!1)
+         }
+       }), [OE, mE]), (0, uE.useEffect)((() => {
+         if (!qE) return;
+         const EE = setTimeout((() => {
+           CE(!1)
+         }), RE.d);
+         return () => {
+           clearTimeout(EE)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L188-L210` → after: `L365-L378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L365-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/146.js#L365-L378) · [Before (L188-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/146.js#L188-L210)

```diff
-       return (0, de.jsxs)(pe.j, {
-         close: Pe,
-         className: "CreatorAgreementPopup",
-         title: "creatorMonetise:agreementTitle",
-         padStartsOn: "content",
-         confirm: {
-           text: Se ? "creatorMonetise:agreementAccept" : "creatorMonetise:agreementScrollToAccept",
-           disabled: !Se || ue,
-           loading: ue,
-           onClick: () => {
-             "ok" === (null === Qe || void 0 === Qe ? void 0 : Qe.outcome) && (He(!0), Ve(null), (0, se.e)(le, Qe.agreement.version).then((ee => {
-               "accepted" === ee.outcome ? (Ne(), Pe()) : "refused" === ee.outcome ? (Ve({
-                 kind: "refused",
-                 version: Qe.agreement.version
-               }), He(!1), je()) : (Ve({
-                 kind: "failed"
- ... (7 more removed lines; see GitHub link above)
+       const LE = cE || void 0 !== EE && null !== EE && "open" !== EE[0];
+       (0, uE.useEffect)((() => {
+         LE && qE && CE(!1)
+       }), [LE, qE]), (0, uE.useEffect)((() => {
+         null === IE && DE(!1)
+       }), [IE]);
+       return {
+         maps: IE,
+         adding: cE || qE,
+         pickerOpen: UE && null !== IE,
+         pressAdd: () => {
+           (0, BE.g)({
+             id: "map_vote.add_map"
+           }), DE(!0)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L212-L214` → after: `L380-L383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L380-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/146.js#L380-L383) · [Before (L212-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/146.js#L212-L214)

```diff
-         cancel: {
-           text: "general:cancel",
-           onClick: Pe
+         pressBack: () => {
+           (0, BE.g)({
+             id: "map_vote.add_map_back"
+           }), DE(!1)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L216-L235` → after: `L385-L410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L385-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/146.js#L385-L410) · [Before (L216-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/146.js#L216-L235)

```diff
-         footer: Ke && (0, de.jsx)("div", {
-           className: "CreatorAgreementError",
-           children: qe(Ke)
-         }),
-         children: ["ok" === (null === Qe || void 0 === Qe ? void 0 : Qe.outcome) && (0, de.jsx)(Ae.d, {
-           className: "CreatorAgreementText",
-           padDefaultFocus: !0,
-           onScrolledToEnd: Ze,
-           children: Qe.agreement.sections.map((ee => {
-             let {
-               title: Pe,
-               paragraphs: Ne
-             } = ee;
-             return (0, de.jsxs)("section", {
-               children: [(0, de.jsx)("h3", {
-                 children: Pe
- ... (4 more removed lines; see GitHub link above)
+         buy: EE => {
+           const [uE, OE, UE] = EE;
+           (0, BE.g)({
+             id: "map_vote.add_map_pick",
+             value: uE
+           });
+           const qE = function() {
+             var EE, mE;
+             const XE = null !== (EE = null === (mE = NE.premiumCurrencyWalletStore.getState().data) || void 0 === mE ? void 0 : mE.balance) && void 0 !== EE ? EE : null,
+               uE = nE();
+             if (null === XE || null === uE) return null;
+             return XE < uE ? "short" : "decline"
+           }();
+           (async function(EE, mE, XE) {
+             const uE = sE(EE);
+             return null === uE ? null : await (0, fE.k)(mE, XE, uE.price, `inGameItem:${EE}`) ? uE.price : null
+ ... (10 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L237-L247` → after: `L412-L413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L412-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/146.js#L412-L413) · [Before (L237-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/146.js#L237-L247)

```diff
-         }), "ok" !== (null === Qe || void 0 === Qe ? void 0 : Qe.outcome) && (0, de.jsxs)("div", {
-           className: "CreatorAgreementText CreatorAgreementTextPending",
-           children: [null === Qe && (0, de.jsx)(Ye.b, {}), "refused" === (null === Qe || void 0 === Qe ? void 0 : Qe.outcome) && qe("creatorMonetise:acceptRefused"), "failed" === (null === Qe || void 0 === Qe ? void 0 : Qe.outcome) && (0, de.jsxs)(de.Fragment, {
-             children: [qe("creatorMonetise:agreementFailed"), (0, de.jsx)(ve.e, {
-               padDefaultFocus: !0,
-               onClick: je,
-               children: qe("general:tryAgain")
-             })]
-           })]
-         })]
-       })
+         }
+       }
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L266` → after: `L416-L420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L416-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/146.js#L416-L420) · [Before (L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/146.js#L266)

```diff
-     function Ee() {
+     function YE(EE) {
+       let {
+         name: mE,
+         src: XE
+       } = EE;
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L269-L279` → after: `L423-L435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L423-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/146.js#L423-L435) · [Before (L269-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/146.js#L269-L279)

```diff
-       } = (0, ye.D)(), {
-         userContext: Pe
-       } = (0, te.d)(), Ne = Pe.isLoggedIn();
-       return (0, de.jsx)(ve.Z, {
-         className: "StudioMonetiseFix",
-         onClick: () => {
-           Ne ? We.h.openAccountSettings() : (0, ke.h)({
-             titleKey: "creatorMonetise:logInTitle"
-           })
-         },
-         children: ee(Ne ? "creatorMonetise:accountLoginLink" : "creatorMonetise:accountLoginLogIn")
+       } = (0, hE.F)();
+       return (0, FE.jsxs)("div", {
+         className: "MapAddConfirmCard",
+         children: [(0, FE.jsx)("img", {
+           alt: "",
+           src: XE
+         }), (0, FE.jsx)("div", {
+           className: "MapAddConfirmName",
+           children: mE
+         }), (0, FE.jsx)("div", {
+           className: "MapAddConfirmText",
+           children: uE("mapPick:confirmText")
+         })]
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L285-L286` → after: `L441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/146.js#L441) · [Before (L285-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/146.js#L285-L286)

```diff
-         status: Pe,
-         isOwn: Ne
+         price: mE
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L288-L318` → after: `L443-L445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L443-L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/146.js#L443-L445) · [Before (L288-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/146.js#L288-L318)

```diff
-       const {
-         t: Me
-       } = (0, ye.D)();
-       return (0, de.jsx)("ul", {
-         className: "StudioMonetiseRequirementList",
-         children: we.map((ee => {
-           const qe = Pe.requirements[ee];
-           return (0, de.jsxs)(me.e, {
-             level: 2,
-             surface: "card",
-             as: "li",
-             className: Ke()("StudioMonetiseRequirement", {
-               StudioMonetiseRequirementMet: qe
-             }),
-             children: [(0, de.jsx)("span", {
-               className: "StudioMonetiseRequirementIcon",
- ... (15 more removed lines; see GitHub link above)
+       return (0, FE.jsxs)("span", {
+         className: "MapAddPrice",
+         children: [(0, FE.jsx)(KE.g, {}), mE]
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L324-L326` → after: `L451-L453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L451-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/146.js#L451-L453) · [Before (L324-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/146.js#L324-L326)

```diff
-         status: Pe,
-         isOwn: Ne,
-         onAccepted: qe
+         adding: mE,
+         price: XE,
+         onOpen: uE
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L330-L409` → after: `L457-L466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L457-L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/146.js#L457-L466) · [Before (L330-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/146.js#L330-L409)

```diff
-       } = (0, ye.D)(), [le, Qe] = (0, Me.useState)(!1), [xe, Le] = (0, Me.useState)(!1), [he, ue] = (0, Me.useState)(!1), He = null !== Pe.agreement, Xe = function(ee) {
-         return 0 === ee ? null : 1 === ee ? "creatorMonetise:acceptNeedsOne" : "creatorMonetise:acceptNeedsBoth"
-       }(He ? 0 : we.filter((ee => !Pe.requirements[ee])).length), {
-         userContext: Ve
-       } = (0, te.d)(), Fe = Ne && null === Xe;
-       (0, Me.useEffect)((() => {
-         if (Fe && ze) return se.h.prefetch(Ve)
-       }), [Fe, Ve]);
-       return (0, de.jsxs)(de.Fragment, {
-         children: [(0, de.jsxs)(me.e, {
-           level: 2,
-           surface: "panel",
-           as: "section",
-           className: "StudioMonetiseOnboarding",
-           children: [(0, de.jsx)(ve.M, {}), (0, de.jsxs)("header", {
-             className: "StudioMonetiseHero",
- ... (64 more removed lines; see GitHub link above)
+       } = (0, hE.F)();
+       return (0, FE.jsxs)("button", {
+         type: "button",
+         className: "MapAddHeaderButton",
+         disabled: mE,
+         ...(0, jE.c)(uE, "pointerup"),
+         children: [(0, FE.jsx)(DE.d, {
+           name: "plus"
+         }), OE(mE ? "mapPick:adding" : "mapPick:addMapShort"), !mE && (0, FE.jsx)(kE, {
+           price: XE
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L426-L431` → after: `L473-L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L473-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/146.js#L473-L476) · [Before (L426-L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/146.js#L426-L431)

```diff
-         game: {
-           schematicId: Pe,
-           items: Ne
-         },
-         assets: Me,
-         onProduct: qe
+         maps: mE,
+         imageDir: XE,
+         onPick: uE,
+         onBack: OE
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L435-L449` → after: `L480-L494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L480-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/146.js#L480-L494) · [Before (L435-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/146.js#L435-L449)

```diff
-       } = (0, ye.D)(), [{
-         product: te,
-         gameName: le,
-         ownerName: se
-       }] = Ne;
-       return (0, de.jsxs)("li", {
-         className: "StudioMonetiseQueueGame",
-         children: [(0, de.jsxs)(Le.LinkPreserveSearch, {
-           className: "StudioMonetiseLink StudioMonetiseArrowLink",
-           to: (0, Xe.f)(Pe),
-           children: [Ye("creatorMonetise:queueOpen", {
-             game: null !== le && void 0 !== le ? le : Pe,
-             creator: null !== se && void 0 !== se ? se : te.ownerDbId
-           }), (0, de.jsx)(Re.b, {
-             name: "arrow-right"
+       } = (0, hE.F)();
+       return (0, FE.jsxs)("div", {
+         className: "MapAddPicker",
+         children: [(0, FE.jsxs)("div", {
+           className: "MapVoteHeader MapAddPickerHeader",
+           children: [(0, FE.jsx)("span", {
+             className: "MapVoteTitle",
+             children: pE("mapPick:pickTitle")
+           }), (0, FE.jsxs)("button", {
+             type: "button",
+             className: "MapVoteHide",
+             ...(0, jE.c)(OE, "pointerup"),
+             children: [(0, FE.jsx)(DE.d, {
+               name: "arrow-left"
+             }), pE("mapPick:back")]
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L451-L459` → after: `L496-L507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L496-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/146.js#L496-L507) · [Before (L451-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/146.js#L451-L459)

```diff
-         }), (0, de.jsx)("ul", {
-           className: "CreatorProductRows",
-           children: Ne.map((ee => (0, de.jsx)(Be.e, {
-             product: ee.product,
-             assets: Me,
-             isDeveloper: !0,
-             onProduct: qe,
-             inReviewQueue: !0
-           }, ee.product.sku)))
+         }), (0, FE.jsx)("div", {
+           className: "MapAddPickerMaps",
+           children: mE.map((EE => {
+             const [mE, OE, pE] = EE;
+             return (0, FE.jsx)(dE, {
+               name: OE,
+               src: `/textures/games/${XE}/${pE}`,
+               onPick: () => {
+                 uE(EE)
+               }
+             }, mE)
+           }))
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L466-L471` → after: `L514-L516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L514-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/146.js#L514-L516) · [Before (L466-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/146.js#L466-L471)

```diff
-         load: {
-           state: Pe,
-           loadingMore: Ne,
-           loadMore: qe,
-           onProduct: te
-         }
+         name: mE,
+         src: XE,
+         onPick: OE
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L473-L487` → after: `L518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/146.js#L518) · [Before (L473-L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/146.js#L473-L487)

```diff
-       const {
-         t: le
-       } = (0, ye.D)(), se = (0, Ge.d)(), Qe = "loaded" === Pe.status ? Pe.data : null, xe = (0, Me.useMemo)((() => null === Qe ? [] : function(ee) {
-         let {
-           items: Pe,
-           games: Ne
-         } = ee;
-         return Ne.flatMap((ee => {
-           const Ne = Pe.filter((Pe => Pe.product.schematicId === ee));
-           return 0 === Ne.length ? [] : [{
-             schematicId: ee,
-             items: Ne
-           }]
-         }))
-       }(Qe)), [Qe]);
+       const [pE, lE] = (0, uE.useState)(!1);
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L490-L522` → after: `L522-L558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L522-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/146.js#L522-L558) · [Before (L490-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/146.js#L490-L522)

```diff
-         surface: "panel",
-         as: "section",
-         className: "StudioMonetiseSection StudioMonetiseReviewQueue",
-         children: [(0, de.jsxs)("h2", {
-           className: "StudioMonetiseSectionTitle",
-           children: [(0, de.jsx)(Re.b, {
-             name: "shield-halved"
-           }), le("creatorMonetise:queueTitle")]
-         }), (0, de.jsx)("div", {
-           className: "StudioMonetiseDevNote SmallTextLight",
-           children: le("creatorMonetise:devOnly")
-         }), "loading" === Pe.status && (0, de.jsx)("div", {
-           className: "StudioPageLoader",
-           children: (0, de.jsx)(Ye.b, {})
-         }), "error" === Pe.status && (0, de.jsx)("div", {
-           className: "StudioMonetiseSectionNone",
- ... (17 more removed lines; see GitHub link above)
+         surface: "tint",
+         type: "button",
+         className: "MapAddPickerMap",
+         ...(0, jE.c)(OE, "pointerup"),
+         children: [(0, FE.jsx)("span", {
+           className: "MapAddPickerMapImage",
+           children: !pE && (0, FE.jsx)("img", {
+             alt: "",
+             src: XE,
+             onError: () => {
+               lE(!0)
+             }
+           })
+         }), (0, FE.jsx)("span", {
+           className: "MapAddPickerMapName",
+           children: mE
+ ... (21 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L530-L544` → after: `L584-L597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L584-L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/146.js#L584-L597) · [Before (L530-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/146.js#L530-L544)

```diff
-       } = (0, ye.D)(), {
-         dbId: Pe
-       } = (0, qe.C)(), {
-         userContext: Ne
-       } = (0, te.d)(), Re = (0, se.p)(Pe, {
-         refresh: !0
-       }), [Le, me] = (0, Me.useState)(!1), he = void 0 === Pe, ue = "loaded" === Re.kind && ("monetiseManage" === Re.status.tab || "monetiseRevoked" === Re.status.tab && !he), He = (0, Qe.r)(Pe, ue), Xe = he && Ne.playerHasRank("developer"), Ve = function(ee, Pe) {
-         const {
-           userContext: Ne,
-           isUserContextUpdating: qe
-         } = (0, te.d)(), [ye, Ye] = (0, re.i)((async () => {
-           const ee = await (0, Qe.d)(Ne, null);
-           return {
-             ...ee,
-             games: Ce([], ee.items)
+       } = (0, hE.F)(), gE = HE > 1, xE = (0, CE.i)(), NE = !gE && xE, [wE, YE] = (0, uE.useState)(null), kE = (0, oE.f)(zE.c, SE.getView()), {
+         isTouchScreen: dE,
+         loadingOverlayVisible: aE
+       } = (0, yE.m)(["isTouchScreen", "loadingOverlayVisible"]), mm = (0, bE.j)().length > 0, um = (0, tE.f)(wE, dE), pm = function() {
+         const EE = !1,
+           [mE, XE] = (0, uE.useState)(!0 === vE);
+         return (0, uE.useEffect)((() => {
+           let EE = !0;
+           return (0, WE.m)(QE.A, {
+             maxAgeMs: GE
+           }).catch((() => null)).then((mE => {
+             vE = null !== mE && void 0 !== mE ? mE : vE, EE && XE(!0 === vE)
+           })), () => {
+             EE = !1
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L546-L578` → after: `L599-L624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L599-L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/146.js#L599-L624) · [Before (L546-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/146.js#L546-L578)

```diff
-         }), [Ne], ee && !qe, "Failed to load the creator product review queue", {
-           keepOnReload: () => !0
-         }), [le, se] = (0, Me.useState)(!1);
-         return {
-           state: ye,
-           loadingMore: le,
-           loadMore: ee => {
-             se(!0), (0, Qe.d)(Ne, ee).then((ee => {
-               Ye((Pe => ({
-                 items: [...Pe.items, ...ee.items],
-                 cursor: ee.cursor,
-                 games: Ce(Pe.games, ee.items)
-               })))
-             })).catch((ee => {
-               console.error("Failed to load more of the creator product review queue", ee), ge.NotificationProvider.showAlertPopup({
-                 title: "creatorMonetise:queueFailed"
- ... (17 more removed lines; see GitHub link above)
+         }), [EE]), mE
+       }(), lm = VE(fE, SE, iE, pm), Um = nE(), Dm = pm && null !== Um && (null !== lm.maps || lm.adding);
+       ! function(EE) {
+         const mE = (0, uE.useRef)(!1);
+         (0, uE.useEffect)((() => {
+           EE && !mE.current && (mE.current = !0, (0, BE.g)({
+             id: "map_vote.add_map_shown"
+           }))
+         }), [EE])
+       }(Dm && !lm.adding && !kE.hidden && !aE && !mm);
+       const qm = (0, PE.c)(),
+         Cm = !dE && !kE.hidden && !mm && !qm;
+       (0, AE.c)(!0, Cm, Em, !0);
+       const Im = Cm && !aE;
+       (0, uE.useEffect)((() => {
+         if (!Im) return;
+ ... (10 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L580-L585` → after: `L626-L658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L626-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/146.js#L626-L658) · [Before (L580-L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/146.js#L580-L585)

```diff
-       }(Xe, He.onProduct), [Fe, Se] = (0, Me.useState)(!1);
-       if (!Fe && "loaded" === Ve.state.status && Ve.state.data.games.length > 0 && Se(!0), "loading" === Re.kind || Xe && "loading" === Ve.state.status) return (0, de.jsx)("div", {
-         className: "StudioPage",
-         children: (0, de.jsx)("div", {
-           className: "StudioPageLoader AnimFadeIn",
-           children: (0, de.jsx)(Ye.b, {})
+       }), [Im, SE]);
+       const cm = NE && !aE;
+       (0, uE.useEffect)((() => {
+         cm && (0, IE.g)()
+       }), [cm]);
+       const Lm = null !== (mE = null !== (XE = kE.pending) && void 0 !== XE ? XE : null === (OE = JE.find((EE => EE[6]))) || void 0 === OE ? void 0 : OE[0]) && void 0 !== mE ? mE : null,
+         Mm = null !== (cE = null === (ME = JE.find((EE => EE[0] === Lm))) || void 0 === ME ? void 0 : ME[1]) && void 0 !== cE ? cE : null;
+       return aE ? null : kE.hidden ? (0, FE.jsx)(UE.g, {
+         children: (0, FE.jsxs)(LE.e, {
+           as: "button",
+           level: 3,
+           surface: "hud",
+           type: "button",
+           className: "MapVoteChip",
+           "data-over-keys": "",
+           ...(0, jE.c)((() => {
+ ... (17 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L587-L592` → after: `L660-L736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L660-L736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/146.js#L660-L736) · [Before (L587-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/146.js#L587-L592)

```diff
-       });
-       if ("error" === Re.kind) return (0, de.jsx)("div", {
-         className: "StudioPage",
-         children: (0, de.jsx)("div", {
-           className: "StudioPageMessage AnimFadeIn",
-           children: ee("creatorMonetise:failedToLoad")
+       }) : (0, FE.jsx)("div", {
+         className: pE()("MapVoteOverlay", {
+           Touch: dE
+         }),
+         style: null === um ? void 0 : {
+           top: um.top,
+           height: um.bottom - um.top
+         },
+         children: (0, FE.jsxs)(LE.e, {
+           level: 3,
+           surface: "hud",
+           ref: YE,
+           className: pE()("MapVoteStrip", RE, {
+             Touch: dE
+           }),
+           children: [(0, FE.jsxs)("div", {
+ ... (61 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L594` → after: `L738-L751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L738-L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/146.js#L738-L751) · [Before (L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/146.js#L594)

```diff
-       });
+       })
+     }
+ 
+     function Om(EE) {
+       let {
+         map: mE,
+         chance: XE,
+         mine: OE,
+         onVote: lE,
+         showHeads: UE,
+         imageDir: qE,
+         mutationLabel: CE,
+         addShown: IE
+       } = EE;
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L596-L617` → after: `L753-L841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L753-L841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/146.js#L753-L841) · [Before (L596-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/146.js#L596-L617)

```diff
-         status: je
-       } = Re, Ke = (0, de.jsx)(Ie, {
-         load: Ve
-       });
-       return (0, de.jsxs)("div", {
-         className: "StudioPage StudioMonetise AnimFadeIn",
-         children: [Xe && Fe && Ke, "monetiseOnboarding" === je.tab && (0, de.jsx)(oe, {
-           status: je,
-           isOwn: he,
-           onAccepted: () => {
-             me(!0)
-           }
-         }), "monetiseRevoked" === je.tab && he && (0, de.jsx)(le.d, {
-           status: je
-         }), ue && (0, de.jsx)(Ze, {
-           owner: he ? null : je,
- ... (6 more removed lines; see GitHub link above)
+         t: ME
+       } = (0, hE.F)(), [eE, AE, PE, , oE, , , JE, TE, yE] = mE, [bE, HE] = (0, uE.useState)(!1);
+       return (0, FE.jsxs)(LE.e, {
+         as: "button",
+         level: 2,
+         surface: "tint",
+         type: "button",
+         className: pE()("MapVoteCard", {
+           Mine: OE
+         }),
+         "aria-pressed": OE,
+         ...(0, jE.c)((() => {
+           OE || lE(eE)
+         }), "pointerup"),
+         children: [(0, FE.jsxs)("div", {
+           className: "MapVoteCardImage",
+ ... (73 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L621` → after: `L845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/146.js#L845) · [Before (L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/146.js#L621)

```diff
-   7958: (ee, Pe, Ne) => {
+   64479: (EE, mE, XE) => {
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L623-L628` → after: `L847-L849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L847-L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/146.js#L847-L849) · [Before (L623-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/146.js#L623-L628)

```diff
-       e: () => me,
-       h: () => Re,
-       l: () => se,
-       m: () => Le,
-       p: () => Qe,
-       t: () => xe
+       g: () => LE,
+       c: () => eE,
+       e: () => ME
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L630-L692` → after: `L851-L860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L851-L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/146.js#L851-L860) · [Before (L630-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/146.js#L630-L692)

```diff
-     var Me = Ne(64),
-       qe = Ne(2006),
-       ye = Ne(4825),
-       Ye = Ne(1458);
-     const te = {
-         kind: "loading"
-       },
-       le = "own";
-     const se = new class {
-       constructor() {
-         this.states = new Map, this.listeners = new Set, this.fetching = new Set, this.generations = new Map, this.userContext = null
-       }
-       getState() {
-         return this.states
-       }
-       subscribe(ee) {
- ... (47 more removed lines; see GitHub link above)
+     var uE = XE(1392),
+       OE = XE.n(uE),
+       pE = XE(1897),
+       lE = XE(1607),
+       UE = XE(1991),
+       DE = XE(7006),
+       qE = XE(7970),
+       CE = XE(4274),
+       IE = XE(64488),
+       cE = XE(1412);
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L697-L705` → after: `L864-L907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L864-L907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/146.js#L864-L907) · [Before (L697-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/146.js#L697-L705)

```diff
-         refresh: Ne = !1
-       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-       const {
-         userContext: qe,
-         isUserContextUpdating: Qe
-       } = (0, Ye.d)(), xe = null !== ee && void 0 !== ee ? ee : le, Re = (0, ye.e)(se);
-       return (0, Me.useEffect)((() => {
-         Qe || se.load(qe, xe, Ne)
-       }), [qe, Qe, xe, Ne]), null !== (Pe = Re.get(xe)) && void 0 !== Pe ? Pe : te
+         titleId: mE,
+         title: XE,
+         meta: uE,
+         leading: qE,
+         className: IE,
+         children: LE,
+         footer: ME
+       } = EE;
+       return (0, cE.jsx)(DE.b, {
+         close: CE.r,
+         togglePointerLock: !1,
+         className: "MatchBoardOverlay",
+         children: (0, cE.jsxs)(lE.e, {
+           as: "section",
+           level: 3,
+           surface: "page",
+ ... (28 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L708-L710` → after: `L910-L939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L910-L939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/146.js#L910-L939) · [Before (L708-L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/146.js#L708-L710)

```diff
-     function xe(ee, Pe) {
-       const Ne = Qe();
-       return Pe || !ee ? Pe : "loaded" === Ne.kind ? null !== Ne.status.tab : null
+     function ME(EE) {
+       let {
+         columns: mE,
+         teamStyle: XE,
+         rows: uE,
+         getRowKey: pE,
+         renderRow: UE,
+         className: DE,
+         card: CE = !1
+       } = EE;
+       const IE = (0, cE.jsx)(qE.e, {
+         className: OE()("MatchBoardTable", {
+           Team: void 0 !== XE
+         }),
+         columns: mE,
+         rows: uE,
+ ... (14 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L743-L746` → after: `L942-L974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L942-L974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/146.js#L942-L974) · [Before (L743-L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/146.js#L743-L746)

```diff
-     function Le(ee, Pe) {
-       var Ne;
-       return ee("creatorMonetise:creatorTitle", {
-         name: null !== (Ne = Pe.name) && void 0 !== Ne ? Ne : Pe.dbId
+     function eE(EE) {
+       let {
+         playerId: mE,
+         name: XE,
+         mine: uE,
+         dead: pE,
+         values: lE,
+         lead: UE,
+         note: DE,
+         style: qE
+       } = EE;
+       return (0, cE.jsxs)("tr", {
+         className: OE()({
+           Mine: uE,
+           Dead: pE
+         }),
+ ... (17 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L749-L753` → after: `L977-L1019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L977-L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/146.js#L977-L1019) · [Before (L749-L753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/146.js#L749-L753)

```diff
-     async function me(ee, Pe) {
-       return await qe.c.makeSocialApiRequest("/social/creator-monetisation/accept", ee, {
-         agreementVersion: Pe
-       }, {
-         retries: 1
+   },
+   64569: (EE, mE, XE) => {
+     XE.d(mE, {
+       d: () => qE
+     });
+     var uE = XE(1392),
+       OE = XE.n(uE),
+       pE = XE(1897),
+       lE = XE(1412);
+     const UE = 19,
+       DE = 2 * Math.PI * UE;
+ 
+     function qE(EE) {
+       let {
+         secondsLeft: mE,
+         totalSeconds: XE,
+ ... (27 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L757` → after: `L1023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR1023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L1023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/146.js#L1023) · [Before (L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/146.js#L757)

```diff
-   9524: (ee, Pe, Ne) => {
+   64561: (EE, mE, XE) => {
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L759-L761` → after: `L1025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR1025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L1025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/146.js#L1025) · [Before (L759-L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/146.js#L759-L761)

```diff
-       d: () => Ye,
-       f: () => ye,
-       i: () => qe
+       b: () => DE
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L763` → after: `L1027-L1031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR1027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L1027-L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/146.js#L1027-L1031) · [Before (L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/146.js#L763)

```diff
-     var Me = Ne(64);
+     var uE = XE(1897),
+       OE = XE(1607),
+       pE = XE(64569),
+       lE = XE(64488),
+       UE = XE(1412);
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L765` → after: `L1033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR1033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/146.js#L1033) · [Before (L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/146.js#L765)

```diff
-     function qe(ee, Pe, Ne, qe) {
+     function DE(EE) {
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L767-L780` → after: `L1035-L1048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR1035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L1035-L1048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/146.js#L1035-L1048) · [Before (L767-L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/146.js#L767-L780)

```diff
-         keepOnReload: ye
-       } = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
-       const [Ye, te] = (0, Me.useState)({
-         status: "loading"
-       });
-       (0, Me.useEffect)((() => {
-         if (!Ne) return;
-         let Pe = !1;
-         return te((ee => "loaded" === ee.status && !0 === (null === ye || void 0 === ye ? void 0 : ye(ee.data)) ? ee : {
-           status: "loading"
-         })), ee().then((ee => {
-           Pe || te({
-             status: "loaded",
-             data: ee
+         killerId: mE,
+         eyebrow: XE,
+         title: DE,
+         detail: qE,
+         state: CE
+       } = EE;
+       return (0, UE.jsxs)(OE.e, {
+         level: 3,
+         surface: "panel",
+         className: "MatchDeathKiller",
+         children: [null !== mE && (0, UE.jsx)("div", {
+           className: "MatchDeathHead",
+           children: (0, UE.jsx)(lE.e, {
+             playerId: mE
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L782-L784` → after: `L1050-L1053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR1050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L1050-L1053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/146.js#L1050-L1053) · [Before (L782-L784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/146.js#L782-L784)

```diff
-         })).catch((ee => {
-           console.error(qe, ee), Pe || te({
-             status: "error"
+         }), null === mE && (0, UE.jsx)("div", {
+           className: "MatchDeathHead MatchDeathSkull",
+           children: (0, UE.jsx)(uE.d, {
+             name: "skull"
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L786-L787` → after: `L1055-L1087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR1055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L1055-L1087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/146.js#L1055-L1087) · [Before (L786-L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/146.js#L786-L787)

```diff
-         })), () => {
-           Pe = !0
+         }), (0, UE.jsxs)("div", {
+           className: "MatchDeathWho",
+           children: [XE && (0, UE.jsx)("div", {
+             className: "MatchDeathEyebrow SmallTextBold",
+             children: XE
+           }), (0, UE.jsx)("div", {
+             className: "MatchDeathName FullyFancyText",
+             children: DE
+           }), qE && (0, UE.jsx)("div", {
+             className: "MatchDeathDetail SmallTextBold",
+             children: qE
+           })]
+         }), (0, UE.jsx)(pE.d, {
+           secondsLeft: CE.secondsLeft,
+           totalSeconds: CE.totalSeconds,
+           done: CE.alive || CE.secondsLeft <= 0
+ ... (17 more added lines; see GitHub link above)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L789-L795` → after: `L1089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR1089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L1089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/146.js#L1089) · [Before (L789-L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/146.js#L789-L795)

```diff
-       }), [Ne, ...Pe]);
-       return [Ye, (0, Me.useCallback)((ee => {
-         te((Pe => "loaded" === Pe.status ? {
-           status: "loaded",
-           data: ee(Pe.data)
-         } : Pe))
-       }), [])]
+       }), [EE])
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L798-L799` → after: `L1100-L1101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR1100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L1100-L1101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/146.js#L1100-L1101) · [Before (L798-L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/146.js#L798-L799)

```diff
-     function ye(ee, Pe, Ne, Me) {
-       return qe(ee, Pe, Ne, Me)[0]
+     function pE(EE, mE) {
+       return EE >= mE - OE
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L802-L804` → after: `L1104-L1113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR1104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L1104-L1113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/146.js#L1104-L1113) · [Before (L802-L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/146.js#L802-L804)

```diff
-     function Ye() {
-       for (var ee = arguments.length, Pe = new Array(ee), Ne = 0; Ne < ee; Ne++) Pe[Ne] = arguments[Ne];
-       return Pe.some((ee => "error" === ee.status)) ? "error" : Pe.some((ee => "loading" === ee.status)) ? "loading" : "ready"
+     function lE(EE, mE) {
+       var XE;
+       const OE = (0, uE.useRef)(performance.now()),
+         lE = (0, uE.useRef)(mE);
+       !mE && lE.current && (OE.current = performance.now()), lE.current = mE;
+       const UE = (0, uE.useRef)(null);
+       return EE && pE(EE.at, OE.current) && (UE.current = {
+         diedAt: OE.current,
+         wire: EE.wire
+       }), (null === (XE = UE.current) || void 0 === XE ? void 0 : XE.diedAt) === OE.current ? UE.current.wire : null
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L807` → after: `L1116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR1116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L1116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/146.js#L1116) · [Before (L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/146.js#L807)

```diff
-   8050: (ee, Pe, Ne) => {
+   64530: (EE, mE, XE) => {
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L809` → after: `L1118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR1118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L1118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/146.js#L1118) · [Before (L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/146.js#L809)

```diff
-       d: () => le
+       e: () => pE
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L811-L815` → after: `L1120-L1135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR1120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L1120-L1135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/146.js#L1120-L1135) · [Before (L811-L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/146.js#L811-L815)

```diff
-     var Me = Ne(64),
-       qe = Ne(1373),
-       ye = Ne.n(qe),
-       Ye = Ne(7086),
-       te = Ne(1411);
+     var uE = XE(64519);
+     const OE = {
+       offsetVar: "--clientGameKillfeedOffset",
+       gapRem: .3,
+       find: () => document.querySelector(".InGameUi .Killfeed")
+     };
+ 
+     function pE(EE, mE) {
+       (0, uE.e)(null === mE ? null : EE, mE, OE)
+     }
+   },
+   64545: (EE, mE, XE) => {
+     XE.d(mE, {
+       e: () => OE
+     });
+     var uE = XE(86);
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L818-L839` → after: `L1138-L1146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR1138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L1138-L1146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/146.js#L1138-L1146) · [Before (L818-L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/146.js#L818-L839)

```diff
-       let {
-         children: Pe,
-         className: Ne,
-         padDefaultFocus: qe = !1,
-         onScrolledToEnd: le
-       } = ee;
-       const se = (0, Me.useRef)(null),
-         {
-           after: Qe
-         } = (0, Ye.e)(se, "y");
-       return (0, Me.useEffect)((() => {
-         Qe || null === le || void 0 === le || le()
-       }), [Qe, le]), (0, te.jsx)("div", {
-         ref: se,
-         className: ye()("ScrollToEndText", Ne, {
-           ScrollToEndTextMoreBelow: Qe
- ... (6 more removed lines; see GitHub link above)
+       const [mE, XE] = (0, uE.useReducer)((EE => EE + 1), 0);
+       (0, uE.useEffect)((() => {
+         const mE = EE - performance.now();
+         if (0 === EE || mE <= 0) return;
+         const uE = window.setTimeout(XE, Math.ceil(mE));
+         return () => {
+           window.clearTimeout(uE)
+         }
+       }), [EE, mE])
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L842` → after: `L1149-L1166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR1149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L1149-L1166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/146.js#L1149-L1166) · [Before (L842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/146.js#L842)

```diff
-   7968: () => {}
+   64475: (EE, mE, XE) => {
+     XE.d(mE, {
+       b: () => UE,
+       f: () => pE,
+       j: () => lE,
+       n: () => uE,
+       o: () => OE
+     });
+     const uE = "lobbyMapVote";
+ 
+     function OE(EE, mE) {
+       const XE = EE.reduce(((EE, mE) => EE + mE[5]), 0);
+       return 0 === XE ? 0 === EE.length ? 0 : Math.round(100 / EE.length) : Math.round(EE[mE][5] / XE * 100)
+     }
+     const pE = "lobbyMapAdd",
+       lE = "lobbyMapAddShown",
+ ... (2 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/147.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/147.js` (43 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39)

#### 1. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/147.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/147.js#L4)

```diff
-   7976: (ee, Pe, Ne) => {
+   8001: (EE, mE, XE) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L6` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/147.js#L6-L8) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/147.js#L6)

```diff
-       d: () => Re
+       b: () => cE,
+       e: () => IE,
+       f: () => LE
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L8` → after: `L10-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L10-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/147.js#L10-L12) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/147.js#L8)

```diff
-     var Me = Ne(1373),
+     var uE = XE(1607),
+       OE = (XE(8005), XE(1530)),
+       pE = XE(1392),
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L10-L16` → after: `L14-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L14-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/147.js#L14-L17) · [Before (L10-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/147.js#L10-L16)

```diff
-       ye = Ne(1874),
-       Ye = Ne(1982),
-       te = Ne(5186),
-       le = Ne(846),
-       se = Ne(5119),
-       Qe = Ne(6578),
-       xe = Ne(1411);
+       UE = XE(1865),
+       DE = (XE(86), XE(6828)),
+       qE = XE(1897),
+       CE = XE(1412);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L20` → after: `L21-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L21-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/147.js#L21-L26) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/147.js#L20)

```diff
-         game: Pe
+         children: mE,
+         label: XE,
+         className: pE,
+         circleInfoText: DE,
+         disabled: IE,
+         onLabelClick: cE
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L22-L25` → after: `L28-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L28-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/147.js#L28-L40) · [Before (L22-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/147.js#L22-L25)

```diff
-       const Ne = (0, le.is99NightsCrazyGamesBundle)() ? "large" : "small",
-         Me = (0, se.g)(Pe, Ne),
-         Re = (0, te.f)(Me),
-         Le = void 0 !== Re.blurhash;
+       const {
+         t: LE
+       } = (0, OE.F)(), ME = (0, CE.jsxs)(uE.e, {
+         level: 2,
+         surface: "panel",
+         className: lE()("Label", {
+           ClickableLabel: void 0 !== cE
+         }),
+         onClick: cE,
+         children: [LE(XE), DE && (0, CE.jsx)(qE.d, {
+           name: "circle-info"
+         })]
+       });
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L27-L32` → after: `L42-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L42-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/147.js#L42-L49) · [Before (L27-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/147.js#L27-L32)

```diff
-         className: "SchematicImageContainer",
-         children: [Re.isLoading && !Le && (0, xe.jsx)(Ye.b, {
-           loaderType: "Secondary"
-         }), !Re.failed && (null !== Re.src || Le) && (0, xe.jsx)("div", {
-           className: qe()("SchematicImage", Qe.e, {
-             SchematicImageFadeIn: Re.fadeIn && !Le
+         className: lE()("LabeledInput", {
+           [pE]: pE,
+           DisabledLabelInput: IE
+         }),
+         children: [DE && (0, CE.jsx)(UE.g, {
+           tooltipInner: (0, CE.jsx)("div", {
+             className: "LabeledInputTooltip",
+             children: LE(DE)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L34-L36` → after: `L51-L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L51-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/147.js#L51-L175) · [Before (L34-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/147.js#L34-L36)

```diff
-           style: (0, Qe.c)(Re),
-           children: (0, xe.jsx)(Qe.b, {
-             image: Re
+           children: ME
+         }), !DE && ME, mE]
+       })
+     }
+ 
+     function cE(EE) {
+       let {
+         checked: mE,
+         setChecked: XE,
+         disabled: OE = !1,
+         ariaLabel: pE
+       } = EE;
+       return (0, CE.jsx)(uE.e, {
+         level: 2,
+         surface: "panel",
+         className: "OtherInput ClickableOtherInput",
+ ... (109 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L38-L39` → after: `L177-L323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L177-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/147.js#L177-L323) · [Before (L38-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/147.js#L38-L39)

```diff
-         }), Re.failed && (0, xe.jsx)("div", {
-           className: "SchematicImageError",
+         }), (0, DE.jsxs)("div", {
+           className: "PluginCardBody",
+           children: [(0, DE.jsx)("div", {
+             className: "PluginCardTitle",
+             children: qE(cE[mE])
+           }), (0, DE.jsx)("div", {
+             className: "PluginCardDescription",
+             children: qE(LE[mE])
+           })]
+         }), (0, DE.jsx)("span", {
+           className: "PluginCardToggleLabel",
+           children: qE(CE ? "general:on" : "general:off")
+         })]
+       })
+     }
+     const cE = {
+ ... (131 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L41` → after: `L325-L327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L325-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/147.js#L325-L327) · [Before (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/147.js#L41)

```diff
-             name: "face-dizzy"
+             checked: XE,
+             setChecked: OE,
+             disabled: !pE
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L47-L49` → after: `L358-L362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L358-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/147.js#L358-L362) · [Before (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/147.js#L47-L49)

```diff
-   7960: (ee, Pe, Ne) => {
-     Ne.r(Pe), Ne.d(Pe, {
-       default: () => Ke
+   7996: (EE, mE, XE) => {
+     XE.d(mE, {
+       b: () => eE,
+       d: () => AE,
+       g: () => oE
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L51-L53` → after: `L364-L365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L364-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/147.js#L364-L365) · [Before (L51-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/147.js#L51-L53)

```diff
-     Ne(7968);
-     var Me = Ne(64),
-       qe = Ne(1373),
+     XE(86);
+     var uE = XE(1392),
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L55-L72` → after: `L367-L376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L367-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/147.js#L367-L376) · [Before (L55-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/147.js#L55-L72)

```diff
-       Ye = Ne(449),
-       te = Ne(1341),
-       le = Ne(437),
-       se = Ne(1535),
-       Qe = Ne(1458),
-       xe = Ne(2006),
-       Re = Ne(7976),
-       Le = Ne(1974),
-       me = Ne(7982),
-       he = Ne(1982),
-       ue = Ne(2028),
-       He = Ne(3108),
-       Xe = Ne(1874),
-       de = Ne(1332),
-       Ve = Ne(4488),
-       Fe = Ne(7991),
- ... (2 more removed lines; see GitHub link above)
+       pE = XE(452),
+       lE = XE(7094),
+       UE = XE(787),
+       DE = XE(8001),
+       qE = XE(5262),
+       CE = XE(1897),
+       IE = XE(1530),
+       cE = XE(8009),
+       LE = XE(1607),
+       ME = XE(1412);
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L74` → after: `L378-L469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L378-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/147.js#L378-L469) · [Before (L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/147.js#L74)

```diff
-     function je() {
+     function eE(EE) {
+       let {
+         icon: mE,
+         title: XE,
+         disabled: uE,
+         children: pE
+       } = EE;
+       return (0, ME.jsxs)(LE.e, {
+         level: 3,
+         surface: "control",
+         className: OE()("ManageCard", {
+           ManageCardDisabled: uE
+         }),
+         children: [(0, ME.jsxs)("div", {
+           className: "ManageCardHead",
+           children: [(0, ME.jsx)("div", {
+ ... (76 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L77-L81` → after: `L472-L501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L472-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/147.js#L472-L501) · [Before (L77-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/147.js#L77-L81)

```diff
-       } = (0, se.D)(), Pe = (0, ue.useNavigatePreserveSearch)(), Ne = (0, Ve.m)(), qe = (0, Me.useMemo)((() => [...de.d].sort(((Pe, Me) => {
-         var qe, ye;
-         const Ye = (null !== (qe = (0, Ve.c)(Me, Ne)) && void 0 !== qe ? qe : 0) - (null !== (ye = (0, Ve.c)(Pe, Ne)) && void 0 !== ye ? ye : 0);
-         return 0 !== Ye ? Ye : (0, Se.q)(Pe, ee).localeCompare((0, Se.q)(Me, ee))
-       }))), [Ne, ee]);
+       } = (0, IE.F)(), oE = !CE, JE = {
+         tpRequests: {
+           isEnabled: () => !uE.disableTpRequests,
+           kR: EE => OE("disableTpRequests", !EE)
+         },
+         spawnProtection: {
+           isEnabled: () => !uE.disableSpawnProtection,
+           kR: EE => OE("disableSpawnProtection", !EE)
+         },
+         spawnReset: {
+           isEnabled: () => !!uE.enableSpawnReset,
+           kR: EE => OE("enableSpawnReset", EE)
+         },
+         smpMarketplace: {
+           isEnabled: () => !!uE.enableSmpMarketplace,
+           kR: EE => OE("enableSmpMarketplace", EE)
+ ... (14 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L83-L87` → after: `L503-L638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L503-L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/147.js#L503-L638) · [Before (L83-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/147.js#L83-L87)

```diff
-         children: [(0, Ze.jsx)("div", {
-           className: "StudioPageHeader",
-           children: (0, Ze.jsx)("h1", {
-             className: "StudioPageTitle",
-             children: ee("studio:firstPartyGames")
+         children: [!1 === uE.schematicContainsSpawnBlock && (0, ME.jsx)("div", {
+           className: "ManageWarningBanner",
+           children: AE("worldBuilder:mustContainSpawnBlock")
+         }), (0, ME.jsxs)("div", {
+           className: "ManageSettingsGrid",
+           children: [(0, ME.jsxs)(eE, {
+             icon: "globe",
+             title: AE("worldBuilder:worldRulesSection"),
+             disabled: !LE,
+             children: [(0, ME.jsx)(PE, {
+               label: AE("classic:defaultGamemode"),
+               caption: AE("classic:defaultGamemodeDescription"),
+               disabled: oE,
+               children: (0, ME.jsx)(qE.e, {
+                 controlClassName: "ManageDropdown",
+                 options: lE.A.map((EE => ({
+ ... (120 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L89-L100` → after: `L640-L718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L640-L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/147.js#L640-L718) · [Before (L89-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/147.js#L89-L100)

```diff
-         }), (0, Ze.jsx)(me.b, {
-           className: "StudioTable AnimFadeIn",
-           columns: [{
-             key: "game",
-             header: ee("general:game")
-           }, {
-             key: "ccu",
-             header: ee("studio:metricCcu")
-           }],
-           rows: qe,
-           getRowKey: ee => ee,
-           renderRow: Me => {
+         })]
+       })
+     }
+   },
+   7992: (EE, mE, XE) => {
+     XE.d(mE, {
+       g: () => Am,
+       c: () => em,
+       f: () => Mm,
+       j: () => Pm
+     });
+     var uE = XE(86),
+       OE = XE(1850),
+       pE = XE(1991),
+       lE = XE(2306),
+       UE = XE(1530),
+ ... (63 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L102-L111` → after: `L720-L1014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L720-L1014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/147.js#L720-L1014) · [Before (L102-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/147.js#L102-L111)

```diff
-             return (0, Ze.jsxs)("tr", {
-               onClick: () => {
-                 Pe((0, Se.s)((0, te.e)(Me, !0)))
-               },
-               children: [(0, Ze.jsx)("td", {
-                 children: (0, Ze.jsx)(Fe.f, {
-                   thumbnail: (0, Ze.jsx)(Fe.d, {
-                     game: Me
-                   }),
-                   name: (0, Se.q)(Me, ee)
+             return XE(null !== (EE = uE.error) && void 0 !== EE ? EE : new Error("Couldn't read the file"))
+           }, uE.readAsDataURL(EE)
+         }))
+       }(EE), XE = await
+       function(EE) {
+         return new Promise(((mE, XE) => {
+           const uE = new Image;
+           uE.onload = () => mE(uE), uE.onerror = () => XE(new gE("Failed to load image")), uE.src = EE
+         }))
+       }(mE);
+       if (0 === XE.naturalWidth || 0 === XE.naturalHeight) throw new gE(`Image has no size (${XE.naturalWidth}x${XE.naturalHeight})`);
+       if (XE.naturalHeight > XE.naturalWidth) throw new fE;
+       const uE = 1024 * xE,
+         {
+           dataUrl: OE,
+           finalQuality: pE
+ ... (279 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L113-L114` → after: `L1016-L1024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R1016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L1016-L1024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/147.js#L1016-L1024) · [Before (L113-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/147.js#L113-L114)

```diff
-               }), (0, Ze.jsx)("td", {
-                 children: (0, le.I)(null !== (qe = (0, Ve.c)(Me, Ne)) && void 0 !== qe ? qe : 0)
+               }), (0, WE.jsx)(GE, {
+                 schematicId: mE,
+                 hasReadUploadPolicy: ME,
+                 onPolicyValidationError: () => {
+                   oE(!0)
+                 },
+                 onThumbnailReady: async (EE, mE, XE) => {
+                   await pE(EE, mE, XE), LE(!0), TE.current = setTimeout(OE, vE)
+                 }
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L117` → after: `L1198-L1209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R1198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L1198-L1209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/147.js#L1198-L1209) · [Before (L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/147.js#L117)

```diff
-           }
+           }), pE.policyRows.length > 0 && (0, WE.jsx)("ul", {
+             className: "RejectedThumbnailPolicyRows",
+             children: pE.policyRows.map((EE => (0, WE.jsxs)("li", {
+               children: [(0, WE.jsx)(CE.d, {
+                 name: "x"
+               }), (0, WE.jsx)("span", {
+                 children: OE(EE)
+               })]
+             }, EE)))
+           }), (0, WE.jsxs)("div", {
+             children: [null !== pE.example && null === uE.reason && `${OE(pE.example)} `, OE(pE.fix)]
+           })]
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L122` → after: `L1215-L1234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R1215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L1215-L1234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/147.js#L1215-L1234) · [Before (L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/147.js#L122)

```diff
-     function Ke() {
+     function Em(EE) {
+       return null !== EE.preview ? EE.preview : EE.approved ? `${tE.clientSideServerUrls.s3Url}/${(0,AE.d)(EE.id)}` : null
+     }
+ 
+     function mm(EE) {
+       return null !== EE.pendingKey ? {
+         pendingKey: EE.pendingKey
+       } : {
+         thumbnailId: EE.id
+       }
+     }
+ 
+     function Xm(EE) {
+       var mE, XE;
+       let {
+         schematicData: lE,
+ ... (4 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L125` → after: `L1237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R1237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L1237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/147.js#L1237) · [Before (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/147.js#L125)

```diff
-       } = (0, se.D)(), Pe = (0, ue.useNavigatePreserveSearch)(), {
+       } = (0, UE.F)(), {
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L128-L147` → after: `L1240-L1261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R1240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L1240-L1261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/147.js#L1240-L1261) · [Before (L128-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/147.js#L128-L147)

```diff
-       } = (0, Qe.d)(), {
-         isCreating: de,
-         create: Ve
-       } = (0, He.j)(), [Ke, ze] = (0, Me.useState)(null), [We, ke] = (0, Me.useState)(null), [De, Je] = (0, Me.useState)(!1);
-       (0, Me.useEffect)((() => {
-         qe || (Je(!1), xe.c.getPublishedGamePreviews(Ne, {
-           searchQuery: null,
-           pageNumber: 1,
-           pageSize: 50,
-           onlyFavouriteGames: !1,
-           onlyOwnedGames: !0,
-           onlyApprovedGames: !1,
-           schematicIdsToExclude: [],
-           gameCategories: [],
-           upAndComing: !1
-         }).then((ee => {
- ... (4 more removed lines; see GitHub link above)
+       } = (0, JE.d)(), yE = (0, oE.c)(), [bE, HE] = (0, uE.useState)([]), [hE, jE] = (0, uE.useState)([]), [zE, QE] = (0, uE.useState)(!0), [SE, iE] = (0, uE.useState)(!1), [sE, RE] = (0, uE.useState)(null !== (mE = lE.customThumbnailId) && void 0 !== mE ? mE : null), [BE, fE] =  … [truncated]
+ 
+       function GE(EE, mE) {
+         FE.current && (clearTimeout(FE.current), FE.current = null), fE(EE), null !== EE && mE && (FE.current = setTimeout((() => {
+           fE(null), FE.current = null
+         }), 5e3))
+       }(0, uE.useEffect)((() => () => {
+         clearTimeout(NE.current), clearTimeout(FE.current)
+       }), []);
+       const vE = (0, uE.useCallback)((() => {
+         QE(!0), PE.b.getOwnedThumbnails(ME).then((EE => {
+           const mE = [],
+             XE = [];
+           for (const uE of EE.thumbnails) uE.rejection ? mE.push({
+             thumbnail: uE,
+             rejection: uE.rejection
+ ... (6 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L149-L151` → after: `L1263-L1287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R1263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L1263-L1287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/147.js#L1263-L1287) · [Before (L149-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/147.js#L149-L151)

```diff
-           console.error("Failed to get owned published games", ee), Je(!0)
-         })), xe.c.getOwnedUnpublishedGames(Ne).then((ee => {
-           ke(ee)
+           console.error("Failed to fetch thumbnails:", EE)
+         })).finally((() => {
+           QE(!1)
+         }))
+       }), [ME]);
+       async function kE(EE, mE, XE) {
+         return PE.b.uploadSchematicThumbnail(ME, EE, mE, XE).then((() => {
+           GE({
+             text: LE("thumbnail:uploadedAwaitingModeration"),
+             type: "success"
+           }, !0), vE()
+         }))
+       }
+ 
+       function rE() {
+         gE.current = Date.now(), NE.current = null;
+ ... (9 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L153-L161` → after: `L1289-L1309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R1289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L1289-L1309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/147.js#L1289-L1309) · [Before (L153-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/147.js#L153-L161)

```diff
-           console.error("Failed to get owned unpublished games", ee), Je(!0)
-         })))
-       }), [qe, Ne]);
-       const ve = null !== Ke && null !== We ? [...Ke.results, ...We] : [],
-         pe = !De && (null === Ke || null === We),
-         Ae = !pe && !De && 0 === ve.length,
-         ne = !qe && Ne.playerHasRank("developer");
-       return (0, Ze.jsxs)("div", {
-         className: "StudioPage StudioGameList",
+           yE.current && (GE({
+             text: EE.errorMessageForUser ? LE(EE.errorMessageForUser, EE.errorMessageTranslationParams) : LE("thumbnail:failedToSetThumbnail"),
+             type: "error"
+           }, !0), RE(KE.current))
+         }))
+       }
+ 
+       function ZE(EE) {
+         RE(EE), xE.current = EE;
+         const mE = Date.now() - gE.current;
+         mE >= 1e3 ? rE() : (GE({
+           text: LE("thumbnail:settingThumbnail"),
+           type: "info"
+         }, !1), NE.current || (NE.current = setTimeout((() => {
+           rE()
+         }), 1e3 - mE)))
+ ... (5 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L163-L172` → after: `L1311-L1314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R1311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L1311-L1314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/147.js#L1311-L1314) · [Before (L163-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/147.js#L163-L172)

```diff
-           className: "StudioPageHeader",
-           children: [(0, Ze.jsx)("h1", {
-             className: "StudioPageTitle",
-             children: ee("studio:myGames")
-           }), (0, Ze.jsxs)(Le.m, {
-             onClick: Ve,
-             loading: de,
-             children: [(0, Ze.jsx)(Xe.b, {
-               name: "plus"
-             }), " ", ee("homePage:createCustomGame")]
+           className: "SectionTitle",
+           children: [LE("thumbnail:gameThumbnail"), BE && (0, WE.jsx)("span", {
+             className: eE()("ThumbnailActionMsg", `ThumbnailActionMsg--${BE.type}`),
+             children: BE.text
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L174-L204` → after: `L1316-L1422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R1316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L1316-L1422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/147.js#L1316-L1422) · [Before (L174-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/147.js#L174-L204)

```diff
-         }), pe && (0, Ze.jsx)("div", {
-           className: "StudioPageLoader AnimFadeIn",
-           children: (0, Ze.jsx)(he.b, {})
-         }), De && (0, Ze.jsx)("div", {
-           className: "StudioPageMessage AnimFadeIn",
-           children: ee("studio:failedToLoadGames")
-         }), Ae && (0, Ze.jsx)("div", {
-           className: "StudioPageMessage AnimFadeIn",
-           children: ee("studio:noGamesYet")
-         }), !pe && !De && !Ae && (0, Ze.jsx)(me.b, {
-           className: "StudioTable AnimFadeIn",
-           columns: [{
-             key: "game",
-             header: ee("general:game")
-           }, {
-             key: "status",
- ... (15 more removed lines; see GitHub link above)
+         }), (0, WE.jsxs)(VE.e, {
+           level: 2,
+           className: "SectionBody",
+           children: [hE.length > 0 && (0, WE.jsx)(dE, {
+             rejectedThumbnails: hE,
+             isAcknowledging: SE,
+             onAcknowledge: async function() {
+               iE(!0);
+               const EE = await Promise.allSettled(hE.map((EE => {
+                 let {
+                   thumbnail: mE
+                 } = EE;
+                 return PE.b.deleteSchematicThumbnail(ME, mm(mE))
+               })));
+               if (!yE.current) return;
+               iE(!1);
+ ... (91 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L206-L222` → after: `L1424-L1446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R1424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L1424-L1446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/147.js#L1424-L1446) · [Before (L206-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/147.js#L206-L222)

```diff
-                 var ee;
-                 ee = Ne.schematicId, Pe((0, Se.s)((0, te.b)(ee)))
-               },
-               children: [(0, Ze.jsx)("td", {
-                 children: (0, Ze.jsx)(Fe.f, {
-                   thumbnail: (0, Ze.jsx)(Re.d, {
-                     game: Ne
-                   }),
-                   name: Ne.name
-                 })
-               }), (0, Ze.jsx)("td", {
-                 children: (0, Ze.jsx)("span", {
-                   className: ye()("StudioGameListStatusChip", {
-                     StudioGameListStatusChipPublished: "published" === Me,
-                     StudioGameListStatusChipTakenDown: "takenDown" === Me
-                   }),
- ... (1 more removed lines; see GitHub link above)
+                 IE && function(EE) {
+                   let {
+                     schematicId: mE,
+                     ownedThumbnailCount: XE,
+                     onThumbnailReady: uE,
+                     onClose: pE
+                   } = EE;
+                   OE.NotificationProvider.showCustomPopup({
+                     body: EE => (0, WE.jsx)(nE, {
+                       schematicId: mE,
+                       ownedThumbnailCount: XE,
+                       onClose: EE,
+                       onThumbnailReady: uE
+                     }),
+                     middleScreenPopupClassName: "SchematicThumbnailPopup",
+                     onClose: pE,
+ ... (7 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L224-L227` → after: `L1448-L1453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R1448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L1448-L1453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/147.js#L1448-L1453) · [Before (L224-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/147.js#L224-L227)

```diff
-               }), (0, Ze.jsx)("td", {
-                 children: (0, le.I)(Ne.ccu)
-               }), (0, Ze.jsx)("td", {
-                 children: (0, le.I)(Ne.favourites)
+               },
+               children: [(0, WE.jsx)(CE.d, {
+                 name: "plus"
+               }), (0, WE.jsx)("div", {
+                 className: "ThumbnailGridItemLabel",
+                 children: LE("thumbnail:uploadThumbnail")
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L230-L231` → after: `L1509-L1521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R1509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L1509-L1521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/147.js#L1509-L1521) · [Before (L230-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/147.js#L230-L231)

```diff
-           }
-         }), ne && (0, Ze.jsx)(je, {})]
+           }), Object.values(um.q).map((EE => (0, WE.jsx)(pm.f, {
+             id: EE,
+             isSelected: EE === DE,
+             setSelected: JE,
+             disabled: !AE
+           }, EE)))]
+         }), DE === um.q.CUSTOM && (0, WE.jsx)(lm.e, {
+           folderName: CE,
+           onTexturePackUpdated: JE,
+           disabled: !AE,
+           maxFileSizeMb: 25,
+           packOwner: "customGame"
+         })]
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L234-L241` → after: `L1524-L1527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R1524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L1524-L1527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/147.js#L1524-L1527) · [Before (L234-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/147.js#L234-L241)

```diff
-   },
-   7991: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       d: () => Ye,
-       f: () => ye
-     });
-     var Me = Ne(2058),
-       qe = Ne(1411);
+     var Dm = XE(8108),
+       qm = XE(452),
+       Cm = XE(8001),
+       Im = XE(5262);
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L245-L246` → after: `L1532-L1534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R1532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L1532-L1534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/147.js#L1532-L1534) · [Before (L245-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/147.js#L245-L246)

```diff
-         thumbnail: Pe,
-         name: Ne
+         gameCategory: XE,
+         setGameCategory: uE,
+         disabled: OE
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L249-L255` → after: `L1538-L1568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R1538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L1538-L1568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/147.js#L1538-L1568) · [Before (L249-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/147.js#L249-L255)

```diff
-         className: "StudioTableGameCell",
-         children: [(0, qe.jsx)("div", {
-           className: "StudioTableThumbnail",
-           children: Pe
-         }), (0, qe.jsx)("span", {
-           className: "StudioTableGameName",
-           children: Ne
+         className: "GameCategoryPicker",
+         children: [(0, WE.jsx)(Cm.e, {
+           label: "worldBuilder:gameCategoryGroup",
+           className: "GameCategoryGroup",
+           disabled: OE,
+           children: (0, WE.jsx)(Im.e, {
+             options: qm.pb.map((EE => ({
+               value: EE,
+               label: qm.mb[EE]
+             }))),
+             value: lE,
+             onChange: EE => {
+               EE.value !== lE && uE(qm.gb[EE.value][0])
+             }
+           })
+         }), (0, WE.jsx)(Cm.e, {
+ ... (15 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L262` → after: `L1576-L1585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R1576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L1576-L1585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/147.js#L1576-L1585) · [Before (L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/147.js#L262)

```diff
-         game: Pe
+         editor: mE,
+         onClose: XE
+       } = EE;
+       const {
+         t: uE
+       } = (0, UE.F)(), {
+         schematicData: OE,
+         updateSchematicData: pE,
+         publishFormEnabled: DE,
+         formEnabled: qE
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L264-L267` → after: `L1587-L1749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R1587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L1587-L1749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/147.js#L1587-L1749) · [Before (L264-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/147.js#L264-L267)

```diff
-       return (0, qe.jsx)("img", {
-         className: "StudioTableThumbnailImage",
-         src: (0, Me.n)(Pe),
-         alt: ""
+       return (0, WE.jsxs)(WE.Fragment, {
+         children: [(0, WE.jsxs)(cE.b, {
+           icon: "pen-to-square",
+           title: uE("worldBuilder:basicsSection"),
+           disabled: !qE,
+           children: [(0, WE.jsx)(cE.d, {
+             label: uE("general:name"),
+             caption: uE("worldBuilder:schematicNameTagsHint"),
+             children: (0, WE.jsx)(lE.e, {
+               className: "SchematicPageName",
+               defaultValue: OE.name,
+               onValueChange: EE => pE("name", EE),
+               placeholderText: uE("worldBuilder:schematicNamePlaceholder"),
+               maxLength: IE._
+             })
+           }), (0, WE.jsx)(cE.d, {
+ ... (147 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L271` → after: `L1753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R1753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L1753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/147.js#L1753) · [Before (L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/147.js#L271)

```diff
-   7982: (ee, Pe, Ne) => {
+   8011: (EE, mE, XE) => {
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L273` → after: `L1755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R1755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L1755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/147.js#L1755) · [Before (L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/147.js#L273)

```diff
-       b: () => te
+       d: () => eE
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L275-L276` → after: `L1757-L1758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R1757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L1757-L1758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/147.js#L1757-L1758) · [Before (L275-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/147.js#L275-L276)

```diff
-     var Me = Ne(64),
-       qe = Ne(1373),
+     var uE = XE(86),
+       OE = XE(1392),
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L278` → after: `L1760-L1768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R1760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L1760-L1768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/147.js#L1760-L1768) · [Before (L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/147.js#L278)

```diff
-       Ye = Ne(1411);
+       lE = XE(1530),
+       UE = XE(1897),
+       DE = XE(1991),
+       qE = XE(1865),
+       CE = XE(2001),
+       IE = XE(8013),
+       cE = XE(1859),
+       LE = XE(8029),
+       ME = XE(1412);
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L282-L286` → after: `L1772-L1774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R1772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L1772-L1774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/147.js#L1772-L1774) · [Before (L282-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/147.js#L282-L286)

```diff
-         columns: Pe,
-         rows: Ne,
-         getRowKey: qe,
-         renderRow: te,
-         className: le
+         editor: mE,
+         className: XE,
+         publishRefusal: OE = null
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L288-L294` → after: `L1776-L1809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R1776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L1776-L1809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/147.js#L1776-L1809) · [Before (L288-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/147.js#L288-L294)

```diff
-       return (0, Ye.jsxs)("table", {
-         className: ye()("Table", le),
-         children: [(0, Ye.jsx)("thead", {
-           children: (0, Ye.jsx)("tr", {
-             children: Pe.map((ee => (0, Ye.jsx)("th", {
-               children: ee.header
-             }, ee.key)))
+       const {
+         t: eE
+       } = (0, lE.F)(), {
+         schematicData: AE,
+         formEnabled: PE,
+         publishFormEnabled: oE,
+         publishSuspendedUntil: JE
+       } = mE, TE = !PE || !oE, yE = (0, LE.h)(), [bE, HE] = (0, uE.useState)(!1), hE = () => {
+         HE(!1)
+       };
+       return (0, ME.jsxs)("div", {
+         className: pE()("PublishButtonContainer", XE),
+         children: [mE.canEditSourceWorld && (0, ME.jsxs)(DE.f, {
+           onClick: mE.editSourceWorld,
+           disabled: !PE,
+           children: [(0, ME.jsx)(UE.d, {
+ ... (18 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L296-L299` → after: `L1811-L1846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R1811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L1811-L1846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/147.js#L1811-L1846) · [Before (L296-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/147.js#L296-L299)

```diff
-         }), (0, Ye.jsx)("tbody", {
-           children: Ne.map(((ee, Pe) => (0, Ye.jsx)(Me.Fragment, {
-             children: te(ee, Pe)
-           }, qe(ee))))
+         }), !0 === AE.gamePublished && (0, ME.jsxs)(ME.Fragment, {
+           children: [(0, ME.jsx)(qE.g, {
+             tooltipInner: (0, ME.jsx)("div", {
+               className: "PublishButtonTooltip",
+               children: eE("worldBuilder:unpublishAsGameDescription")
+             }),
+             children: (0, ME.jsxs)(DE.P, {
+               onClick: mE.unpublishSchematic,
+               disabled: TE,
+               children: [(0, ME.jsx)(UE.d, {
+                 name: "rocket-launch"
+               }), " ", eE("worldBuilder:unpublishAsGame"), " ", (0, ME.jsx)(UE.d, {
+                 name: "info-circle"
+               })]
+             })
+           }), (0, ME.jsxs)(DE.f, {
+ ... (20 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L304` → after: `L1851-L2145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R1851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L1851-L2145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/147.js#L1851-L2145) · [Before (L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/147.js#L304)

```diff
-   7968: () => {}
+   8074: (EE, mE, XE) => {
+     XE.d(mE, {
+       d: () => lE,
+       h: () => pE
+     });
+     var uE = XE(1547),
+       OE = XE(2032);
+     async function pE(EE, mE) {
+       try {
+         return await OE.b.getGame(EE, mE, !0)
+       } catch (XE) {
+         if ((0, OE.c)(XE)) throw XE;
+         return console.error("Failed to get game, asking again", XE), await OE.b.getGame(EE, mE, !0)
+       }
+     }
+     async function lE(EE) {
+ ... (279 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/148.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/148.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L4-L434` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/148.js#L4) · [Before (L4-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/148.js#L4-L434)

```diff
-   7976: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       d: () => Re
-     });
-     var Me = Ne(1373),
-       qe = Ne.n(Me),
-       ye = Ne(1874),
-       Ye = Ne(1982),
-       te = Ne(5186),
-       le = Ne(846),
-       se = Ne(5119),
-       Qe = Ne(6578),
-       xe = Ne(1411);
- 
-     function Re(ee) {
-       let {
- ... (415 more removed lines; see GitHub link above)
+   38320: (EE, mE, XE) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L438-L441` → after: `L8-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L8-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/148.js#L8-L29) · [Before (L438-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/148.js#L438-L441)

```diff
-     const Me = {
-       1: Ne(9507),
-       2: Ne(9509),
-       3: Ne(9517)
+     var uE = XE(1392),
+       OE = XE.n(uE),
+       pE = XE(86),
+       lE = XE(7071),
+       UE = XE(1412);
+ 
+     function DE(EE) {
+       let {
+         locked: mE,
+         children: XE
+       } = EE;
+       const uE = (0, pE.useRef)(null),
+         DE = (0, lE.g)(uE, "y");
+       return (0, UE.jsx)("div", {
+         ref: uE,
+         className: OE()("CreateCustomLobbyBody", {
+ ... (6 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L444` → after: `L32-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L32-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/148.js#L32-L167) · [Before (L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/148.js#L444)

```diff
-   7982: (ee, Pe, Ne) => {
+   41622: (EE, mE, XE) => {
+     XE.r(mE), XE.d(mE, {
+       showFirstWorldSetupV2Popup: () => AE
+     });
+     XE(8005), XE(38304);
+     var uE = XE(7094),
+       OE = XE(86),
+       pE = XE(3071),
+       lE = XE(1530),
+       UE = XE(1850),
+       DE = XE(38320),
+       qE = XE(8009),
+       CE = XE(1991),
+       IE = XE(1640),
+       cE = XE(2978),
+       LE = XE(38315),
+ ... (120 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L448-L449` → after: `L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/148.js#L171) · [Before (L448-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/148.js#L448-L449)

```diff
-     var Me = Ne(64),
-       qe = Ne(1373),
+     var uE = XE(1392),
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L451-L467` → after: `L173-L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L173-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/148.js#L173-L236) · [Before (L451-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/148.js#L451-L467)

```diff
-       Ye = Ne(1411);
- 
-     function te(ee) {
-       let {
-         columns: Pe,
-         rows: Ne,
-         getRowKey: qe,
-         renderRow: te,
-         className: le
-       } = ee;
-       return (0, Ye.jsxs)("table", {
-         className: ye()("Table", le),
-         children: [(0, Ye.jsx)("thead", {
-           children: (0, Ye.jsx)("tr", {
-             children: Pe.map((ee => (0, Ye.jsx)("th", {
-               children: ee.header
- ... (1 more removed lines; see GitHub link above)
+       pE = XE(7094),
+       lE = XE(1530),
+       UE = XE(1607),
+       DE = XE(1412);
+     const qE = [...pE.g, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];
+ 
+     function CE(EE) {
+       const {
+         disabled: mE,
+         hideWrapper: XE
+       } = EE, {
+         t: uE
+       } = (0, lE.F)(), OE = (EE.advancedMode ? qE.map((mE => [mE, EE.callbacks[mE]])) : pE.g.map((mE => [mE, EE.callbacks[mE]]))).map((EE => {
+         let [XE, uE] = EE;
+         return (0, DE.jsx)(IE, {
+           plugin: XE,
+ ... (48 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L469-L472` → after: `L238-L249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L238-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/148.js#L238-L249) · [Before (L469-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/148.js#L469-L472)

```diff
-         }), (0, Ye.jsx)("tbody", {
-           children: Ne.map(((ee, Pe) => (0, Ye.jsx)(Me.Fragment, {
-             children: te(ee, Pe)
-           }, qe(ee))))
+         }), (0, DE.jsxs)("div", {
+           className: "PluginCardBody",
+           children: [(0, DE.jsx)("div", {
+             className: "PluginCardTitle",
+             children: qE(cE[mE])
+           }), (0, DE.jsx)("div", {
+             className: "PluginCardDescription",
+             children: qE(LE[mE])
+           })]
+         }), (0, DE.jsx)("span", {
+           className: "PluginCardToggleLabel",
+           children: qE(CE ? "general:on" : "general:off")
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L477-L479` → after: `L272-L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L272-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/148.js#L272-L361) · [Before (L477-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/148.js#L477-L479)

```diff
-   7968: () => {},
-   9507: ee => {
-     ee.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGVJREFUGJVjYKAZ4LF0YGBgYPiPhrErsn9/8v/Tv5//P/37+b/9+5NYFaMowqaYCaby2Z4fDAwMDAwO684xOKw7hyLGwMDAwIhmKlxSyoWD4aCgOVwNskK4YgYGBhRFuAB2HxMLAPX+QYFf3uJZAAAAAElFTkSuQmCC"
+   38315: (EE, mE, XE) => {
+     XE.d(mE, {
+       c: () => CE,
+       e: () => IE
+     });
+     var uE = XE(1607),
+       OE = (XE(86), XE(1392)),
+       pE = XE.n(OE),
+       lE = XE(7094),
+       UE = XE(452),
+       DE = XE(1530),
+       qE = XE(1412);
+ 
+     function CE(EE) {
+       let {
+         value: mE,
+ ... (74 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L481-L486` → after: `L363-L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L363-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/148.js#L363-L364) · [Before (L481-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/148.js#L481-L486)

```diff
-   9509: ee => {
-     ee.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAKhJREFUOI1jYBhxgJGQAntrHgYGBgaGg0e//EcWDw0NZWRgYGBYvXo1inom6rkNAjBciMtFv18bQhhCEBexMqtgdSlNXYjXRbgAzKUws6juQhZ0AUIu+7HWA6+BtA9DuAthLtr/GatG3rA7WM2iXRiG+AkwMjAwMLCKnsfqUnQX2Whx … [truncated]
-   },
-   9517: ee => {
-     ee.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAK9JREFUOI3l0zEKwjAYhuE3QY+hWEWQ4lwovYE4WY+pDg7iBURwlrYgWtGD1EGCtk3aJZn6jV9+fh5CAp2LaBuY+zMArklW/PfreCUANttdaV7as31TE5pEyf0BwNQbAdCXUit1KmwUmaKkapd1Ya9atMn2h2PjQvdClVv+BCBNM+15 … [truncated]
-   }
+   8005: () => {},
+   38304: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/149.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/149.js` (40 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6)

#### 1. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L4-L541` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/149.js#L4) · [Before (L4-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/149.js#L4-L541)

```diff
-   8075: (ee, Pe, Ne) => {
-     var Me = Ne(8081);
- 
-     function qe() {}
- 
-     function ye() {}
-     ye.resetWarningCache = qe, ee.exports = function() {
-       function ee(ee, Pe, Ne, qe, ye, Ye) {
-         if (Ye !== Me) {
-           var te = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
-           throw te.name = "Invariant Violation", te
-         }
-       }
- 
-       function Pe() {
-         return ee
- ... (522 more removed lines; see GitHub link above)
+   38320: (EE, mE, XE) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L543` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/149.js#L6) · [Before (L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/149.js#L543)

```diff
-       b: () => le
+       c: () => DE
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L545` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/149.js#L8) · [Before (L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/149.js#L545)

```diff
-     var Me = Ne(1373),
+     var uE = XE(1392),
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L547-L549` → after: `L10-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L10-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/149.js#L10-L12) · [Before (L547-L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/149.js#L547-L549)

```diff
-       ye = Ne(64),
-       Ye = Ne(7086),
-       te = Ne(1411);
+       pE = XE(86),
+       lE = XE(7071),
+       UE = XE(1412);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L557` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/149.js#L20) · [Before (L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/149.js#L557)

```diff
-         le = (0, Ye.e)(Me, "y");
+         DE = (0, lE.g)(uE, "y");
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L569-L572` → after: `L32-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L32-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/149.js#L32-L34) · [Before (L569-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/149.js#L569-L572)

```diff
-   38352: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       c: () => Re,
-       d: () => me
+   41630: (EE, mE, XE) => {
+     XE.r(mE), XE.d(mE, {
+       showFirstWorldSetupPopup: () => PE
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L574-L619` → after: `L36-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L36-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/149.js#L36-L50) · [Before (L574-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/149.js#L574-L619)

```diff
-     var Me = Ne(64),
-       qe = Ne(1834),
-       ye = Ne(1535),
-       Ye = Ne(1982),
-       te = Ne(6541),
-       le = Ne(8002),
-       se = Ne(1623),
-       Qe = Ne(1658),
-       xe = Ne(1411);
- 
-     function Re(ee) {
-       let {
-         loading: Pe,
-         schematics: Ne,
-         onSchematicPicked: Me,
-         selectedSchematicIdList: qe = [],
- ... (30 more removed lines; see GitHub link above)
+     XE(8005), XE(38304);
+     var uE = XE(7094),
+       OE = XE(86),
+       pE = XE(3071),
+       lE = XE(1530),
+       UE = XE(1850),
+       DE = XE(38320),
+       qE = XE(1897),
+       CE = XE(8009),
+       IE = XE(1991),
+       cE = XE(1640),
+       LE = XE(2978),
+       ME = XE(38315),
+       eE = XE(7091),
+       AE = XE(1412);
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L622-L673` → after: `L53-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L53-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/149.js#L53-L57) · [Before (L622-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/149.js#L622-L673)

```diff
-       let {
-         ownedSchematics: Pe,
-         currentWorldSchematicId: Ne,
-         onClose: qe
-       } = ee;
-       const {
-         t: Ye
-       } = (0, ye.D)(), [te, Le] = (0, Me.useState)(null);
-       return (0, xe.jsxs)("div", {
-         className: "SchematicListWindow",
-         children: [null === te && (0, xe.jsxs)(xe.Fragment, {
-           children: [(0, xe.jsx)(Qe.b, {
-             role: "heading",
-             "aria-level": 1,
-             children: Ye("worldBuilder:schematicList")
-           }), (0, xe.jsxs)("div", {
- ... (36 more removed lines; see GitHub link above)
+       const mE = {
+         requested: !1,
+         closed: !1,
+         requestClose: () => {}
+       };
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L676-L678` → after: `L60-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L60-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/149.js#L60-L62) · [Before (L676-L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/149.js#L676-L678)

```diff
-           ownedSchematics: Pe,
-           currentWorldSchematicId: Ne,
-           onClose: ee
+           flow: mE,
+           close: XE,
+           ...EE
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L680-L725` → after: `L64-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L64-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/149.js#L64-L74) · [Before (L680-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/149.js#L680-L725)

```diff
-         middleScreenPopupClassName: "SchematicPopup",
-         onClose: Me,
-         unlockPointerKey: "schematicListPopup"
-       })
-     }
-   },
-   7976: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       d: () => Re
-     });
-     var Me = Ne(1373),
-       qe = Ne.n(Me),
-       ye = Ne(1874),
-       Ye = Ne(1982),
-       te = Ne(5186),
-       le = Ne(846),
- ... (30 more removed lines; see GitHub link above)
+         middleScreenPopupClassName: "CreateCustomLobbyPopup",
+         ignoreBackgroundPress: !0,
+         onExitButton: () => {
+           mE.requestClose("x")
+         },
+         dismiss: () => {
+           mE.requestClose("back")
+         },
+         onClose: () => {
+           mE.closed = !0, mE.requested || (0, eE.n)("none")
+         }
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L749-L753` → after: `L80-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L80-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/149.js#L80-L85) · [Before (L749-L753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/149.js#L749-L753)

```diff
-         folderName: Pe,
-         onTexturePackUpdated: qe,
-         disabled: ue = !1,
-         maxFileSizeMb: He,
-         packOwner: Xe
+         flow: mE,
+         close: XE,
+         onCreating: UE,
+         onCreated: PE,
+         onFailedClosed: oE,
+         join: JE
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L757-L768` → after: `L89-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L89-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/149.js#L89-L106) · [Before (L757-L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/149.js#L757-L768)

```diff
-       } = (0, le.D)(), [Ve, Fe] = (0, Me.useState)(!1), [Se, Ze] = (0, Me.useState)(null), [je, Ke] = (0, Me.useState)(null), ze = (0, Me.useRef)(null);
-       async function We(ee) {
-         Fe(!0);
-         try {
-           const Pe = await (0, se.l)(ee);
-           if ("customGame" === Xe && (0, Qe.j)(Pe)) return void Ze(de(Qe.d));
-           if (void 0 !== He) {
-             const ee = JSON.stringify(Pe).length / 1048576;
-             if (ee > He) return void Ze(de("customTexturePack:packTooBig", {
-               size: ee.toFixed(1),
-               max: He
-             }))
+       } = (0, lE.F)(), [yE, bE] = (0, OE.useState)(uE.n), [HE, hE] = (0, OE.useState)(!1), [jE, zE] = (0, OE.useState)(!1), [QE, SE] = (0, OE.useState)(""), iE = (0, OE.useRef)(performance.now()), sE = (0, LE.c)();
+       (0, OE.useEffect)((() => {
+         (0, eE.u)()
+       }), []);
+       const RE = () => (performance.now() - iE.current) / 1e3,
+         BE = EE => ({
+           isEnabled: () => yE.plugins[EE],
+           kR: mE => {
+             (0, eE.p)({
+               plugin: EE,
+               enabled: mE
+             }), bE({
+               ...yE,
+               plugins: {
+                 ...yE.plugins,
+                 [EE]: mE
+ ... (2 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L770-L793` → after: `L108-L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L108-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/149.js#L108-L122) · [Before (L770-L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/149.js#L770-L793)

```diff
-           Ze(null), Ke(null), qe(Pe), ze.current = Pe,
-             function(ee, Pe) {
-               const Me = ee.modelOverrides;
-               Me && Ne.e(309).then((() => Ne(39166))).then((Ne => {
-                 let {
-                   packDisplayName: qe,
-                   refusedPackModels: ye,
-                   packModelSummary: Ye
-                 } = Ne;
-                 const te = qe(ee.metaData);
-                 Pe(Ye(te, ye(te, Me, !1)))
-               })).catch((ee => {
-                 console.error("Checking the texture pack's models failed:", ee)
-               }))
-             }(Pe, (ee => {
-               ze.current === Pe && Ke(ee)
- ... (8 more removed lines; see GitHub link above)
+         }),
+         fE = EE => {
+           (0, eE.j)(EE, RE()), mE.requested = !0, zE(!0), UE(!0), SE(""), (0, eE.q)(yE), pE.e.createPersonalWorld(yE).then((EE => {
+             UE(!1);
+             const uE = PE(EE);
+             !mE.closed && sE.current ? (XE(), JE(EE)) : uE || (0, eE.n)("II")
+           }), (EE => {
+             if (console.error("Failed to create personal world:", EE), UE(!1), mE.requested = !1, mE.closed || !sE.current) return (0, eE.n)("none"), void oE(EE);
+             SE(EE.message), zE(!1)
+           }))
+         };
+       (0, OE.useLayoutEffect)((() => {
+         mE.requestClose = EE => {
+           if (mE.requested || QE) return (0, eE.j)(EE, RE()), void XE();
+           fE(EE)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L795-L807` → after: `L124-L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L124-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/149.js#L124-L125) · [Before (L795-L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/149.js#L795-L807)

```diff
-       }
-       const {
-         getRootProps: ke,
-         getInputProps: De,
-         isDragActive: Je,
-         open: ve
-       } = (0, Ye.e)({
-         onDrop: We,
-         noClick: !0,
-         noKeyboard: !0,
-         useFsAccessApi: !1,
-         disabled: ue
-       });
+       }));
+       const KE = (0, eE.h)(yE, TE);
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L809-L823` → after: `L127-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L127-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/149.js#L127-L129) · [Before (L809-L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/149.js#L809-L823)

```diff
-         className: "CustomTexturePackContainer",
-         children: [(0, he.jsxs)("div", {
-           className: "CustomTextureWarning",
-           children: [de("settingsMenu:customTextureWarning"), ".", (0, he.jsx)("br", {}), de("settingsMenu:viewDocumentation"), ":", " ", (0, he.jsx)("a", {
-             href: "https://github.com/Bloxdy/texturePacks",
-             target: "_blank",
-             rel: "noreferrer",
-             children: "github.com/Bloxdy/texturePacks"
-           })]
-         }), Se && (0, he.jsxs)("div", {
-           className: "CustomTextureError",
-           children: [de("general:error"), ": ", Se]
-         }), je && (0, he.jsx)("div", {
-           className: "CustomTextureError",
-           children: je
+         className: "CreateCustomLobby FirstWorldSetup",
+         children: [(0, AE.jsx)(cE.b, {
+           children: TE("homePage:myWorld")
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L825-L834` → after: `L131-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L131-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/149.js#L131-L142) · [Before (L825-L834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/149.js#L825-L834)

```diff
-           ...ke({
-             className: ye()("CustomTextureFolderUpload", {
-               ActiveDrag: Je,
-               Disabled: ue
-             })
-           }),
-           children: [(0, he.jsx)("input", {
-             ...De({
-               webkitdirectory: "true"
-             })
+           className: "FirstWorldSetupLead",
+           children: [(0, AE.jsx)("div", {
+             className: "FirstWorldSetupSummary",
+             children: KE
+           }), (0, AE.jsx)(IE.o, {
+             className: "FirstWorldSetupPlay",
+             padDefaultFocus: !0,
+             loading: jE,
+             onClick: () => {
+               fE("play")
+             },
+             children: TE("general:play")
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L836-L858` → after: `L144-L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L144-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/149.js#L144-L149) · [Before (L836-L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/149.js#L836-L858)

```diff
-             className: "CustomTextureFolderUploadLoading",
-             children: (0, he.jsx)(te.b, {})
-           }), !Ve && !Je && Pe && (0, he.jsxs)(he.Fragment, {
-             children: [(0, he.jsx)("div", {
-               className: "CustomTextureFolderUploadIcon Active",
-               children: (0, he.jsx)(xe.b, {
-                 name: "folder-image"
-               })
-             }), (0, he.jsx)("div", {
-               className: "CustomTextureFolderUploadInstructions Active",
-               children: Pe
-             })]
-           }), !Ve && (Je || !Pe) && (0, he.jsxs)(he.Fragment, {
-             children: [(0, he.jsx)("div", {
-               className: "CustomTextureFolderUploadIcon",
-               children: (0, he.jsx)(xe.b, {
- ... (7 more removed lines; see GitHub link above)
+             className: "CreateCustomLobbyError AnimFadeInScaleUp",
+             children: QE
+           }), (0, AE.jsxs)("button", {
+             type: "button",
+             className: "FirstWorldSetupCustomise",
+             "aria-expanded": HE,
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L860-L863` → after: `L151-L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L151-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/149.js#L151-L156) · [Before (L860-L863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/149.js#L860-L863)

```diff
-             openFolderPicker: ve,
-             onFiles: ee => {
-               We(ee)
-             }
+             onClick: () => {
+               HE || (0, eE.m)(), hE(!HE)
+             },
+             children: [TE("general:customize"), (0, AE.jsx)(qE.d, {
+               name: HE ? "caret-up" : "caret-down"
+             })]
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L869` → after: `L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/149.js#L201) · [Before (L869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/149.js#L869)

```diff
-   8117: (ee, Pe, Ne) => {
+   8009: (EE, mE, XE) => {
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L871-L872` → after: `L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/149.js#L203) · [Before (L871-L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/149.js#L871-L872)

```diff
-       c: () => Qe,
-       e: () => se
+       b: () => CE
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L874-L883` → after: `L205-L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L205-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/149.js#L205-L211) · [Before (L874-L883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/149.js#L874-L883)

```diff
-     var Me = Ne(64),
-       qe = Ne(1974),
-       ye = Ne(1535),
-       Ye = Ne(99),
-       te = Ne(6143),
-       le = Ne(1411);
- 
-     function se() {
-       return !(0, Ye.isMobile)()
-     }
+     var uE = XE(1392),
+       OE = XE.n(uE),
+       pE = XE(7094),
+       lE = XE(1530),
+       UE = XE(1607),
+       DE = XE(1412);
+     const qE = [...pE.g, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L893-L909` → after: `L219-L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L219-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/149.js#L219-L234) · [Before (L893-L909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/149.js#L893-L909)

```diff
-       } = (0, ye.D)(), xe = (0, Me.useRef)(null);
-       return (0, le.jsxs)("div", {
-         className: "PackPickButtons",
-         "data-pad-mouse-only": !0,
-         children: [(0, le.jsx)("input", {
-           ref: xe,
-           type: "file",
-           accept: ".zip,application/zip",
-           hidden: !0,
-           onChange: function(ee) {
-             const Pe = Array.from(ee.target.files);
-             ee.target.value = "", Ye(Pe)
-           }
-         }), se() && (0, le.jsx)(qe.e, {
-           disabled: Pe,
-           onClick: Ne,
- ... (1 more removed lines; see GitHub link above)
+       } = (0, lE.F)(), OE = (EE.advancedMode ? qE.map((mE => [mE, EE.callbacks[mE]])) : pE.g.map((mE => [mE, EE.callbacks[mE]]))).map((EE => {
+         let [XE, uE] = EE;
+         return (0, DE.jsx)(IE, {
+           plugin: XE,
+           callbacks: uE,
+           disabled: mE
+         }, XE)
+       }));
+       return XE ? (0, DE.jsx)("div", {
+         className: "PluginsGrid",
+         children: OE
+       }) : (0, DE.jsxs)("div", {
+         className: "BloxdForm",
+         children: [(0, DE.jsx)("div", {
+           className: "SectionTitle",
+           children: uE("worldBuilder:pluginsSection")
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L911-L915` → after: `L236-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L236-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/149.js#L236-L238) · [Before (L911-L915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/149.js#L911-L915)

```diff
-           disabled: Pe,
-           onClick: () => {
-             (0, te.g)(xe.current)
-           },
-           children: Qe("general:chooseZip")
+           level: 2,
+           className: "PluginsGrid SectionBody",
+           children: OE
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L992-L995` → after: `L245-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L245-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/149.js#L245-L250) · [Before (L992-L995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/149.js#L992-L995)

```diff
-         id: Pe,
-         isSelected: Ne,
-         setSelected: Ye,
-         disabled: Qe = !1
+         plugin: mE,
+         callbacks: {
+           isEnabled: XE,
+           kR: uE
+         },
+         disabled: pE
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L997-L1006` → after: `L252-L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L252-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/149.js#L252-L260) · [Before (L997-L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/149.js#L997-L1006)

```diff
-       const [xe, Re] = (0, ye.useState)(!0), [Le, he] = (0, ye.useState)(""), [ue, He] = (0, ye.useState)(""), [Xe, de] = (0, ye.useState)(""), Ve = (0, ye.useRef)({});
-       return (0, ye.useEffect)((() => {
-         (0, Me.k)(Pe).then((ee => {
-           var Pe;
-           ee && (Ve.current = ee, Re(!1), he(Ve.current.metaData.name), He(Ve.current.metaData.author), de(null !== (Pe = Ve.current.metaData.previewImage) && void 0 !== Pe ? Pe : ""))
-         })).catch((ee => {
-           console.warn(`Failed to fetch texture pack ${Pe}`, ee)
-         }))
-       }), [Pe]), (0, me.jsxs)(le.e, {
-         level: 3,
+       const {
+         t: qE
+       } = (0, lE.F)(), CE = XE();
+       return (0, DE.jsxs)(UE.e, {
+         level: 2,
+         className: OE()("PluginCard", {
+           PluginCardEnabled: CE,
+           PluginCardDisabledForm: pE
+         }),
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L1015` → after: `L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/149.js#L264) · [Before (L1015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/149.js#L1015)

```diff
-           xe || Qe || Ye(Ve.current)
+           pE || uE(!CE)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L1018-L1030` → after: `L267-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L267-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/149.js#L267-L283) · [Before (L1018-L1030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/149.js#L1018-L1030)

```diff
-           className: "TexturePackBg",
-           style: {
-             backgroundImage: Xe ? `url(${Xe})` : void 0
-           }
-         }), xe && (0, me.jsx)("div", {
-           className: "TexturePackName",
-           children: (0, me.jsx)(se.b, {})
-         }), !xe && Le && (0, me.jsx)("div", {
-           className: "TexturePackName",
-           children: Le
-         }), !xe && ue && (0, me.jsx)("div", {
-           className: "TexturePackAuthor",
-           children: ue
+           className: "PluginCardIcon",
+           children: (0, DE.jsx)("img", {
+             src: `/textures/games/classic/customGames/${mE}.png`,
+             alt: mE
+           })
+         }), (0, DE.jsxs)("div", {
+           className: "PluginCardBody",
+           children: [(0, DE.jsx)("div", {
+             className: "PluginCardTitle",
+             children: qE(cE[mE])
+           }), (0, DE.jsx)("div", {
+             className: "PluginCardDescription",
+             children: qE(LE[mE])
+           })]
+         }), (0, DE.jsx)("span", {
+           className: "PluginCardToggleLabel",
+ ... (1 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L1034-L1086` → after: `L287-L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L287-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/149.js#L287-L303) · [Before (L1034-L1086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/149.js#L1034-L1086)

```diff
-   },
-   8114: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       b: () => te,
-       f: () => Ye,
-       i: () => ye
-     });
-     var Me = Ne(5808);
-     const qe = [ee => ee.strict ? "strict" : "nonStrict", ee => ee.program];
- 
-     function ye(ee, Pe) {
-       let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-       const Me = {};
-       for (const qe in Ne) Me[qe] = `\0${qe}\0`;
-       return ee(Pe, Me).replace(/\0(\w+)\0/g, ((ee, Pe) => Ne[Pe]))
-     }
- ... (37 more removed lines; see GitHub link above)
+     const cE = {
+         fallDamage: "classic:enableFallDamage",
+         tpRequests: "classic:enableTpRequests",
+         spawnProtection: "classic:enableSpawnProtection",
+         spawnReset: "classic:enableSpawnReset",
+         smpMarketplace: "classic:enableSmpMarketplace",
+         survivalGuns: "classic:enableSurvivalGuns",
+         dayNight: "classic:enableDayNight"
+       },
+       LE = {
+         fallDamage: "classic:enableFallDamageDescription",
+         tpRequests: "classic:enableTpRequestsDescription",
+         spawnProtection: "classic:enableSpawnProtectionDescription",
+         spawnReset: "classic:enableSpawnResetDescription",
+         smpMarketplace: "classic:enableSmpMarketplaceDescription",
+         survivalGuns: "classic:enableSurvivalGunsDescription",
+ ... (1 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L1091` → after: `L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/149.js#L306) · [Before (L1091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/149.js#L1091)

```diff
-   38359: (ee, Pe, Ne) => {
+   38315: (EE, mE, XE) => {
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L1093-L1094` → after: `L308-L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L308-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/149.js#L308-L309) · [Before (L1093-L1094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/149.js#L1093-L1094)

```diff
-       b: () => Qe,
-       f: () => xe
+       c: () => CE,
+       e: () => IE
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L1096-L1097` → after: `L311-L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L311-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/149.js#L311-L312) · [Before (L1096-L1097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/149.js#L1096-L1097)

```diff
-     var Me = Ne(1623),
-       qe = (Ne(64), Ne(1373)),
+     var uE = XE(1607),
+       OE = (XE(86), XE(1392)),
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L1099-L1102` → after: `L314-L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L314-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/149.js#L314-L317) · [Before (L1099-L1102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/149.js#L1099-L1102)

```diff
-       Ye = Ne(7145),
-       te = Ne(449),
-       le = Ne(1535),
-       se = Ne(1411);
+       lE = XE(7094),
+       UE = XE(452),
+       DE = XE(1530),
+       qE = XE(1412);
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L1113` → after: `L328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/149.js#L328) · [Before (L1113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/149.js#L1113)

```diff
-       } = (0, le.D)();
+       } = (0, DE.F)();
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L1124` → after: `L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/149.js#L339) · [Before (L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/149.js#L1124)

```diff
-           children: Ye.z.map((ee => qe || (0, Ye.t)(ee) ? (0, se.jsx)("button", {
+           children: lE.A.map((EE => OE || (0, lE.r)(EE) ? (0, qE.jsx)("button", {
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L1134` → after: `L349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/149.js#L349) · [Before (L1134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/149.js#L1134)

```diff
-               "--background-image": `url(${te.v[ee]})`
+               "--background-image": `url(${UE.B[EE]})`
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L1136` → after: `L351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/149.js#L351) · [Before (L1136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/149.js#L1136)

```diff
-             children: te.s[ee]
+             children: UE.y[EE]
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L1153` → after: `L368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/149.js#L368) · [Before (L1153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/149.js#L1153)

```diff
-       } = (0, le.D)();
+       } = (0, DE.F)();
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L1174` → after: `L389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/149.js#L389) · [Before (L1174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/149.js#L1174)

```diff
-               "--background-image": `url(${te.j[ee]})`
+               "--background-image": `url(${UE.m[EE]})`
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L1176` → after: `L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/149.js#L391) · [Before (L1176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/149.js#L1176)

```diff
-             children: te.h[ee]
+             children: UE.k[EE]
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L1182-L1237` → after: `L397-L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L397-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/149.js#L397-L398) · [Before (L1182-L1237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/149.js#L1182-L1237)

```diff
-   8125: (ee, Pe, Ne) => {
-     function Me(ee, Pe) {
-       return Ye(ee, Pe)
-     }
- 
-     function qe(ee, Pe) {
-       return Ye(ye(ee), ye(Pe))
-     }
- 
-     function ye(ee) {
-       var Pe, Ne, Me, qe, ye;
-       return {
-         textureOverrides: null !== (Pe = ee.textureOverrides) && void 0 !== Pe ? Pe : {},
-         modelOverrides: null !== (Ne = ee.modelOverrides) && void 0 !== Ne ? Ne : {},
-         skyBoxes: null !== (Me = ee.skyBoxes) && void 0 !== Me ? Me : {},
-         customCss: null !== (qe = ee.customCss) && void 0 !== qe ? qe : {
- ... (40 more removed lines; see GitHub link above)
+   8005: () => {},
+   38304: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/150.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/150.js` (45 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L4-L19` → after: `L4-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L4-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/150.js#L4-L14) · [Before (L4-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/150.js#L4-L19)

```diff
-   8075: (ee, Pe, Ne) => {
-     var Me = Ne(8081);
- 
-     function qe() {}
- 
-     function ye() {}
-     ye.resetWarningCache = qe, ee.exports = function() {
-       function ee(ee, Pe, Ne, qe, ye, Ye) {
-         if (Ye !== Me) {
-           var te = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
-           throw te.name = "Invariant Violation", te
-         }
-       }
- 
-       function Pe() {
-         return ee
+   8065: (EE, mE) => {
+     mE.b = function(EE, mE) {
+       if (EE && mE) {
+         var XE = Array.isArray(mE) ? mE : mE.split(","),
+           uE = EE.name || "",
+           OE = (EE.type || "").toLowerCase(),
+           pE = OE.replace(/\/.*$/, "");
+         return XE.some((function(EE) {
+           var mE = EE.trim().toLowerCase();
+           return "." === mE.charAt(0) ? uE.toLowerCase().endsWith(mE) : mE.endsWith("/*") ? pE === mE.replace(/\/.*$/, "") : OE === mE
+         }))
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L21-L45` → after: `L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/150.js#L16) · [Before (L21-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/150.js#L21-L45)

```diff
-       ee.isRequired = ee;
-       var Ne = {
-         array: ee,
-         bigint: ee,
-         bool: ee,
-         func: ee,
-         number: ee,
-         object: ee,
-         string: ee,
-         symbol: ee,
-         any: ee,
-         arrayOf: Pe,
-         element: ee,
-         elementType: ee,
-         instanceOf: Pe,
-         node: ee,
- ... (9 more removed lines; see GitHub link above)
+       return !0
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L48-L54` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/150.js#L19) · [Before (L48-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/150.js#L48-L54)

```diff
-   8068: (ee, Pe, Ne) => {
-     ee.exports = Ne(8075)()
-   },
-   8081: ee => {
-     ee.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
-   },
-   38352: (ee, Pe, Ne) => {
+   8038: (EE, mE, XE) => {
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L59-L67` → after: `L23-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L23-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/150.js#L23-L25) · [Before (L59-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/150.js#L59-L67)

```diff
-     var Me = Ne(64),
-       qe = Ne(1834),
-       ye = Ne(1535),
-       Ye = Ne(1982),
-       te = Ne(6541),
-       le = Ne(8002),
-       se = Ne(1623),
-       Qe = Ne(1658),
-       xe = Ne(1411);
+     var uE = XE(86),
+       OE = XE(8044),
+       pE = XE.n(OE);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L69-L92` → after: `L27-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L27-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/150.js#L27-L32) · [Before (L69-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/150.js#L69-L92)

```diff
-     function Re(ee) {
-       let {
-         loading: Pe,
-         schematics: Ne,
-         onSchematicPicked: Me,
-         selectedSchematicIdList: qe = [],
-         disableAutoExport: le
-       } = ee;
-       const {
-         t: se
-       } = (0, ye.D)();
-       return (0, xe.jsxs)("div", {
-         className: "SchematicList",
-         children: [Pe && (0, xe.jsx)(Ye.b, {}), !Pe && 0 === Ne.length && (0, xe.jsx)("div", {
-           className: "NoSchematicsText",
-           children: se("worldBuilder:noSavedSchematic")
- ... (8 more removed lines; see GitHub link above)
+     function lE(EE, mE, XE, uE) {
+       return new(XE || (XE = Promise))((function(OE, pE) {
+         function lE(EE) {
+           try {
+             DE(uE.next(EE))
+           } catch (mE) {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L94-L104` → after: `L34-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/150.js#L34-L35) · [Before (L94-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/150.js#L94-L104)

```diff
-           },
-           isSelected: qe.includes(ee.schematicId),
-           hideCcu: !0,
-           hideFavourites: !0,
-           showPublishedChip: !0,
-           hideUnpublishedChip: !0,
-           disabled: ee.isAutoExported && le,
-           disabledReason: "worldBuilder:autoExportDisabled"
-         }, ee.schematicId)))]
-       })
-     }
+           }
+         }
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L106-L143` → after: `L37-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L37-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/150.js#L37-L40) · [Before (L106-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/150.js#L106-L143)

```diff
-     function Le(ee) {
-       let {
-         ownedSchematics: Pe,
-         currentWorldSchematicId: Ne,
-         onClose: qe
-       } = ee;
-       const {
-         t: Ye
-       } = (0, ye.D)(), [te, Le] = (0, Me.useState)(null);
-       return (0, xe.jsxs)("div", {
-         className: "SchematicListWindow",
-         children: [null === te && (0, xe.jsxs)(xe.Fragment, {
-           children: [(0, xe.jsx)(Qe.b, {
-             role: "heading",
-             "aria-level": 1,
-             children: Ye("worldBuilder:schematicList")
- ... (22 more removed lines; see GitHub link above)
+         function UE(EE) {
+           try {
+             DE(uE.throw(EE))
+           } catch (mE) {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L149-L151` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/150.js#L43) · [Before (L149-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/150.js#L149-L151)

```diff
-         })]
-       })
-     }
+         }
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L153-L168` → after: `L45-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L45-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/150.js#L45-L52) · [Before (L153-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/150.js#L153-L168)

```diff
-     function me(ee) {
-       let {
-         ownedSchematics: Pe,
-         currentWorldSchematicId: Ne,
-         onClose: Me
-       } = ee;
-       qe.NotificationProvider.showCustomPopup({
-         body: ee => (0, xe.jsx)(Le, {
-           ownedSchematics: Pe,
-           currentWorldSchematicId: Ne,
-           onClose: ee
-         }),
-         middleScreenPopupClassName: "SchematicPopup",
-         onClose: Me,
-         unlockPointerKey: "schematicListPopup"
-       })
+         function DE(EE) {
+           var mE;
+           EE.done ? OE(EE.value) : (mE = EE.value, mE instanceof XE ? mE : new XE((function(EE) {
+             EE(mE)
+           }))).then(lE, UE)
+         }
+         DE((uE = uE.apply(EE, mE || [])).next())
+       }))
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L185-L211` → after: `L55-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L55-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/150.js#L55-L128) · [Before (L185-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/150.js#L185-L211)

```diff
-     function Re(ee) {
-       let {
-         game: Pe
-       } = ee;
-       const Ne = (0, le.is99NightsCrazyGamesBundle)() ? "large" : "small",
-         Me = (0, se.g)(Pe, Ne),
-         Re = (0, te.f)(Me),
-         Le = void 0 !== Re.blurhash;
-       return (0, xe.jsxs)("div", {
-         className: "SchematicImageContainer",
-         children: [Re.isLoading && !Le && (0, xe.jsx)(Ye.b, {
-           loaderType: "Secondary"
-         }), !Re.failed && (null !== Re.src || Le) && (0, xe.jsx)("div", {
-           className: qe()("SchematicImage", Qe.e, {
-             SchematicImageFadeIn: Re.fadeIn && !Le
-           }),
- ... (11 more removed lines; see GitHub link above)
+     function UE(EE, mE) {
+       var XE, uE, OE, pE, lE = {
+         label: 0,
+         sent: function() {
+           if (1 & OE[0]) throw OE[1];
+           return OE[1]
+         },
+         trys: [],
+         ops: []
+       };
+       return pE = {
+         next: UE(0),
+         throw: UE(1),
+         return: UE(2)
+       }, "function" === typeof Symbol && (pE[Symbol.iterator] = function() {
+         return this
+ ... (58 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L213-L230` → after: `L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/150.js#L130) · [Before (L213-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/150.js#L213-L230)

```diff
-   },
-   8110: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       d: () => ue
-     });
-     var Me = Ne(64),
-       qe = Ne(1373),
-       ye = Ne.n(qe),
-       Ye = Ne(8062),
-       te = Ne(1982),
-       le = Ne(1535),
-       se = Ne(6199),
-       Qe = Ne(6324),
-       xe = Ne(1874),
-       Re = Ne(6202),
-       Le = Ne(8114),
- ... (2 more removed lines; see GitHub link above)
+     Object.create;
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L232-L244` → after: `L132-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L132-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/150.js#L132-L144) · [Before (L232-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/150.js#L232-L244)

```diff
-     function ue(ee) {
-       let {
-         folderName: Pe,
-         onTexturePackUpdated: qe,
-         disabled: ue = !1,
-         maxFileSizeMb: He,
-         packOwner: Xe
-       } = ee;
-       const {
-         t: de
-       } = (0, le.D)(), [Ve, Fe] = (0, Me.useState)(!1), [Se, Ze] = (0, Me.useState)(null), [je, Ke] = (0, Me.useState)(null), ze = (0, Me.useRef)(null);
-       async function We(ee) {
-         Fe(!0);
+     function DE(EE, mE) {
+       var XE = "function" === typeof Symbol && EE[Symbol.iterator];
+       if (!XE) return EE;
+       var uE, OE, pE = XE.call(EE),
+         lE = [];
+       try {
+         for (;
+           (void 0 === mE || mE-- > 0) && !(uE = pE.next()).done;) lE.push(uE.value)
+       } catch (UE) {
+         OE = {
+           error: UE
+         }
+       } finally {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L246-L276` → after: `L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/150.js#L146) · [Before (L246-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/150.js#L246-L276)

```diff
-           const Pe = await (0, se.l)(ee);
-           if ("customGame" === Xe && (0, Qe.j)(Pe)) return void Ze(de(Qe.d));
-           if (void 0 !== He) {
-             const ee = JSON.stringify(Pe).length / 1048576;
-             if (ee > He) return void Ze(de("customTexturePack:packTooBig", {
-               size: ee.toFixed(1),
-               max: He
-             }))
-           }
-           Ze(null), Ke(null), qe(Pe), ze.current = Pe,
-             function(ee, Pe) {
-               const Me = ee.modelOverrides;
-               Me && Ne.e(309).then((() => Ne(39166))).then((Ne => {
-                 let {
-                   packDisplayName: qe,
-                   refusedPackModels: ye,
- ... (15 more removed lines; see GitHub link above)
+           uE && !uE.done && (XE = pE.return) && XE.call(pE)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L278` → after: `L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/150.js#L148) · [Before (L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/150.js#L278)

```diff
-           Fe(!1)
+           if (OE) throw OE.error
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L281-L351` → after: `L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/150.js#L151) · [Before (L281-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/150.js#L281-L351)

```diff
-       const {
-         getRootProps: ke,
-         getInputProps: De,
-         isDragActive: Je,
-         open: ve
-       } = (0, Ye.e)({
-         onDrop: We,
-         noClick: !0,
-         noKeyboard: !0,
-         useFsAccessApi: !1,
-         disabled: ue
-       });
-       return (0, he.jsxs)("div", {
-         className: "CustomTexturePackContainer",
-         children: [(0, he.jsxs)("div", {
-           className: "CustomTextureWarning",
- ... (55 more removed lines; see GitHub link above)
+       return lE
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L366-L367` → after: `L154-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L154-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/150.js#L154-L157) · [Before (L366-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/150.js#L366-L367)

```diff
-     function se() {
-       return !(0, Ye.isMobile)()
+     function qE(EE, mE, XE) {
+       if (XE || 2 === arguments.length)
+         for (var uE, OE = 0, pE = mE.length; OE < pE; OE++) !uE && OE in mE || (uE || (uE = Array.prototype.slice.call(mE, 0, OE)), uE[OE] = mE[OE]);
+       return EE.concat(uE || Array.prototype.slice.call(mE))
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L371-L402` → after: `L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/150.js#L273) · [Before (L371-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/150.js#L371-L402)

```diff
-       let {
-         disabled: Pe,
-         openFolderPicker: Ne,
-         onFiles: Ye
-       } = ee;
-       const {
-         t: Qe
-       } = (0, ye.D)(), xe = (0, Me.useRef)(null);
-       return (0, le.jsxs)("div", {
-         className: "PackPickButtons",
-         "data-pad-mouse-only": !0,
-         children: [(0, le.jsx)("input", {
-           ref: xe,
-           type: "file",
-           accept: ".zip,application/zip",
-           hidden: !0,
- ... (16 more removed lines; see GitHub link above)
+       return "object" === typeof EE && null !== EE
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L423-L425` → after: `L276-L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L276-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/150.js#L276-L280) · [Before (L423-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/150.js#L423-L425)

```diff
-     function he() {
-       var ee;
-       const [, Pe] = (0, ye.useReducer)((ee => ee + 1), 0);
+     function ME(EE) {
+       return oE(EE.target.files).map((function(EE) {
+         return IE(EE)
+       }))
+     }
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L427-L447` → after: `L282-L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L282-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/150.js#L282-L293) · [Before (L427-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/150.js#L427-L447)

```diff
-       function Ne(ee) {
-         Qe.d.setFromJson(ee, "player");
-         const Ne = Qe.d.saveTexturePack(),
-           Me = Qe.d.toJson();
-         Ne.then((ee => {
-           ee && (0, Le.e)(Me)
-         })), Pe()
-       }
-       async function Ye(ee) {
-         if (Qe.d.getId() !== ee.metaData.id) {
-           if (Qe.d.getId() === qe.p.CUSTOM && Qe.d.getFromFolderName()) {
-             const ee = xe.NotificationProvider.showPromptPopup({
-               title: "settingsMenu:loseChangesTitle",
-               subtitle: "settingsMenu:loseChangesSubtitle",
-               confirmText: "general:continue",
-               tone: "destructive",
- ... (5 more removed lines; see GitHub link above)
+     function eE(EE) {
+       return lE(this, void 0, void 0, (function() {
+         return UE(this, (function(mE) {
+           switch (mE.label) {
+             case 0:
+               return [4, Promise.all(EE.map((function(EE) {
+                 return EE.getFile()
+               })))];
+             case 1:
+               return [2, mE.sent().map((function(EE) {
+                 return IE(EE)
+               }))]
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L449-L450` → after: `L295-L329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L295-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/150.js#L295-L329) · [Before (L449-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/150.js#L449-L450)

```diff
-           Ne(ee)
-         }
+         }))
+       }))
+     }
+ 
+     function AE(EE, mE) {
+       return lE(this, void 0, void 0, (function() {
+         var XE;
+         return UE(this, (function(uE) {
+           switch (uE.label) {
+             case 0:
+               return EE.items ? (XE = oE(EE.items).filter((function(EE) {
+                 return "file" === EE.kind
+               })), "drop" !== mE ? [2, XE] : [4, Promise.all(XE.map(JE))]) : [3, 2];
+             case 1:
+               return [2, PE(TE(uE.sent()))];
+             case 2:
+ ... (19 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L452-L472` → after: `L331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/150.js#L331) · [Before (L452-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/150.js#L452-L472)

```diff
-       const te = Me.c,
-         le = [te, ...Object.values(qe.p).filter((ee => ee !== te))];
-       return (0, me.jsx)(me.Fragment, {
-         children: (0, me.jsxs)("div", {
-           className: "TexturePackCategory SettingsMenuRightInner",
-           children: [(0, me.jsx)("div", {
-             className: "TexturePackList",
-             children: le.map((ee => (0, me.jsx)(ue, {
-               id: ee,
-               isSelected: ee === Qe.d.getId(),
-               setSelected: Ye
-             }, ee)))
-           }), Qe.d.getId() === qe.p.CUSTOM && (0, me.jsx)(Re.d, {
-             folderName: null !== (ee = Qe.d.getFromFolderName()) && void 0 !== ee ? ee : null,
-             onTexturePackUpdated: function(ee) {
-               Ne(ee)
- ... (5 more removed lines; see GitHub link above)
+       return mE
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L476-L517` → after: `L335-L337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L335-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/150.js#L335-L337) · [Before (L476-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/150.js#L476-L517)

```diff
-       let {
-         id: Pe,
-         isSelected: Ne,
-         setSelected: Ye,
-         disabled: Qe = !1
-       } = ee;
-       const [xe, Re] = (0, ye.useState)(!0), [Le, he] = (0, ye.useState)(""), [ue, He] = (0, ye.useState)(""), [Xe, de] = (0, ye.useState)(""), Ve = (0, ye.useRef)({});
-       return (0, ye.useEffect)((() => {
-         (0, Me.k)(Pe).then((ee => {
-           var Pe;
-           ee && (Ve.current = ee, Re(!1), he(Ve.current.metaData.name), He(Ve.current.metaData.author), de(null !== (Pe = Ve.current.metaData.previewImage) && void 0 !== Pe ? Pe : ""))
-         })).catch((ee => {
-           console.warn(`Failed to fetch texture pack ${Pe}`, ee)
-         }))
-       }), [Pe]), (0, me.jsxs)(le.e, {
-         level: 3,
- ... (26 more removed lines; see GitHub link above)
+       if ("function" !== typeof EE.webkitGetAsEntry) return yE(EE);
+       var mE = EE.webkitGetAsEntry();
+       return mE && mE.isDirectory ? HE(mE) : yE(EE)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L529-L533` → after: `L340-L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L340-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/150.js#L340-L350) · [Before (L529-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/150.js#L529-L533)

```diff
-     function ye(ee, Pe) {
-       let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-       const Me = {};
-       for (const qe in Ne) Me[qe] = `\0${qe}\0`;
-       return ee(Pe, Me).replace(/\0(\w+)\0/g, ((ee, Pe) => Ne[Pe]))
+     function TE(EE) {
+       return EE.reduce((function(EE, mE) {
+         return qE(qE([], DE(EE), !1), DE(Array.isArray(mE) ? TE(mE) : [mE]), !1)
+       }), [])
+     }
+ 
+     function yE(EE) {
+       var mE = EE.getAsFile();
+       if (!mE) return Promise.reject("".concat(EE, " is not a File"));
+       var XE = IE(mE);
+       return Promise.resolve(XE)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L537` → after: `L354-L358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L354-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/150.js#L354-L358) · [Before (L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/150.js#L537)

```diff
-       return null === ee.file ? null : ee.line > 0 ? `${ee.file}:${ee.line}` : ee.file
+       return lE(this, void 0, void 0, (function() {
+         return UE(this, (function(mE) {
+           return [2, EE.isDirectory ? HE(EE) : hE(EE)]
+         }))
+       }))
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L541-L544` → after: `L362-L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L362-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/150.js#L362-L394) · [Before (L541-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/150.js#L541-L544)

```diff
-       const Pe = new Map(ee.map((ee => [le(ee).join("."), ee])));
-       if (0 === Pe.size) return [];
-       const Ne = Qe([...Pe.values()]);
-       return 0 === Ne[0].length ? [] : Ne
+       var mE = EE.createReader();
+       return new Promise((function(EE, XE) {
+         var uE = [];
+         ! function OE() {
+           var pE = this;
+           mE.readEntries((function(mE) {
+             return lE(pE, void 0, void 0, (function() {
+               var pE, lE, DE;
+               return UE(this, (function(UE) {
+                 switch (UE.label) {
+                   case 0:
+                     if (mE.length) return [3, 5];
+                     UE.label = 1;
+                   case 1:
+                     return UE.trys.push([1, 3, , 4]), [4, Promise.all(uE)];
+                   case 2:
+ ... (17 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L548` → after: `L398-L409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L398-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/150.js#L398-L409) · [Before (L548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/150.js#L548)

```diff
-       return qe.map((Pe => Pe(ee)))
+       return lE(this, void 0, void 0, (function() {
+         return UE(this, (function(mE) {
+           return [2, new Promise((function(mE, XE) {
+             EE.file((function(XE) {
+               var uE = IE(XE, EE.fullPath);
+               mE(uE)
+             }), (function(EE) {
+               XE(EE)
+             }))
+           }))]
+         }))
+       }))
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L550` → after: `L411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/150.js#L411) · [Before (L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/150.js#L550)

```diff
-     const se = qe.map((ee => new Set(Me.g.map(ee)).size));
+     var jE = XE(8065);
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L553-L561` → after: `L414-L429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L414-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/150.js#L414-L429) · [Before (L553-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/150.js#L553-L561)

```diff
-       const Pe = qe.map((Pe => new Set(ee.map(Pe)))),
-         Ne = Pe.reduce(((ee, Pe) => ee * Pe.size), 1),
-         Me = Pe.every(((ee, Pe) => 1 === ee.size || ee.size === se[Pe]));
-       if (Ne === ee.length && Me) return [qe.filter(((ee, Ne) => 1 === Pe[Ne].size)).map((Pe => Pe(ee[0])))];
-       let ye = null;
-       for (let Ye = 0; Ye < qe.length; Ye++) {
-         if (1 === Pe[Ye].size) continue;
-         const Ne = xe(ee, qe[Ye]).flatMap(Qe);
-         (null === ye || Ne.length < ye.length) && (ye = Ne)
+       return function(EE) {
+         if (Array.isArray(EE)) return BE(EE)
+       }(EE) || function(EE) {
+         if ("undefined" !== typeof Symbol && null != EE[Symbol.iterator] || null != EE["@@iterator"]) return Array.from(EE)
+       }(EE) || RE(EE) || function() {
+         throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
+       }()
+     }
+ 
+     function QE(EE, mE) {
+       var XE = Object.keys(EE);
+       if (Object.getOwnPropertySymbols) {
+         var uE = Object.getOwnPropertySymbols(EE);
+         mE && (uE = uE.filter((function(mE) {
+           return Object.getOwnPropertyDescriptor(EE, mE).enumerable
+         }))), XE.push.apply(XE, uE)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L567-L571` → after: `L456-L485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L456-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/150.js#L456-L485) · [Before (L567-L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/150.js#L567-L571)

```diff
-       const Ne = new Map;
-       for (const qe of ee) {
-         var Me;
-         const ee = Pe(qe);
-         Ne.set(ee, [...null !== (Me = Ne.get(ee)) && void 0 !== Me ? Me : [], qe])
+       return function(EE) {
+         if (Array.isArray(EE)) return EE
+       }(EE) || function(EE, mE) {
+         var XE = null == EE ? null : "undefined" !== typeof Symbol && EE[Symbol.iterator] || EE["@@iterator"];
+         if (null == XE) return;
+         var uE, OE, pE = [],
+           lE = !0,
+           UE = !1;
+         try {
+           for (XE = XE.call(EE); !(lE = (uE = XE.next()).done) && (pE.push(uE.value), !mE || pE.length !== mE); lE = !0);
+         } catch (DE) {
+           UE = !0, OE = DE
+         } finally {
+           try {
+             lE || null == XE.return || XE.return()
+           } finally {
+ ... (14 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L575-L596` → after: `L488-L537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L488-L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/150.js#L488-L537) · [Before (L575-L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/150.js#L575-L596)

```diff
-   },
-   55427: (ee, Pe, Ne) => {
-     Ne.r(Pe), Ne.d(Pe, {
-       runClientGameMessage: () => Te
-     });
-     var Me = Ne(3443),
-       qe = Ne(767),
-       ye = Ne(3472),
-       Ye = Ne(1818),
-       te = Ne(38352),
-       le = Ne(8062),
-       se = Ne(1373),
-       Qe = Ne.n(se),
-       xe = Ne(64),
-       Re = Ne(1834),
-       Le = Ne(1974),
- ... (6 more removed lines; see GitHub link above)
+ 
+     function BE(EE, mE) {
+       (null == mE || mE > EE.length) && (mE = EE.length);
+       for (var XE = 0, uE = new Array(mE); XE < mE; XE++) uE[XE] = EE[XE];
+       return uE
+     }
+     var fE = "file-invalid-type",
+       KE = "file-too-large",
+       gE = "file-too-small",
+       WE = "too-many-files",
+       xE = function(EE) {
+         EE = Array.isArray(EE) && 1 === EE.length ? EE[0] : EE;
+         var mE = Array.isArray(EE) ? "one of ".concat(EE.join(", ")) : EE;
+         return {
+           code: fE,
+           message: "File type must be ".concat(mE)
+ ... (34 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L599-L659` → after: `L540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/150.js#L540) · [Before (L599-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/150.js#L599-L659)

```diff
-       let {
-         onFilePicked: Pe
-       } = ee;
-       const {
-         t: Ne
-       } = (0, he.D)(), [Me, qe] = (0, xe.useState)(null), {
-         getRootProps: ye,
-         getInputProps: Ye,
-         isDragActive: te
-       } = (0, le.e)({
-         onDrop: ee => {
-           ee.length > 0 && qe(ee[0])
-         },
-         useFsAccessApi: !1
-       }), se = Me && Me.size > 1024 * me.Lc;
-       return (0, de.jsxs)("div", {
- ... (45 more removed lines; see GitHub link above)
+       return void 0 !== EE && null !== EE
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L663-L708` → after: `L544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/150.js#L544) · [Before (L663-L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/150.js#L663-L708)

```diff
-       let {
-         ownedSchematics: Pe,
-         onClose: Ne,
-         onChosenPreset: Me,
-         onChosenFile: qe
-       } = ee;
-       const {
-         t: ye
-       } = (0, he.D)();
-       return (0, de.jsxs)(de.Fragment, {
-         children: [(0, de.jsx)(Xe.b, {
-           role: "heading",
-           "aria-level": 1,
-           children: ye("worldBuilder:loadSchematic")
-         }), (0, de.jsxs)("div", {
-           className: "SchematicPopupBody",
- ... (30 more removed lines; see GitHub link above)
+       return "function" === typeof EE.isPropagationStopped ? EE.isPropagationStopped() : "undefined" !== typeof EE.cancelBubble && EE.cancelBubble
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L716-L780` → after: `L548-L550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L548-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/150.js#L548-L550) · [Before (L716-L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/150.js#L716-L780)

```diff
-       var Pe;
-       let {
-         ownedSchematics: Ne,
-         onClose: Me,
-         onChosenEdit: qe,
-         onChosenNew: ye,
-         onChosenDownload: Ye
-       } = ee;
-       const {
-         t: le
-       } = (0, he.D)(), [se, Qe] = (0, xe.useState)("choose"), [Re, me] = (0, xe.useState)(null), [ue, Ve] = (0, xe.useState)(null);
-       return (0, de.jsxs)(de.Fragment, {
-         children: [(0, de.jsx)(Xe.b, {
-           role: "heading",
-           "aria-level": 1,
-           children: le("worldBuilder:saveSchematic")
- ... (49 more removed lines; see GitHub link above)
+       return EE.dataTransfer ? Array.prototype.some.call(EE.dataTransfer.types, (function(EE) {
+         return "Files" === EE || "application/x-moz-file" === EE
+       })) : !!EE.target && !!EE.target.files
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L784-L864` → after: `L554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/150.js#L554) · [Before (L784-L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/150.js#L784-L864)

```diff
-       let {
-         type: Pe,
-         prepopName: Ne,
-         ownedSchematics: Me,
-         onSubmit: qe,
-         onBack: ye
-       } = ee;
-       const {
-         t: Ye
-       } = (0, he.D)(), [te, le] = (0, xe.useState)(""), [se, Re] = (0, xe.useState)(""), [me, ue] = (0, xe.useState)(null), [He, Xe] = (0, xe.useState)(!0), Ve = ee => {
-         var qe;
-         ee = null !== (qe = ee) && void 0 !== qe ? qe : te;
-         const ye = (0, Ke.lb)(ee, "new" === Pe || "existing" === Pe && ee !== Ne);
-         return ye ? (ue(Ye(ye.translationKey, ye.params)), !1) : "new" === Pe && Me.find((Pe => Pe.name === ee)) ? (ue(Ye("worldBuilder:schematicAlreadyExists")), !1) : (ue(null), !0)
-       };
-       return (0, de.jsxs)("div", {
- ... (65 more removed lines; see GitHub link above)
+       EE.preventDefault()
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L866-L878` → after: `L556-L563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L556-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/150.js#L556-L563) · [Before (L866-L878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/150.js#L866-L878)

```diff
-     var ke = Ne(2006),
-       De = Ne(1590),
-       Je = Ne(1464);
-     async function ve(ee) {
-       var Pe;
-       let Ne;
-       try {
-         const Pe = await Je.userContextManager.getCurrentUserContext();
-         Ne = await ke.c.makeSocialApiRequest("/social/get-custom-game-live-counts", Pe, {
-           schematicId: ee
-         })
-       } catch (ye) {
-         return console.warn("Couldn't count a custom game's players before saving over it", ye), !0
+ 
+     function rE() {
+       for (var EE = arguments.length, mE = new Array(EE), XE = 0; XE < EE; XE++) mE[XE] = arguments[XE];
+       return function(EE) {
+         for (var XE = arguments.length, uE = new Array(XE > 1 ? XE - 1 : 0), OE = 1; OE < XE; OE++) uE[OE - 1] = arguments[OE];
+         return mE.some((function(mE) {
+           return !VE(EE) && mE && mE.apply(void 0, [EE].concat(uE)), VE(EE)
+         }))
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L912-L915` → after: `L568-L586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L568-L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/150.js#L568-L586) · [Before (L912-L915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/150.js#L912-L915)

```diff
-       pe.gameBridge.send("sendChatMessage", {
-         Rt: `//export ${ee}`,
-         channelName: null
-       })
+       return "audio/*" === EE || "video/*" === EE || "image/*" === EE || "text/*" === EE || /\w+\/[-+.\w]+/g.test(EE)
+     }
+ 
+     function dE(EE) {
+       return /^.*\.[\w]+$/.test(EE)
+     }
+     var aE = ["children"],
+       tE = ["open"],
+       Em = ["refKey", "role", "onKeyDown", "onFocus", "onBlur", "onClick", "onDragEnter", "onDragOver", "onDragLeave", "onDrop"],
+       mm = ["refKey", "onChange", "onClick"];
+ 
+     function Xm(EE) {
+       return function(EE) {
+         if (Array.isArray(EE)) return pm(EE)
+       }(EE) || function(EE) {
+         if ("undefined" !== typeof Symbol && null != EE[Symbol.iterator] || null != EE["@@iterator"]) return Array.from(EE)
+ ... (3 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L919-L1053` → after: `L590-L606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L590-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/150.js#L590-L606) · [Before (L919-L1053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/150.js#L919-L1053)

```diff
-       if ("devDownloadJson" !== ee) ! function(ee, Pe) {
-         const Ne = Ae.clientSideServerUrls.getHttpUrlFromWebSocketUrl((0, Ye.e)().websocketUrl);
-         let le = !1;
-         const se = async (ee, Pe) => {
-           if (le) return;
-           le = !0;
-           const {
-             gameNameWithVariation: Me,
-             lobbyName: qe
-           } = (0, Ye.e)(), te = {
-             gameNameWithVariation: Me,
-             lobbyName: qe
-           };
-           return await (0, Je.postJsonWithMetricsCookiesAndJsonResponse)(`${Ne}/schematic/${ee}`, ye.o[ee].toBuffer({
-             ...te,
-             ...Pe
- ... (119 more removed lines; see GitHub link above)
+       return function(EE) {
+         if (Array.isArray(EE)) return EE
+       }(EE) || function(EE, mE) {
+         var XE = null == EE ? null : "undefined" !== typeof Symbol && EE[Symbol.iterator] || EE["@@iterator"];
+         if (null == XE) return;
+         var uE, OE, pE = [],
+           lE = !0,
+           UE = !1;
+         try {
+           for (XE = XE.call(EE); !(lE = (uE = XE.next()).done) && (pE.push(uE.value), !mE || pE.length !== mE); lE = !0);
+         } catch (DE) {
+           UE = !0, OE = DE
+         } finally {
+           try {
+             lE || null == XE.return || XE.return()
+           } finally {
+ ... (1 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L1055-L1085` → after: `L608-L619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L608-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/150.js#L608-L619) · [Before (L1055-L1085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/150.js#L1055-L1085)

```diff
-         });
-         else if ("Plugin|WorldBuilder|ExportWorld" === ee) {
-           var Qe;
-           const ee = null !== (Qe = Pe.schematic) && void 0 !== Qe ? Qe : Pe;
-           (0, Se.m)({
-             schematic: ee,
-             inSourceWorld: ee.schematicId === Pe.currentWorldSchematicId,
-             presetGameCategory: (0, Ue.h)(),
-             onClose: () => {
-               se("cancel", {})
-             }
-           })
-         } else if ("Plugin|WorldBuilder|ConfirmGameUpdate" === ee) {
-           var xe;
-           if (!Array.isArray(Pe) || "string" !== typeof Pe[0] || "string" !== typeof Pe[1]) return;
-           const [ee, Ne] = Pe;
- ... (15 more removed lines; see GitHub link above)
+         }
+         return pE
+       }(EE, mE) || Om(EE, mE) || function() {
+         throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
+       }()
+     }
+ 
+     function Om(EE, mE) {
+       if (EE) {
+         if ("string" === typeof EE) return pm(EE, mE);
+         var XE = Object.prototype.toString.call(EE).slice(8, -1);
+         return "Object" === XE && EE.constructor && (XE = EE.constructor.name), "Map" === XE || "Set" === XE ? Array.from(EE) : "Arguments" === XE || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(XE) ? pm(EE, mE) : void 0
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L1088-L1089` → after: `L622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/150.js#L622) · [Before (L1088-L1089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/150.js#L1088-L1089)

```diff
-   },
-   8125: (ee, Pe, Ne) => {
+ 
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L1091` → after: `L624-L626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L624-L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/150.js#L624-L626) · [Before (L1091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/150.js#L1091)

```diff
-       return Ye(ee, Pe)
+       (null == mE || mE > EE.length) && (mE = EE.length);
+       for (var XE = 0, uE = new Array(mE); XE < mE; XE++) uE[XE] = EE[XE];
+       return uE
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L1095` → after: `L630-L637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L630-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/150.js#L630-L637) · [Before (L1095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/150.js#L1095)

```diff
-       return Ye(ye(ee), ye(Pe))
+       var XE = Object.keys(EE);
+       if (Object.getOwnPropertySymbols) {
+         var uE = Object.getOwnPropertySymbols(EE);
+         mE && (uE = uE.filter((function(mE) {
+           return Object.getOwnPropertyDescriptor(EE, mE).enumerable
+         }))), XE.push.apply(XE, uE)
+       }
+       return XE
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L1099-L1108` → after: `L641-L647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L641-L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/150.js#L641-L647) · [Before (L1099-L1108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/150.js#L1099-L1108)

```diff
-       var Pe, Ne, Me, qe, ye;
-       return {
-         textureOverrides: null !== (Pe = ee.textureOverrides) && void 0 !== Pe ? Pe : {},
-         modelOverrides: null !== (Ne = ee.modelOverrides) && void 0 !== Ne ? Ne : {},
-         skyBoxes: null !== (Me = ee.skyBoxes) && void 0 !== Me ? Me : {},
-         customCss: null !== (qe = ee.customCss) && void 0 !== qe ? qe : {
-           fontFaces: [],
-           classStyles: {}
-         },
-         animations: null !== (ye = ee.animations) && void 0 !== ye ? ye : {}
+       for (var mE = 1; mE < arguments.length; mE++) {
+         var XE = null != arguments[mE] ? arguments[mE] : {};
+         mE % 2 ? lm(Object(XE), !0).forEach((function(mE) {
+           Dm(EE, mE, XE[mE])
+         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(EE, Object.getOwnPropertyDescriptors(XE)) : lm(Object(XE)).forEach((function(mE) {
+           Object.defineProperty(EE, mE, Object.getOwnPropertyDescriptor(XE, mE))
+         }))
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L1112-L1118` → after: `L652-L658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L652-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/150.js#L652-L658) · [Before (L1112-L1118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/150.js#L1112-L1118)

```diff
-     function Ye(ee, Pe) {
-       if (ee === Pe) return !0;
-       if ("object" !== typeof ee || "object" !== typeof Pe || null === ee || null === Pe || Array.isArray(ee) !== Array.isArray(Pe)) return !1;
-       const Ne = ee,
-         Me = Pe,
-         qe = Object.keys(Ne);
-       return qe.length === Object.keys(Me).length && qe.every((ee => Object.prototype.hasOwnProperty.call(Me, ee) && Ye(Ne[ee], Me[ee])))
+     function Dm(EE, mE, XE) {
+       return mE in EE ? Object.defineProperty(EE, mE, {
+         value: XE,
+         enumerable: !0,
+         configurable: !0,
+         writable: !0
+       }) : EE[mE] = XE, EE
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L1134-L1136` → after: `L661-L672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L661-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/150.js#L661-L672) · [Before (L1134-L1136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/150.js#L1134-L1136)

```diff
-     function Ye(ee) {
-       ye = {
-         pack: ee.metaData.id === Me.e ? null : ee
+     function qm(EE, mE) {
+       if (null == EE) return {};
+       var XE, uE, OE = function(EE, mE) {
+         if (null == EE) return {};
+         var XE, uE, OE = {},
+           pE = Object.keys(EE);
+         for (uE = 0; uE < pE.length; uE++) XE = pE[uE], mE.indexOf(XE) >= 0 || (OE[XE] = EE[XE]);
+         return OE
+       }(EE, mE);
+       if (Object.getOwnPropertySymbols) {
+         var pE = Object.getOwnPropertySymbols(EE);
+         for (uE = 0; uE < pE.length; uE++) XE = pE[uE], mE.indexOf(XE) >= 0 || Object.prototype.propertyIsEnumerable.call(EE, XE) && (OE[XE] = EE[XE])
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L1140-L1141` → after: `L753-L1076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L753-L1076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/150.js#L753-L1076) · [Before (L1140-L1141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/150.js#L1140-L1141)

```diff
-     function te(ee) {
-       return !(null === ye || !(0, qe.h)(ye.pack, ee)) && (ye = null, !0)
+     function Lm() {
+       var EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
+         mE = Um(Um({}, Im), EE),
+         XE = mE.accept,
+         OE = mE.disabled,
+         pE = mE.getFilesFromEvent,
+         lE = mE.maxSize,
+         UE = mE.minSize,
+         DE = mE.multiple,
+         qE = mE.maxFiles,
+         CE = mE.onDragEnter,
+         IE = mE.onDragLeave,
+         cE = mE.onDragOver,
+         LE = mE.onDrop,
+         ME = mE.onDropAccepted,
+         eE = mE.onDropRejected,
+ ... (308 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/151.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/151.js` (38 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L4-L36` → after: `L5-L2558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L5-L2558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/151.js#L5-L2558) · [Before (L4-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/151.js#L4-L36)

```diff
-   10031: (ee, Pe, Ne) => {
-     Ne.r(Pe), Ne.d(Pe, {
-       default: () => Ge
-     });
-     var Me = Ne(64),
-       qe = Ne(2742),
-       ye = Ne(10040),
-       Ye = Ne(10047),
-       te = Ne(10053),
-       le = Ne(10058),
-       se = Ne(9998),
-       Qe = Ne(1535),
-       xe = Ne(1874),
-       Re = Ne(1982),
-       Le = Ne(10077),
-       me = Ne(1974),
- ... (17 more removed lines; see GitHub link above)
+   9290: function(EE, mE, XE) {
+     var uE;
+     ! function() {
+       var OE, pE = 1e9,
+         lE = {
+           precision: 20,
+           rounding: 4,
+           toExpNeg: -7,
+           toExpPos: 21,
+           LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
+         },
+         UE = !0,
+         DE = "[DecimalError] ",
+         qE = DE + "Invalid argument: ",
+         CE = DE + "Exponent out of range: ",
+         IE = Math.floor,
+ ... (2538 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L38-L46` → after: `L2560-L2574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R2560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L2560-L2574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/151.js#L2560-L2574) · [Before (L38-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/151.js#L38-L46)

```diff
-         plans: ye,
-         loadingLevels: Ye = je.l,
-         actionLabel: te,
-         busy: le,
-         notice: se,
-         analyticsClick: Qe,
-         quiet: xe = !1,
-         startOnLargest: Re = !1,
-         onChoose: Le
+         areArrayBuffersEqual: mE,
+         areArraysEqual: XE,
+         areDataViewsEqual: uE,
+         areDatesEqual: OE,
+         areErrorsEqual: pE,
+         areFunctionsEqual: lE,
+         areMapsEqual: UE,
+         areNumbersEqual: DE,
+         areObjectsEqual: qE,
+         arePrimitiveWrappersEqual: CE,
+         areRegExpsEqual: IE,
+         areSetsEqual: cE,
+         areTypedArraysEqual: LE,
+         areUrlsEqual: ME,
+         unknownTagComparators: eE
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L48-L72` → after: `L2576-L13386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R2576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L2576-L13386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/151.js#L2576-L13386) · [Before (L48-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/151.js#L48-L72)

```diff
-       const he = xe ? me.e : me.m,
-         [ue, He] = (0, Me.useState)(null),
-         Xe = null !== (Pe = null !== (Ne = null === ye || void 0 === ye ? void 0 : ye.find((ee => ee.cores === ue))) && void 0 !== Ne ? Ne : Re ? null === ye || void 0 === ye ? void 0 : ye.at(-1) : null === ye || void 0 === ye ? void 0 : ye[0]) && void 0 !== Pe ? Pe : null,
-         de = null === Xe ? "\u2026" : (0, Ke.g)(Xe.pkg),
-         Ve = null !== (qe = null === ye || void 0 === ye ? void 0 : ye.map((ee => ({
-           cores: ee.cores,
-           price: (0, Ke.g)(ee.pkg)
-         })))) && void 0 !== qe ? qe : Ye.map((ee => ({
-           cores: ee,
-           price: null
-         })));
-       return (0, ke.jsxs)(ke.Fragment, {
-         children: [(0, ke.jsx)("div", {
-           className: "MemberCorePlans",
-           children: Ve.map((ee => {
-             let {
- ... (9 more removed lines; see GitHub link above)
+       return function(EE, AE, PE) {
+         if (EE === AE) return !0;
+         if (null == EE || null == AE) return !1;
+         const oE = typeof EE;
+         if (oE !== typeof AE) return !1;
+         if ("object" !== oE) return "number" === oE ? DE(EE, AE, PE) : "function" === oE && lE(EE, AE, PE);
+         const JE = EE.constructor;
+         if (JE !== AE.constructor) return !1;
+         if (JE === Object) return qE(EE, AE, PE);
+         if (Array.isArray(EE)) return XE(EE, AE, PE);
+         if (JE === Date) return OE(EE, AE, PE);
+         if (JE === RegExp) return IE(EE, AE, PE);
+         if (JE === Map) return UE(EE, AE, PE);
+         if (JE === Set) return cE(EE, AE, PE);
+         const TE = fE.call(EE);
+         if ("[object Date]" === TE) return OE(EE, AE, PE);
+ ... (10795 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L75-L80` → after: `L15827-L18025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R15827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L15827-L18025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/151.js#L15827-L18025) · [Before (L75-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/151.js#L75-L80)

```diff
-         }), (0, ke.jsx)(he, {
-           className: "MemberCoresButton MemberCorePlanAction",
-           disabled: null === Xe,
-           loading: le,
-           onClick: () => {
-             Le(Xe)
+         },
+         isInRange: function(EE) {
+           return lE()(EE, (function(EE, XE) {
+             return mE[XE].isInRange(EE)
+           }))
+         }
+       })
+     };
+     var bE = function(EE) {
+       var mE = EE.width,
+         XE = EE.height,
+         uE = function(EE) {
+           return (EE % 180 + 180) % 180
+         }(arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0),
+         OE = uE * Math.PI / 180,
+         pE = Math.atan(XE / mE),
+ ... (2183 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L82-L90` → after: `L18027-L18448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R18027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L18027-L18448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/151.js#L18027-L18448) · [Before (L82-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/151.js#L82-L90)

```diff
-           analyticsClick: Qe,
-           children: (0, ke.jsx)(We.b, {
-             label: te(de),
-             price: de
-           })
-         }), (0, ke.jsx)(ze.c, {
-           notice: se,
-           className: "SmallTextBold MemberCorePlansNotice"
-         })]
+           TE = {
+             a: function(EE) {
+               return lE[EE.getUTCDay()]
+             },
+             A: function(EE) {
+               return pE[EE.getUTCDay()]
+             },
+             b: function(EE) {
+               return DE[EE.getUTCMonth()]
+             },
+             B: function(EE) {
+               return UE[EE.getUTCMonth()]
+             },
+             c: null,
+             d: hO,
+             e: hO,
+ ... (406 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L93-L130` → after: `L18451-L19492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R18451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L18451-L19492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/151.js#L18451-L19492) · [Before (L93-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/151.js#L93-L130)

```diff
-     const Je = (0, Me.memo)((function(ee) {
-       let {
-         cores: Pe,
-         price: Ne,
-         picked: Me,
-         disabled: qe,
-         onPick: ye
-       } = ee;
-       const {
-         t: Ye
-       } = (0, Qe.D)(), te = null === Ne ? null : {
-         price: Ne,
-         label: Ye("store:pricePerMonth", {
-           price: Ne
-         })
-       };
- ... (22 more removed lines; see GitHub link above)
+     var el = pl((function(EE) {
+         var mE = Dl(EE, 2),
+           XE = mE[0],
+           uE = mE[1],
+           OE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6,
+           pE = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
+           lE = Math.max(OE, 2),
+           UE = Dl(Il([XE, uE]), 2),
+           DE = UE[0],
+           qE = UE[1];
+         if (DE === -1 / 0 || qE === 1 / 0) {
+           var CE = qE === 1 / 0 ? [DE].concat(Ul(ml(0, OE - 1).map((function() {
+             return 1 / 0
+           })))) : [].concat(Ul(ml(0, OE - 1).map((function() {
+             return -1 / 0
+           }))), [qE]);
+ ... (1026 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L133-L145` → after: `L19495-L19510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R19495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L19495-L19510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/151.js#L19495-L19510) · [Before (L133-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/151.js#L133-L145)

```diff
-       let {
-         retry: Pe
-       } = ee;
-       return (0, ke.jsx)("section", {
-         className: "MemberCoresSection",
-         children: (0, ke.jsx)(ze.f, {
-           messageKey: "memberCores:plansLoadFailed",
-           retry: Pe,
-           unwrapped: !0,
-           noticeClassName: "MemberCoresError",
-           buttonClassName: "MemberCoresButton MemberCorePlansRetry"
-         })
-       })
+       return uE = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(EE) {
+         return typeof EE
+       } : function(EE) {
+         return EE && "function" == typeof Symbol && EE.constructor === Symbol && EE !== Symbol.prototype ? "symbol" : typeof EE
+       }, uE(EE)
+     }
+ 
+     function OE(EE, mE) {
+       var XE = Object.keys(EE);
+       if (Object.getOwnPropertySymbols) {
+         var uE = Object.getOwnPropertySymbols(EE);
+         mE && (uE = uE.filter((function(mE) {
+           return Object.getOwnPropertyDescriptor(EE, mE).enumerable
+         }))), XE.push.apply(XE, uE)
+       }
+       return XE
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L149-L181` → after: `L19514-L19533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R19514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L19514-L19533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/151.js#L19514-L19533) · [Before (L149-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/151.js#L149-L181)

```diff
-       let {
-         noneSold: Pe
-       } = ee;
-       const {
-         t: Ne
-       } = (0, Qe.D)(), {
-         plans: Me,
-         loadFailed: qe,
-         retry: ye,
-         purchaseUnderWay: Ye,
-         notice: le,
-         subscribePlan: se
-       } = (0, te.d)(Fe.c);
-       return qe ? (0, ke.jsx)(ve, {
-         retry: ye
-       }) : 0 === (null === Me || void 0 === Me ? void 0 : Me.length) ? Pe : (0, ke.jsxs)("section", {
- ... (17 more removed lines; see GitHub link above)
+       for (var mE = 1; mE < arguments.length; mE++) {
+         var XE = null != arguments[mE] ? arguments[mE] : {};
+         mE % 2 ? OE(Object(XE), !0).forEach((function(mE) {
+           lE(EE, mE, XE[mE])
+         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(EE, Object.getOwnPropertyDescriptors(XE)) : OE(Object(XE)).forEach((function(mE) {
+           Object.defineProperty(EE, mE, Object.getOwnPropertyDescriptor(XE, mE))
+         }))
+       }
+       return EE
+     }
+ 
+     function lE(EE, mE, XE) {
+       return (mE = function(EE) {
+         var mE = function(EE, mE) {
+           if ("object" != uE(EE) || !EE) return EE;
+           var XE = EE[Symbol.toPrimitive];
+ ... (4 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L183-L184` → after: `L19535-L19679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R19535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L19535-L19679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/151.js#L19535-L19679) · [Before (L183-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/151.js#L183-L184)

```diff
-         })]
-       })
+           return ("string" === mE ? String : Number)(EE)
+         }(EE, "string");
+         return "symbol" == uE(mE) ? mE : mE + ""
+       }(mE)) in EE ? Object.defineProperty(EE, mE, {
+         value: XE,
+         enumerable: !0,
+         configurable: !0,
+         writable: !0
+       }) : EE[mE] = XE, EE
+     }
+     var UE = Math.PI / 180,
+       DE = function(EE) {
+         return 180 * EE / Math.PI
+       },
+       qE = function(EE, mE, XE, uE) {
+         return {
+ ... (129 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L195-L301` → after: `L19683-L19800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R19683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L19683-L19800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/151.js#L19683-L19800) · [Before (L195-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/151.js#L195-L301)

```diff
-       let {
-         management: Pe,
-         renewalMoves: Ne,
-         ownedCores: qe,
-         delegatedCores: ye
-       } = ee;
-       const {
-         t: le,
-         selectedLanguage: se
-       } = (0, Qe.D)(), [xe, Re] = (0, Me.useState)(!1), {
-         plans: Le,
-         loadFailed: me,
-         retry: he
-       } = (0, te.d)(Fe.c), {
-         subscription: ue,
-         levels: He,
- ... (91 more removed lines; see GitHub link above)
+       return yE = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(EE) {
+         return typeof EE
+       } : function(EE) {
+         return EE && "function" == typeof Symbol && EE.constructor === Symbol && EE !== Symbol.prototype ? "symbol" : typeof EE
+       }, yE(EE)
+     }
+     var bE = {
+         click: "onClick",
+         mousedown: "onMouseDown",
+         mouseup: "onMouseUp",
+         mouseover: "onMouseOver",
+         mousemove: "onMouseMove",
+         mouseout: "onMouseOut",
+         mouseenter: "onMouseEnter",
+         mouseleave: "onMouseLeave",
+         touchcancel: "onTouchCancel",
+ ... (102 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L303-L304` → after: `L19802-L19818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R19802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L19802-L19818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/151.js#L19802-L19818) · [Before (L303-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/151.js#L303-L304)

```diff
-         })]
-       })
+         })), XE
+       },
+       xE = function(EE) {
+         var mE = EE && EE.type;
+         return mE && bE[mE] ? bE[mE] : null
+       },
+       NE = function(EE, mE) {
+         return zE(mE).indexOf(EE)
+       }
+   },
+   8501: (EE, mE, XE) => {
+     function uE(EE, mE) {
+       for (var XE in EE)
+         if ({}.hasOwnProperty.call(EE, XE) && (!{}.hasOwnProperty.call(mE, XE) || EE[XE] !== mE[XE])) return !1;
+       for (var uE in mE)
+         if ({}.hasOwnProperty.call(mE, uE) && !{}.hasOwnProperty.call(EE, uE)) return !1;
+ ... (1 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L306` → after: `L19820-L19830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R19820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L19820-L19830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/151.js#L19820-L19830) · [Before (L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/151.js#L306)

```diff
-     var Ee = Ne(4765);
+     XE.d(mE, {
+       c: () => uE
+     })
+   },
+   9299: (EE, mE, XE) => {
+     XE.d(mE, {
+       d: () => CE
+     });
+     var uE = XE(9121),
+       OE = XE(9222),
+       pE = XE(8484);
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L309-L344` → after: `L19833-L19848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R19833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L19833-L19848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/151.js#L19833-L19848) · [Before (L309-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/151.js#L309-L344)

```diff
-       let {
-         upgrading: Pe
-       } = ee;
-       const {
-         t: Ne
-       } = (0, Qe.D)(), {
-         plans: Me,
-         loadFailed: qe,
-         retry: ye,
-         purchaseUnderWay: le,
-         notice: se,
-         changePlan: xe
-       } = (0, te.d)(Fe.c), Re = null === Me ? null : (0, Ye.d)(Me, Pe.levels);
-       return qe ? (0, ke.jsx)(ve, {
-         retry: ye
-       }) : 0 === (null === Re || void 0 === Re ? void 0 : Re.length) ? null : (0, ke.jsx)("section", {
- ... (20 more removed lines; see GitHub link above)
+       return lE = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(EE) {
+         return typeof EE
+       } : function(EE) {
+         return EE && "function" == typeof Symbol && EE.constructor === Symbol && EE !== Symbol.prototype ? "symbol" : typeof EE
+       }, lE(EE)
+     }
+ 
+     function UE(EE, mE) {
+       var XE = Object.keys(EE);
+       if (Object.getOwnPropertySymbols) {
+         var uE = Object.getOwnPropertySymbols(EE);
+         mE && (uE = uE.filter((function(mE) {
+           return Object.getOwnPropertyDescriptor(EE, mE).enumerable
+         }))), XE.push.apply(XE, uE)
+       }
+       return XE
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L349-L371` → after: `L19852-L19860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R19852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L19852-L19860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/151.js#L19852-L19860) · [Before (L349-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/151.js#L349-L371)

```diff
-       var Pe;
-       let {
-         whereToLook: Ne
-       } = ee;
-       const {
-         t: Me
-       } = (0, Qe.D)(), qe = null !== (Pe = (0, de.f)()) && void 0 !== Pe ? Pe : [];
-       return 0 !== qe.length || Ne ? (0, ke.jsxs)("section", {
-         className: "MemberCoresSection",
-         children: [0 === qe.length && (0, ke.jsx)("div", {
-           className: "MemberCoresNote",
-           children: Me("memberCores:emptyNote")
-         }), qe.length > 0 && (0, ke.jsxs)(ke.Fragment, {
-           children: [(0, ke.jsx)("h2", {
-             className: "MemberCoresSectionTitle",
-             children: Me("memberCores:storePitch")
- ... (7 more removed lines; see GitHub link above)
+       for (var mE = 1; mE < arguments.length; mE++) {
+         var XE = null != arguments[mE] ? arguments[mE] : {};
+         mE % 2 ? UE(Object(XE), !0).forEach((function(mE) {
+           qE(EE, mE, XE[mE])
+         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(EE, Object.getOwnPropertyDescriptors(XE)) : UE(Object(XE)).forEach((function(mE) {
+           Object.defineProperty(EE, mE, Object.getOwnPropertyDescriptor(XE, mE))
+         }))
+       }
+       return EE
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L374-L493` → after: `L19863-L19921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R19863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L19863-L19921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/151.js#L19863-L19921) · [Before (L374-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/151.js#L374-L493)

```diff
-     function Ge() {
-       var ee, Pe;
-       const {
-         t: Ne
-       } = (0, Qe.D)(), {
-         isUserContextUpdating: He
-       } = (0, ue.d)(), {
-         data: de,
-         failed: Fe
-       } = (0, ye.h)(), Se = (0, le.e)(Ye.h, !0), Ze = (0, te.j)(Se), je = (0, te.h)(Se), Ke = (0, oe.h)(), ze = (0, he.b)(null !== (ee = null === Ke || void 0 === Ke ? void 0 : Ke.gamePath) && void 0 !== ee ? ee : null), [We, De] = (0, Me.useState)(!1), Je = null !== (Pe = null = … [truncated]
-         className: "MemberCoresPageMessage",
-         children: (0, ke.jsx)("div", {
-           className: "MemberCoresPageMessageText",
-           children: Ne("memberCores:noCores")
-         })
-       });
- ... (104 more removed lines; see GitHub link above)
+     function qE(EE, mE, XE) {
+       return (mE = function(EE) {
+         var mE = function(EE, mE) {
+           if ("object" != lE(EE) || !EE) return EE;
+           var XE = EE[Symbol.toPrimitive];
+           if (void 0 !== XE) {
+             var uE = XE.call(EE, mE || "default");
+             if ("object" != lE(uE)) return uE;
+             throw new TypeError("@@toPrimitive must return a primitive value.")
+           }
+           return ("string" === mE ? String : Number)(EE)
+         }(EE, "string");
+         return "symbol" == lE(mE) ? mE : mE + ""
+       }(mE)) in EE ? Object.defineProperty(EE, mE, {
+         value: XE,
+         enumerable: !0,
+ ... (43 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L497` → after: `L19925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R19925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L19925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/151.js#L19925) · [Before (L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/151.js#L497)

```diff
-   7976: (ee, Pe, Ne) => {
+   9063: (EE, mE, XE) => {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L499` → after: `L19927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R19927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L19927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/151.js#L19927) · [Before (L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/151.js#L499)

```diff
-       d: () => Re
+       b: () => UE
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L501` → after: `L19929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R19929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L19929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/151.js#L19929) · [Before (L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/151.js#L501)

```diff
-     var Me = Ne(1373),
+     var uE = XE(9066),
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L503-L509` → after: `L19931-L19948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R19931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L19931-L19948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/151.js#L19931-L19948) · [Before (L503-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/151.js#L503-L509)

```diff
-       ye = Ne(1874),
-       Ye = Ne(1982),
-       te = Ne(5186),
-       le = Ne(846),
-       se = Ne(5119),
-       Qe = Ne(6578),
-       xe = Ne(1411);
+       pE = XE(8328),
+       lE = XE.n(pE);
+ 
+     function UE(EE, mE, XE) {
+       return !0 === mE ? OE()(EE, XE) : lE()(mE) ? OE()(EE, mE) : EE
+     }
+   },
+   8510: (EE, mE, XE) => {
+     XE.d(mE, {
+       e: () => CE,
+       h: () => qE,
+       k: () => UE,
+       o: () => IE,
+       r: () => cE
+     });
+     var uE = XE(86),
+ ... (2 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L512-L534` → after: `L19951-L19972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R19951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L19951-L19972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/151.js#L19951-L19972) · [Before (L512-L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/151.js#L512-L534)

```diff
-       let {
-         game: Pe
-       } = ee;
-       const Ne = (0, le.is99NightsCrazyGamesBundle)() ? "large" : "small",
-         Me = (0, se.g)(Pe, Ne),
-         Re = (0, te.f)(Me),
-         Le = void 0 !== Re.blurhash;
-       return (0, xe.jsxs)("div", {
-         className: "SchematicImageContainer",
-         children: [Re.isLoading && !Le && (0, xe.jsx)(Ye.b, {
-           loaderType: "Secondary"
-         }), !Re.failed && (null !== Re.src || Le) && (0, xe.jsx)("div", {
-           className: qe()("SchematicImage", Qe.e, {
-             SchematicImageFadeIn: Re.fadeIn && !Le
-           }),
-           style: (0, Qe.c)(Re),
- ... (7 more removed lines; see GitHub link above)
+       return lE = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(EE) {
+         return typeof EE
+       } : function(EE) {
+         return EE && "function" == typeof Symbol && EE.constructor === Symbol && EE !== Symbol.prototype ? "symbol" : typeof EE
+       }, lE(EE)
+     }
+     var UE = ["aria-activedescendant", "aria-atomic", "aria-autocomplete", "aria-busy", "aria-checked", "aria-colcount", "aria-colindex", "aria-colspan", "aria-controls", "aria-current", "aria-describedby", "aria-details", "aria-disabled", "aria-errormessage", "aria-expanded", "a … [truncated]
+       DE = ["points", "pathLength"],
+       qE = {
+         svg: ["viewBox", "children"],
+         polygon: DE,
+         polyline: DE
+       },
+       CE = ["dangerouslySetInnerHTML", "onCopy", "onCopyCapture", "onCut", "onCutCapture", "onPaste", "onPasteCapture", "onCompositionEnd", "onCompositionEndCapture", "onCompositionStart", "onCompositionStartCapture", "onCompositionUpdate", "onCompositionUpdateCapture", "onFocus" … [truncated]
+       IE = function(EE, mE) {
+         if (!EE || "function" === typeof EE || "boolean" === typeof EE) return null;
+ ... (6 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L536-L537` → after: `L19974-L20033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R19974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L19974-L20033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/151.js#L19974-L20033) · [Before (L536-L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/151.js#L536-L537)

```diff
-         })]
-       })
+         })), OE
+       },
+       cE = function(EE, mE, XE) {
+         if (!pE()(EE) || "object" !== lE(EE)) return null;
+         var uE = null;
+         return Object.keys(EE).forEach((function(OE) {
+           var pE = EE[OE];
+           CE.includes(OE) && "function" === typeof pE && (uE || (uE = {}), uE[OE] = function(EE, mE, XE) {
+             return function(uE) {
+               return EE(mE, XE, uE), null
+             }
+           }(pE, mE, XE))
+         })), uE
+       }
+   },
+   8499: (EE, mE) => {
+ ... (44 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L540` → after: `L20042-L20053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R20042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L20042-L20053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/151.js#L20042-L20053) · [Before (L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/151.js#L540)

```diff
-   10010: (ee, Pe, Ne) => {
+   8134: (EE, mE, XE) => {
+     function uE(EE) {
+       var mE, XE, OE = "";
+       if ("string" == typeof EE || "number" == typeof EE) OE += EE;
+       else if ("object" == typeof EE)
+         if (Array.isArray(EE)) {
+           var pE = EE.length;
+           for (mE = 0; mE < pE; mE++) EE[mE] && (XE = uE(EE[mE])) && (OE && (OE += " "), OE += XE)
+         } else
+           for (XE in EE) EE[XE] && (OE && (OE += " "), OE += XE);
+       return OE
+     }
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L544-L557` → after: `L20057-L20059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R20057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L20057-L20059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/151.js#L20057-L20059) · [Before (L544-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/151.js#L544-L557)

```diff
-     var Me = Ne(64),
-       qe = Ne(2034),
-       ye = Ne(2640),
-       Ye = Ne(1381);
- 
-     function te() {
-       const ee = (0, qe.s)();
-       (0, Me.useEffect)((() => {
-         ye.gameBridge.send("leaveGame", {
-           reloadPath: null
-         }), Ye.h.close({
-           gameState: "landingPage"
-         })
-       }), [ee.key])
+     const OE = function() {
+       for (var EE, mE, XE = 0, OE = "", pE = arguments.length; XE < pE; XE++)(EE = arguments[XE]) && (mE = uE(EE)) && (OE && (OE += " "), OE += mE);
+       return OE
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L560` → after: `L20062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R20062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L20062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/151.js#L20062) · [Before (L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/151.js#L560)

```diff
-   10005: (ee, Pe, Ne) => {
+   9228: (EE, mE, XE) => {
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L562` → after: `L20064-L20065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R20064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L20064-L20065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/151.js#L20064-L20065) · [Before (L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/151.js#L562)

```diff
-       b: () => le
+       d: () => pE,
+       e: () => UE
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L564-L583` → after: `L20067-L20129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R20067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L20067-L20129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/151.js#L20067-L20129) · [Before (L564-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/151.js#L564-L583)

```diff
-     var Me = Ne(783),
-       qe = Ne(2028),
-       ye = Ne(7061),
-       Ye = Ne(10010),
-       te = Ne(1458);
- 
-     function le() {
-       let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
-       const Pe = (0, qe.useNavigatePreserveSearch)(),
-         {
-           userContext: Ne
-         } = (0, te.d)();
-       (0, Ye.e)();
-       const le = () => {
-         const ye = (0, qe.getPreviousLocation)();
-         null !== ee ? Pe(ye === ee ? -1 : ee) : null === ye || ye.startsWith("/play") ? Pe((0, Me.j)({
- ... (4 more removed lines; see GitHub link above)
+     var uE = XE(9232),
+       OE = XE(9239);
+ 
+     function pE() {
+       var EE, mE, XE = (0, OE.c)().unknown(void 0),
+         lE = XE.domain,
+         UE = XE.range,
+         DE = 0,
+         qE = 1,
+         CE = !1,
+         IE = 0,
+         cE = 0,
+         LE = .5;
+ 
+       function ME() {
+         var XE = lE().length,
+ ... (47 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L586` → after: `L20132-L20157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R20132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L20132-L20157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/151.js#L20132-L20157) · [Before (L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/151.js#L586)

```diff
-   10053: (ee, Pe, Ne) => {
+   9232: (EE, mE, XE) => {
+     function uE(EE, mE) {
+       switch (arguments.length) {
+         case 0:
+           break;
+         case 1:
+           this.range(EE);
+           break;
+         default:
+           this.range(mE).domain(EE)
+       }
+       return this
+     }
+ 
+     function OE(EE, mE) {
+       switch (arguments.length) {
+ ... (10 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L589-L590` → after: `L20160-L20166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R20160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L20160-L20166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/151.js#L20160-L20166) · [Before (L589-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/151.js#L589-L590)

```diff
-       h: () => xe,
-       j: () => Qe
+       f: () => uE
+     })
+   },
+   9239: (EE, mE, XE) => {
+     XE.d(mE, {
+       c: () => CE,
+       g: () => qE
```
